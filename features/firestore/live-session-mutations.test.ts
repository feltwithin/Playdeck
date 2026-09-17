import { beforeEach, describe, expect, test, vi } from "vitest"

// ---------------------------------------------------------------------------
// In-memory fake for "firebase/firestore".
//
// Approximates the real SDK constraints that matter for Phase 1.2, with
// documented gaps:
// - Transaction.get() accepts DocumentReference only (queries throw), matching
//   Firebase 11 types + server semantics.
// - Transactions serialize via a mutex (txChain below), NOT via Firestore's
//   optimistic concurrency + SDK retry: the fake never aborts/retries a tx.
//   Production tx callbacks must therefore stay side-effect-free (they may run
//   multiple times); the fake does not enforce this — a side-effecting
//   callback runs once here but could run repeatedly in prod.
// - Every async op yields to the event loop so Promise.all() callers
//   interleave the way concurrent clients do over the network.
// - Failure-injection limits: tx.set ignores failNextSetDoc and tx.get fires
//   no read hooks (only top-level getDoc/getDocs fire them). In particular the
//   gap-1 test below does NOT prove commit-time atomicity: it guards against
//   regression to the old split pattern (tx delete + top-level setDoc —
//   arming failNextSetDoc only fails a top-level setDoc), while a true
//   commit-time failure is uninjectable in this fake.
// ---------------------------------------------------------------------------

const fake = vi.hoisted(() => {
  type DocData = Record<string, unknown>;
  const store = new Map<string, DocData>();
  let autoId = 0;
  let txChain: Promise<void> = Promise.resolve();

  // Failure-injection + observability hooks for regression tests. Armed
  // per-test; one-shot unless noted otherwise.
  let failNextSetDoc = false;
  let failNextDeleteDoc = false;
  interface ReadHook {
    match: (label: string) => boolean;
    fn: () => void;
  }
  let readHooks: ReadHook[] = [];
  const txGetPaths: string[] = [];

  function fireReadHooks(label: string): void {
    for (let i = readHooks.length - 1; i >= 0; i--) {
      const h = readHooks[i]!;
      if (h.match(label)) {
        readHooks.splice(i, 1);
        h.fn();
      }
    }
  }

  const tick = () =>
    new Promise<void>((resolve) => {
      setTimeout(resolve, 0);
    });

  interface DocRef {
    __kind: "doc";
    path: string;
    id: string;
  }
  interface ColRef {
    __kind: "col";
    path: string;
  }
  interface Filter {
    field: string;
    op: string;
    value: unknown;
  }
  interface QueryRef {
    __kind: "query";
    colPath: string;
    filters: Filter[];
  }

  const isColRef = (v: unknown): v is ColRef =>
    typeof v === "object" &&
    v !== null &&
    (v as { __kind?: unknown }).__kind === "col";
  const isDocRef = (v: unknown): v is DocRef =>
    typeof v === "object" &&
    v !== null &&
    (v as { __kind?: unknown }).__kind === "doc";

  const joinPath = (...segs: string[]): string =>
    segs
      .flatMap((s) => String(s).split("/"))
      .filter((s) => s.length > 0)
      .join("/");

  function doc(...args: unknown[]): DocRef {
    const [first, ...rest] = args;
    if (isColRef(first)) {
      const id = rest.length > 0 ? String(rest[0]) : `auto_${++autoId}`;
      return { __kind: "doc", path: `${first.path}/${id}`, id };
    }
    const path = joinPath(...(rest as string[]));
    const id = path.includes("/")
      ? path.slice(path.lastIndexOf("/") + 1)
      : path;
    return { __kind: "doc", path, id };
  }

  function collection(...args: unknown[]): ColRef {
    const [first, ...rest] = args;
    if (isColRef(first)) {
      return { __kind: "col", path: joinPath(first.path, ...(rest as string[])) };
    }
    return { __kind: "col", path: joinPath(...(rest as string[])) };
  }

  interface Sentinel {
    __sentinel: string;
    n?: number;
    items?: unknown[];
  }
  const isSentinel = (v: unknown): v is Sentinel =>
    typeof v === "object" && v !== null && "__sentinel" in v;

  function increment(n: number): Sentinel {
    return { __sentinel: "increment", n };
  }
  function serverTimestamp(): Sentinel {
    return { __sentinel: "serverTimestamp" };
  }
  function arrayUnion(...items: unknown[]): Sentinel {
    return { __sentinel: "arrayUnion", items };
  }

  function resolveValue(v: unknown, cur: unknown): unknown {
    if (!isSentinel(v)) return v;
    if (v.__sentinel === "increment") {
      return (typeof cur === "number" ? cur : 0) + (v.n ?? 0);
    }
    if (v.__sentinel === "serverTimestamp") return new Date().toISOString();
    if (v.__sentinel === "arrayUnion") {
      const arr = Array.isArray(cur) ? [...cur] : [];
      for (const item of v.items ?? []) {
        if (!arr.includes(item)) arr.push(item);
      }
      return arr;
    }
    return v;
  }

  function applyWrite(
    base: DocData | undefined,
    data: DocData,
    merge: boolean,
  ): DocData {
    const out: DocData = merge ? { ...(base ?? {}) } : {};
    for (const [k, v] of Object.entries(data)) {
      out[k] = resolveValue(v, base?.[k]);
    }
    return out;
  }

  interface FakeDocSnap {
    exists: () => boolean;
    id: string;
    ref: DocRef;
    data: () => DocData | undefined;
  }
  const snapOf = (ref: DocRef, data: DocData | undefined): FakeDocSnap => ({
    exists: () => data !== undefined,
    id: ref.id,
    ref,
    data: () => (data === undefined ? undefined : { ...data }),
  });

  interface FakeQuerySnap {
    empty: boolean;
    size: number;
    docs: FakeDocSnap[];
    forEach: (fn: (d: FakeDocSnap) => void) => void;
  }

  function queryDocs(
    colPath: string,
    filters: Filter[],
    read: (path: string) => DocData | undefined,
    keys: Iterable<string>,
  ): FakeQuerySnap {
    const prefix = `${colPath}/`;
    const docs: FakeDocSnap[] = [];
    for (const path of keys) {
      if (!path.startsWith(prefix)) continue;
      const id = path.slice(prefix.length);
      if (id.includes("/")) continue;
      const data = read(path);
      if (data === undefined) continue;
      let ok = true;
      for (const f of filters) {
        if (f.op !== "==") throw new Error(`unsupported op ${f.op}`);
        if (data[f.field] !== f.value) {
          ok = false;
          break;
        }
      }
      if (ok) docs.push(snapOf({ __kind: "doc", path, id }, data));
    }
    return {
      empty: docs.length === 0,
      size: docs.length,
      docs,
      forEach: (fn) => docs.forEach(fn),
    };
  }

  async function getDoc(ref: DocRef): Promise<FakeDocSnap> {
    await tick();
    const snap = snapOf(ref, store.get(ref.path));
    fireReadHooks(`getDoc:${ref.path}`);
    return snap;
  }

  async function setDoc(
    ref: DocRef,
    data: DocData,
    opts?: { merge?: boolean },
  ): Promise<void> {
    await tick();
    if (failNextSetDoc) {
      failNextSetDoc = false;
      throw new Error("injected setDoc failure");
    }
    store.set(ref.path, applyWrite(store.get(ref.path), data, Boolean(opts?.merge)));
  }

  async function updateDoc(ref: DocRef, data: DocData): Promise<void> {
    await tick();
    const cur = store.get(ref.path);
    if (cur === undefined) throw new Error(`NOT_FOUND: ${ref.path}`);
    store.set(ref.path, applyWrite(cur, data, true));
  }

  async function deleteDoc(ref: DocRef): Promise<void> {
    await tick();
    if (failNextDeleteDoc) {
      failNextDeleteDoc = false;
      throw new Error("injected deleteDoc failure");
    }
    store.delete(ref.path);
  }

  async function addDoc(col: ColRef, data: DocData): Promise<DocRef> {
    await tick();
    const ref = doc(col);
    store.set(ref.path, applyWrite(undefined, data, false));
    return ref;
  }

  function where(field: string, op: string, value: unknown): Filter {
    return { field, op, value };
  }

  function query(col: ColRef, ...filters: Filter[]): QueryRef {
    return { __kind: "query", colPath: col.path, filters };
  }

  async function getDocs(target: ColRef | QueryRef): Promise<FakeQuerySnap> {
    await tick();
    const colPath = target.__kind === "col" ? target.path : target.colPath;
    const filters = target.__kind === "query" ? target.filters : [];
    const snap = queryDocs(colPath, filters, (p) => store.get(p), store.keys());
    fireReadHooks(`getDocs:${colPath}`);
    return snap;
  }

  function writeBatch(): {
    set: (ref: DocRef, data: DocData, opts?: { merge?: boolean }) => void;
    update: (ref: DocRef, data: DocData) => void;
    delete: (ref: DocRef) => void;
    commit: () => Promise<void>;
  } {
    const ops: Array<() => void> = [];
    return {
      set: (ref, data, opts) => {
        ops.push(() => {
          store.set(
            ref.path,
            applyWrite(store.get(ref.path), data, Boolean(opts?.merge)),
          );
        });
      },
      update: (ref, data) => {
        ops.push(() => {
          const cur = store.get(ref.path);
          if (cur === undefined) throw new Error(`NOT_FOUND: ${ref.path}`);
          store.set(ref.path, applyWrite(cur, data, true));
        });
      },
      delete: (ref) => {
        ops.push(() => {
          store.delete(ref.path);
        });
      },
      commit: async () => {
        await tick();
        for (const op of ops) op();
      },
    };
  }

  async function runTransaction(
    _db: unknown,
    fn: (tx: {
      get: (ref: DocRef) => Promise<FakeDocSnap>;
      set: (ref: DocRef, data: DocData, opts?: { merge?: boolean }) => void;
      update: (ref: DocRef, data: DocData) => void;
      delete: (ref: DocRef) => void;
    }) => Promise<unknown>,
  ): Promise<unknown> {
    const prev = txChain;
    let release!: () => void;
    const cur = new Promise<void>((res) => {
      release = res;
    });
    txChain = cur;
    await prev;
    await tick();
    try {
      const pending = new Map<string, DocData | null>();
      // Firestore rejects reads issued after writes in a transaction; mirror
      // that so tests enforce real production constraints.
      let wrote = false;
      const read = (path: string): DocData | undefined =>
        pending.has(path) ? (pending.get(path) ?? undefined) : store.get(path);
      const tx = {
        get: async (ref: DocRef) => {
          await tick();
          if (!isDocRef(ref)) {
            throw new Error("Transaction.get supports DocumentReference only");
          }
          if (wrote) {
            throw new Error("Transaction reads must precede writes");
          }
          txGetPaths.push(ref.path);
          return snapOf(ref, read(ref.path));
        },
        set: (ref: DocRef, data: DocData, opts?: { merge?: boolean }) => {
          wrote = true;
          pending.set(
            ref.path,
            applyWrite(read(ref.path), data, Boolean(opts?.merge)),
          );
        },
        update: (ref: DocRef, data: DocData) => {
          wrote = true;
          const existing = read(ref.path);
          if (existing === undefined) throw new Error(`NOT_FOUND: ${ref.path}`);
          pending.set(ref.path, applyWrite(existing, data, true));
        },
        delete: (ref: DocRef) => {
          wrote = true;
          pending.set(ref.path, null);
        },
      };
      const result = await fn(tx);
      for (const [path, data] of pending) {
        if (data === null) store.delete(path);
        else store.set(path, data);
      }
      return result;
    } finally {
      release();
    }
  }

  function reset(): void {
    store.clear();
    autoId = 0;
    txChain = Promise.resolve();
    failNextSetDoc = false;
    failNextDeleteDoc = false;
    readHooks = [];
    txGetPaths.length = 0;
  }

  return {
    store,
    reset,
    txGetPaths,
    armFailNextSetDoc: (): void => {
      failNextSetDoc = true;
    },
    armFailNextDeleteDoc: (): void => {
      failNextDeleteDoc = true;
    },
    afterReadOnce: (match: (label: string) => boolean, fn: () => void): void => {
      readHooks.push({ match, fn });
    },
    fns: {
      addDoc,
      arrayUnion,
      collection,
      deleteDoc,
      doc,
      getDoc,
      getDocs,
      increment,
      query,
      runTransaction,
      serverTimestamp,
      setDoc,
      updateDoc,
      where,
      writeBatch,
      Timestamp: {
        fromDate: (d: Date) => ({ toMillis: () => d.getTime() }),
      },
    },
  };
});

vi.mock("firebase/firestore", () => fake.fns);

import {
  assignLateJoiner,
  assignRandomBattleTargets,
  closeExpiredQuestion,
  expireQuestion,
  extendQuestionDeadline,
  fulfillPowerupRequest,
  goBackBattlePhase,
  joinTeam,
  requestPowerup,
  resetBattleTargetSelection,
  resolveBattleRound,
  restartQuestion,
  setQuestionDeadline,
  startQuestion,
  stopQuestion,
  submitQuestionAnswer,
  upsertPollVote,
} from "@/features/firestore/live-session-mutations";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
  type Firestore,
} from "firebase/firestore";

const db = {} as unknown as Firestore;
const SID = "s1";
const PRESENTER = "presenter1";

type Row = Record<string, unknown>;

async function seedSession(overrides: Row = {}): Promise<void> {
  await setDoc(doc(db, "liveSessions", SID), {
    deckTitle: "Test",
    markdown: "# Hi",
    activeSlideIndex: 0,
    status: "live",
    isLobbyVisible: true,
    presenterUid: PRESENTER,
    closedPollKeys: [],
    teamFormationState: "idle",
    gamePhase: "lobby",
    joinCode: null,
    createdAt: "t",
    updatedAt: "t",
    ...overrides,
  });
}

async function seedPlayer(uid: string, fields: Row = {}): Promise<void> {
  await setDoc(doc(db, "liveSessions", SID, "players", uid), {
    uid,
    name: uid,
    playPoints: 0,
    ...fields,
  });
}

async function seedTeam(teamId: string, fields: Row = {}): Promise<void> {
  await setDoc(doc(db, "liveSessions", SID, "teams", teamId), {
    teamId,
    name: teamId,
    color: "c",
    hp: 10,
    status: "active",
    bankedPlayPoints: 0,
    ...fields,
  });
}

async function seedBattleRound(): Promise<void> {
  await seedSession({
    gamePhase: "battle_royale",
    battlePhase: "question_active",
    battleQuestionKey: "q1",
  });
  await seedTeam("team_1");
  await seedTeam("team_2");
  await seedPlayer("u1", { teamId: "team_1" });
  await seedPlayer("u2", { teamId: "team_1" });
  await seedPlayer("u3", { teamId: "team_2" });
  await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
    questionKey: "q1",
    status: "open",
  });
  await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_u1"), {
    uid: "u1",
    questionKey: "q1",
    optionIndex: 0,
  });
  await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_u2"), {
    uid: "u2",
    questionKey: "q1",
    optionIndex: 0,
  });
  await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_u3"), {
    uid: "u3",
    questionKey: "q1",
    optionIndex: 1,
  });
  await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_1"), {
    teamId: "team_1",
    targetTeamId: "team_2",
  });
  await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_2"), {
    teamId: "team_2",
    targetTeamId: "team_1",
  });
}

// Lenient accessors for additive success fields introduced by the atomicity
// fixes: they compile against both pre-fix shapes (field absent) and post-fix
// shapes, so the regression tests below fail on behavior, not on types.
function warningsOf(r: unknown): string[] {
  if (typeof r === "object" && r !== null && "warnings" in r) {
    const w = (r as { warnings?: unknown }).warnings;
    return Array.isArray(w) ? (w as string[]) : [];
  }
  return [];
}

function awardedOf(r: unknown): number | undefined {
  if (typeof r === "object" && r !== null && "awardedCount" in r) {
    const n = (r as { awardedCount?: unknown }).awardedCount;
    return typeof n === "number" ? n : undefined;
  }
  return undefined;
}

async function playerRow(uid: string): Promise<Row | undefined> {
  return fake.store.get(`liveSessions/${SID}/players/${uid}`);
}

async function teamMembers(teamId: string): Promise<string[]> {
  const snap = await getDocs(collection(db, "liveSessions", SID, "players"));
  return snap.docs
    .map((d) => d.data() as Row | undefined)
    .filter((r): r is Row => r !== undefined && r["teamId"] === teamId)
    .map((r) => String(r["uid"]));
}

async function votesFor(uid: string, pollKey: string): Promise<Row[]> {
  const snap = await getDocs(
    query(
      collection(db, "liveSessions", SID, "pollVotes"),
      where("uid", "==", uid),
      where("pollKey", "==", pollKey),
    ),
  );
  return snap.docs.map((d) => d.data() as Row);
}

async function summariesFor(questionKey: string): Promise<Row[]> {
  const snap = await getDocs(collection(db, "liveSessions", SID, "roundSummaries"));
  return snap.docs
    .map((d) => d.data() as Row | undefined)
    .filter((r): r is Row => r !== undefined && r["questionKey"] === questionKey);
}

async function openStates(): Promise<Row[]> {
  const snap = await getDocs(collection(db, "liveSessions", SID, "questionStates"));
  return snap.docs
    .map((d) => d.data() as Row | undefined)
    .filter((r): r is Row => r !== undefined && r["status"] === "open");
}

async function powerupCount(teamId: string): Promise<number> {
  const snap = await getDocs(
    collection(db, "liveSessions", SID, "teams", teamId, "powerups"),
  );
  return snap.size;
}

beforeEach(() => {
  fake.reset();
});

describe("transactional live-session mutations", () => {
  test("double-join race: last slot goes to exactly one joiner, no overfill", async () => {
    await seedSession();
    await seedTeam("team_1");
    await seedTeam("team_2");
    await seedPlayer("a");
    await seedPlayer("b");
    await seedPlayer("c", { teamId: "team_1" });
    await seedPlayer("d", { teamId: "team_2" });
    // 4 players / 2 teams -> teamJoinLimit = 2; team_1 holds 1 of 2 slots.

    const [ra, rb] = await Promise.all([
      joinTeam(db, SID, "a", "team_1"),
      joinTeam(db, SID, "b", "team_1"),
    ]);

    expect([ra.ok, rb.ok].filter(Boolean)).toHaveLength(1);
    const loser = ra.ok ? rb : ra;
    expect(loser.ok).toBe(false);
    await expect(teamMembers("team_1")).resolves.toHaveLength(2);
  });

  test("double-join same user is idempotent", async () => {
    await seedSession();
    await seedTeam("team_1");
    await seedTeam("team_2");
    await seedPlayer("a");

    const [ra, rb] = await Promise.all([
      joinTeam(db, SID, "a", "team_1"),
      joinTeam(db, SID, "a", "team_1"),
    ]);

    expect(ra.ok).toBe(true);
    expect(rb.ok).toBe(true);
    await expect(teamMembers("team_1")).resolves.toEqual(["a"]);
  });

  test("double-fulfill race: same order debits once, single mint", async () => {
    await seedSession({ gamePhase: "store" });
    await seedTeam("team_1");
    await seedPlayer("u", { teamId: "team_1", playPoints: 100 });

    const req = await requestPowerup(db, SID, "u", "team_1", "shield");
    expect(req.ok).toBe(true);
    if (!req.ok) return;

    const [fa, fb] = await Promise.all([
      fulfillPowerupRequest(db, SID, PRESENTER, req.requestId),
      fulfillPowerupRequest(db, SID, PRESENTER, req.requestId),
    ]);

    expect([fa, fb].filter((r) => r.ok)).toHaveLength(1);
    // shield costs 30 catalog: single debit, single mint.
    await expect(playerRow("u")).resolves.toMatchObject({ playPoints: 70 });
    await expect(powerupCount("team_1")).resolves.toBe(1);
  });

  test("insufficient funds fails fast with no request, depleted balance rejects on fulfill", async () => {
    await seedSession({ gamePhase: "store" });
    await seedTeam("team_1");
    await seedPlayer("u", { teamId: "team_1", playPoints: 10 });

    const r = await requestPowerup(db, SID, "u", "team_1", "shield");

    expect(r.ok).toBe(false);
    await expect(playerRow("u")).resolves.toMatchObject({ playPoints: 10 });
    await expect(powerupCount("team_1")).resolves.toBe(0);

    // Balance evaporates between order and fulfill -> rejected, no mint.
    await seedPlayer("u", { teamId: "team_1", playPoints: 100 });
    const req = await requestPowerup(db, SID, "u", "team_1", "shield");
    expect(req.ok).toBe(true);
    if (!req.ok) return;
    await setDoc(doc(db, "liveSessions", SID, "players", "u"), {
      uid: "u",
      name: "u",
      teamId: "team_1",
      playPoints: 0,
    });
    const f = await fulfillPowerupRequest(db, SID, PRESENTER, req.requestId);
    expect(f.ok).toBe(true);
    if (f.ok) expect(f.status).toBe("rejected");
    await expect(powerupCount("team_1")).resolves.toBe(0);
  });

  test("concurrent double-vote collapses to a single vote with a single award", async () => {
    await seedSession();
    await seedPlayer("u");

    const [ra, rb] = await Promise.all([
      upsertPollVote(db, SID, "u", { pollKey: "p1", optionIndex: 0, optionCount: 3 }),
      upsertPollVote(db, SID, "u", { pollKey: "p1", optionIndex: 1, optionCount: 3 }),
    ]);

    expect(ra.ok).toBe(true);
    expect(rb.ok).toBe(true);
    await expect(votesFor("u", "p1")).resolves.toHaveLength(1);
    await expect(playerRow("u")).resolves.toMatchObject({ playPoints: 10 });
  });

  test("sequential re-vote overwrites with no extra award", async () => {
    await seedSession();
    await seedPlayer("u");

    await upsertPollVote(db, SID, "u", { pollKey: "p1", optionIndex: 0, optionCount: 3 });
    const r = await upsertPollVote(db, SID, "u", {
      pollKey: "p1",
      optionIndex: 2,
      optionCount: 3,
    });

    expect(r.ok).toBe(true);
    const votes = await votesFor("u", "p1");
    expect(votes).toHaveLength(1);
    expect(votes[0]?.["optionIndex"]).toBe(2);
    await expect(playerRow("u")).resolves.toMatchObject({ playPoints: 10 });
  });

  test("concurrent starts for different questions leave exactly one open", async () => {
    await seedSession({ gamePhase: "battle_royale", battlePhase: "target_selection" });

    const [ra, rb] = await Promise.all([
      startQuestion(db, SID, PRESENTER, "q1"),
      startQuestion(db, SID, PRESENTER, "q2"),
    ]);

    expect([ra.ok, rb.ok].filter(Boolean)).toHaveLength(1);
    await expect(openStates()).resolves.toHaveLength(1);
  });

  test("double-stop race: single award, single resolve, single damage", async () => {
    await seedBattleRound();

    const [ra, rb] = await Promise.all([
      stopQuestion(db, SID, PRESENTER, "q1", 0),
      stopQuestion(db, SID, PRESENTER, "q1", 0),
    ]);

    expect(ra.ok).toBe(true);
    expect(rb.ok).toBe(true);
    // team_1 went 2/2 correct -> each member gets +20 exactly once.
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 20 });
    await expect(playerRow("u2")).resolves.toMatchObject({ playPoints: 20 });
    await expect(playerRow("u3")).resolves.toMatchObject({ playPoints: 0 });
    // team_1 at 100% hits the critical path (base 2, no power-ups):
    // team_2 goes 10 -> 8 exactly once.
    expect(fake.store.get(`liveSessions/${SID}/teams/team_2`)).toMatchObject({ hp: 8 });
    await expect(summariesFor("q1")).resolves.toHaveLength(1);
  });

  test("sequential double-stop is idempotent", async () => {
    await seedBattleRound();

    const ra = await stopQuestion(db, SID, PRESENTER, "q1", 0);
    const rb = await stopQuestion(db, SID, PRESENTER, "q1", 0);

    expect(ra.ok).toBe(true);
    expect(rb.ok).toBe(true);
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 20 });
    await expect(summariesFor("q1")).resolves.toHaveLength(1);
  });

  test("stop publishes room-readable reveal aggregates", async () => {
    await seedBattleRound();

    const r = await stopQuestion(db, SID, PRESENTER, "q1", 0);

    expect(r.ok).toBe(true);
    const result = fake.store.get(`liveSessions/${SID}/questionResults/q1`);
    expect(result).toMatchObject({
      questionKey: "q1",
      counts: [2, 1],
      answeredCount: 3,
      correctOptionIndex: 0,
    });
  });

  test("double-resolve is idempotent via battlePhase compare-and-set", async () => {
    await seedBattleRound();

    const ra = await resolveBattleRound(db, SID, "q1", 0);
    const rb = await resolveBattleRound(db, SID, "q1", 0);

    expect(ra.ok).toBe(true);
    expect(rb.ok).toBe(true);
    expect(fake.store.get(`liveSessions/${SID}/teams/team_2`)).toMatchObject({ hp: 8 });
    await expect(summariesFor("q1")).resolves.toHaveLength(1);
  });

  test("concurrent double-submit collapses to a single answer with a single award", async () => {
    await seedSession();
    await seedPlayer("u");
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
      questionKey: "q1",
      status: "open",
    });

    const [ra, rb] = await Promise.all([
      submitQuestionAnswer(db, SID, "u", { questionKey: "q1", optionIndex: 0, optionCount: 3 }),
      submitQuestionAnswer(db, SID, "u", { questionKey: "q1", optionIndex: 1, optionCount: 3 }),
    ]);

    const oks = [ra.ok, rb.ok].filter(Boolean);
    expect(oks).toHaveLength(1);
    await expect(playerRow("u")).resolves.toMatchObject({ playPoints: 10 });
  });
});

describe("Phase 1.2 atomicity-gap regressions", () => {
  test("gap 1: re-vote replacement failure never leaves zero votes", async () => {
    await seedSession();
    await seedPlayer("u");
    await upsertPollVote(db, SID, "u", { pollKey: "p1", optionIndex: 0, optionCount: 3 });

    // Regression guard for the old split pattern (tx delete, then a top-level
    // setDoc): arming failNextSetDoc only fails a top-level setDoc, so an
    // atomic delete+set inside one tx is unaffected and keeps exactly one
    // vote, while the old split would commit the delete and lose the vote. A
    // true commit-time failure is uninjectable in this fake (tx.set ignores
    // the flag; txs never abort/retry).
    fake.armFailNextSetDoc();
    const r = await upsertPollVote(db, SID, "u", {
      pollKey: "p1",
      optionIndex: 1,
      optionCount: 3,
    });

    expect(r.ok).toBe(true);
    const votes = await votesFor("u", "p1");
    expect(votes).toHaveLength(1);
    expect(votes[0]?.["optionIndex"]).toBe(1);
    await expect(playerRow("u")).resolves.toMatchObject({ playPoints: 10 });
  });

  test("gap 2: legacy-dupe cleanup failure surfaces as warnings, vote still counts", async () => {
    await seedSession();
    await seedPlayer("u");
    await upsertPollVote(db, SID, "u", { pollKey: "p1", optionIndex: 0, optionCount: 3 });
    // Legacy pre-transaction random-ID duplicate of the canonical vote.
    await setDoc(doc(db, "liveSessions", SID, "pollVotes", "legacy_dupe_1"), {
      uid: "u",
      pollKey: "p1",
      optionIndex: 0,
    });

    fake.armFailNextDeleteDoc();
    const r = await upsertPollVote(db, SID, "u", {
      pollKey: "p1",
      optionIndex: 1,
      optionCount: 3,
    });

    expect(r.ok).toBe(true);
    // Typed best-effort: the failure is reported, never bare-swallowed, and
    // the vote itself still counted.
    expect(warningsOf(r)).toHaveLength(1);
    const votes = await votesFor("u", "p1");
    expect(votes.map((v) => v["optionIndex"]).sort()).toEqual([0, 1]);
  });

  test("gap 2 (lock): legacy dupes converge to the canonical vote when cleanup succeeds", async () => {
    await seedSession();
    await seedPlayer("u");
    await upsertPollVote(db, SID, "u", { pollKey: "p1", optionIndex: 0, optionCount: 3 });
    await setDoc(doc(db, "liveSessions", SID, "pollVotes", "legacy_dupe_1"), {
      uid: "u",
      pollKey: "p1",
      optionIndex: 0,
    });

    const r = await upsertPollVote(db, SID, "u", {
      pollKey: "p1",
      optionIndex: 1,
      optionCount: 3,
    });

    expect(r.ok).toBe(true);
    expect(warningsOf(r)).toEqual([]);
    const votes = await votesFor("u", "p1");
    expect(votes).toHaveLength(1);
    expect(votes[0]?.["optionIndex"]).toBe(1);
  });

  test("gap 3: resolveBattleRound recomputes damage from fresh in-tx reads", async () => {
    await seedBattleRound();
    // A concurrent presenter edit lands after the pre-tx snapshot but before
    // the tx's fresh reads: team_2 drops 10 -> 5. Fresh math must yield 3
    // (100% critical-path base 2); a stale snapshot would blind-write 8 and
    // clobber the edit.
    fake.afterReadOnce(
      (label) => label === `getDocs:liveSessions/${SID}/teams`,
      () => {
        fake.store.set(`liveSessions/${SID}/teams/team_2`, {
          ...(fake.store.get(`liveSessions/${SID}/teams/team_2`) as Row),
          hp: 5,
        });
      },
    );

    const r = await resolveBattleRound(db, SID, "q1", 0);

    expect(r.ok).toBe(true);
    expect(fake.store.get(`liveSessions/${SID}/teams/team_2`)).toMatchObject({ hp: 3 });
    const summaries = await summariesFor("q1");
    expect(summaries).toHaveLength(1);
    const entries = summaries[0]?.["entries"] as Row[];
    expect(entries.find((e) => e["targetTeamId"] === "team_2")).toMatchObject({
      targetHpBefore: 5,
      targetHpAfter: 3,
    });
  });

  test("gap 4: stale-round resolve is rejected without writing", async () => {
    await seedBattleRound();
    // q2 has started since: the live round is question_active/q2, so
    // resolving q1 now is a stale retry and must not flip the session back.
    fake.store.set(`liveSessions/${SID}`, {
      ...(fake.store.get(`liveSessions/${SID}`) as Row),
      battlePhase: "question_active",
      battleQuestionKey: "q2",
    });

    const r = await resolveBattleRound(db, SID, "q1", 0);

    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.error).toMatch(/stale-round/);
    expect(fake.store.get(`liveSessions/${SID}/teams/team_2`)).toMatchObject({ hp: 10 });
    await expect(summariesFor("q1")).resolves.toHaveLength(0);
    expect(fake.store.get(`liveSessions/${SID}`)).toMatchObject({
      battlePhase: "question_active",
      battleQuestionKey: "q2",
    });
  });

  test("gap 5: stopQuestion awards a correct answer that lands mid-stop", async () => {
    await seedSession();
    await seedPlayer("u1");
    await seedPlayer("u2");
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
      questionKey: "q1",
      status: "open",
    });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u1__q1"), {
      uid: "u1",
      questionKey: "q1",
      optionIndex: 0,
    });
    // Two-phase settle: the claim tx flips revealed first, awards are read
    // fresh from the submissions query afterwards. u2's correct answer
    // commits while the claim tx is still in flight (before the settle
    // query runs), so it must still be paid.
    const stopPromise = stopQuestion(db, SID, PRESENTER, "q1", 0);
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u2__q1"), {
      uid: "u2",
      questionKey: "q1",
      optionIndex: 0,
    });
    const r = await stopPromise;

    expect(r.ok).toBe(true);
    expect(awardedOf(r)).toBe(2);
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 20 });
    await expect(playerRow("u2")).resolves.toMatchObject({ playPoints: 20 });
  });

  test("gap 6: join enforces the limit on fresh in-tx reads including the joiner ref", async () => {
    await seedSession();
    await seedTeam("team_1");
    await seedTeam("team_2");
    await seedPlayer("a");
    await seedPlayer("b");
    await seedPlayer("c", { teamId: "team_1" });
    await seedPlayer("d", { teamId: "team_2" });
    // Unknown newcomer lands after the pre-tx snapshot. Doc-only tx.get
    // cannot enumerate unknown uids (documented residual phantom window), but
    // the tx must still enforce the limit on fresh reads of every known ref,
    // always including the joiner's own doc ref.
    fake.afterReadOnce(
      (label) => label === `getDocs:liveSessions/${SID}/players`,
      () => {
        fake.store.set(`liveSessions/${SID}/players/sneaky`, {
          uid: "sneaky",
          name: "sneaky",
          playPoints: 0,
          teamId: "team_1",
        });
      },
    );

    const r = await joinTeam(db, SID, "a", "team_1");

    expect(r.ok).toBe(true);
    expect(fake.txGetPaths).toContain(`liveSessions/${SID}/players/a`);
    await expect(teamMembers("team_1")).resolves.toEqual(
      expect.arrayContaining(["c", "a", "sneaky"]),
    );
  });
});

describe("Phase 2 server-authoritative timers", () => {
  async function questionRow(key: string): Promise<Row | undefined> {
    return fake.store.get(`liveSessions/${SID}/questionStates/${key}`);
  }

  test("startQuestion without duration opens with no deadline", async () => {
    await seedSession();
    const before = Date.now();
    const r = await startQuestion(db, SID, PRESENTER, "q1");
    expect(r.ok).toBe(true);
    const row = await questionRow("q1");
    expect(row).toMatchObject({
      status: "open",
      questionKey: "q1",
      deadlineMs: null,
      durationSec: null,
    });
    expect(typeof row?.["openedAtMs"]).toBe("number");
    expect(row?.["openedAtMs"] as number).toBeGreaterThanOrEqual(before - 5000);
  });

  test("startQuestion honors custom duration and rejects out-of-range", async () => {
    await seedSession();
    const ok = await startQuestion(db, SID, PRESENTER, "q1", {
      durationSec: 60,
      correctOptionIndex: 2,
    });
    expect(ok.ok).toBe(true);
    expect(await questionRow("q1")).toMatchObject({
      durationSec: 60,
      correctOptionIndex: 2,
    });

    await seedSession();
    const bad = await startQuestion(db, SID, PRESENTER, "q2", {
      durationSec: 3,
    });
    expect(bad.ok).toBe(false);
  });

  test("expireQuestion is a no-op before deadline", async () => {
    await seedSession();
    await seedPlayer("u1");
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 60 });
    const r = await expireQuestion(db, SID, "q1", Date.now());
    expect(r.ok).toBe(false);
    expect(await questionRow("q1")).toMatchObject({ status: "open" });
  });

  test("expireQuestion auto-reveals with awards after deadline", async () => {
    await seedSession();
    await seedPlayer("u1");
    await seedPlayer("u2");
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
      questionKey: "q1",
      status: "open",
      openedAtMs: Date.now() - 60_000,
      deadlineMs: Date.now() - 1_000,
      durationSec: 30,
      correctOptionIndex: 0,
    });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u1__q1"), {
      uid: "u1",
      questionKey: "q1",
      optionIndex: 0,
    });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u2__q1"), {
      uid: "u2",
      questionKey: "q1",
      optionIndex: 1,
    });

    const r = await expireQuestion(db, SID, "q1", Date.now());
    expect(r.ok).toBe(true);
    expect(await questionRow("q1")).toMatchObject({ status: "revealed" });
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 20 });
    await expect(playerRow("u2")).resolves.toMatchObject({ playPoints: 0 });
  });

  test("expireQuestion is idempotent and races safely with stopQuestion", async () => {
    await seedSession();
    await seedPlayer("u1");
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
      questionKey: "q1",
      status: "open",
      openedAtMs: Date.now() - 60_000,
      deadlineMs: Date.now() - 1_000,
      durationSec: 30,
      correctOptionIndex: 0,
    });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u1__q1"), {
      uid: "u1",
      questionKey: "q1",
      optionIndex: 0,
    });

    const [a, b] = await Promise.all([
      expireQuestion(db, SID, "q1", Date.now()),
      stopQuestion(db, SID, PRESENTER, "q1", 0),
    ]);
    expect(a.ok).toBe(true);
    expect(b.ok).toBe(true);
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 20 });
    const second = await expireQuestion(db, SID, "q1", Date.now());
    expect(second.ok).toBe(true);
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 20 });
  });

  test("closeExpiredQuestion flips status without awards; presenter settles after", async () => {
    await seedSession();
    await seedPlayer("u1");
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
      questionKey: "q1",
      status: "open",
      openedAtMs: Date.now() - 60_000,
      deadlineMs: Date.now() - 1_000,
      durationSec: 30,
      correctOptionIndex: 0,
      awardsSettled: false,
    });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u1__q1"), {
      uid: "u1",
      questionKey: "q1",
      optionIndex: 0,
    });

    const close = await closeExpiredQuestion(db, SID, "q1", Date.now());
    expect(close.ok).toBe(true);
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 0 });

    const settle = await stopQuestion(db, SID, PRESENTER, "q1", 0);
    expect(settle.ok).toBe(true);
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 20 });

    const again = await stopQuestion(db, SID, PRESENTER, "q1", 0);
    expect(again.ok).toBe(true);
    await expect(playerRow("u1")).resolves.toMatchObject({ playPoints: 20 });
  });

  test("closeExpiredQuestion is a no-op before deadline", async () => {
    await seedSession();
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 60 });
    const r = await closeExpiredQuestion(db, SID, "q1", Date.now());
    expect(r.ok).toBe(false);
  });
});

describe("Task B battle pacing & fairness", () => {
  async function prepRow(teamId: string): Promise<Row | undefined> {
    return fake.store.get(`liveSessions/${SID}/teamPrep/${teamId}`);
  }

  async function seedPowerupClaim(args: {
    teamId: string
    pickerUid: string
    powerupType: string
    healingTargetTeamId?: string
  }): Promise<void> {
    await setDoc(doc(db, "liveSessions", SID, "powerupSelections", args.pickerUid), {
      teamId: args.teamId,
      powerupType: args.powerupType,
      pickerUid: args.pickerUid,
      status: "confirmed",
      healingTargetTeamId: args.healingTargetTeamId ?? null,
    });
    await setDoc(
      doc(db, "liveSessions", SID, "teams", args.teamId, "powerups", `pu_${args.pickerUid}_${args.powerupType}`),
      { ownerUid: args.pickerUid, type: args.powerupType, isUsed: false },
    );
  }

  test("B1: startQuestion auto-picks a fallback target for teams missing one", async () => {
    await seedSession({ gamePhase: "battle_royale", battlePhase: "target_selection" });
    await seedTeam("team_1");
    await seedTeam("team_2");
    await seedTeam("team_3", { hp: 0, status: "downed" });
    await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_1"), {
      teamId: "team_1",
      targetTeamId: "team_2",
    });

    const r = await startQuestion(db, SID, PRESENTER, "q1");
    expect(r.ok).toBe(true);
    expect(fake.store.get(`liveSessions/${SID}`)).toMatchObject({
      battlePhase: "question_active",
      battleQuestionKey: "q1",
    });
    // Leader's explicit choice is preserved …
    await expect(prepRow("team_1")).resolves.toMatchObject({ targetTeamId: "team_2" });
    // … while the team without one gets the only alive opponent (not self,
    // never the downed team_3).
    await expect(prepRow("team_2")).resolves.toMatchObject({ targetTeamId: "team_1" });
    expect(await prepRow("team_3")).toBeUndefined();
  });

  test("B1: assignRandomBattleTargets is presenter-only and idempotent", async () => {
    await seedSession({ gamePhase: "battle_royale", battlePhase: "target_selection" });
    await seedTeam("team_1");
    await seedTeam("team_2");
    await seedPlayer("u1", { teamId: "team_1" });

    const nonPresenter = await assignRandomBattleTargets(db, SID, "u1");
    expect(nonPresenter.ok).toBe(false);

    const first = await assignRandomBattleTargets(db, SID, PRESENTER);
    expect(first.ok).toBe(true);
    const t1 = await prepRow("team_1");
    const t2 = await prepRow("team_2");
    expect(t1?.["targetTeamId"]).toBe("team_2");
    expect(t2?.["targetTeamId"]).toBe("team_1");

    const second = await assignRandomBattleTargets(db, SID, PRESENTER);
    expect(second.ok).toBe(true);
    if (second.ok) expect(second.assigned).toBe(0);
    await expect(prepRow("team_1")).resolves.toMatchObject({ targetTeamId: "team_2" });
  });

  test("B2: glancing (2/3) chips 1, miss (1/3) deals 0", async () => {
    await seedSession({
      gamePhase: "battle_royale",
      battlePhase: "question_active",
      battleQuestionKey: "q1",
    });
    await seedTeam("team_glance");
    await seedTeam("team_miss");
    await seedTeam("team_target");
    for (const u of ["g1", "g2", "g3"]) await seedPlayer(u, { teamId: "team_glance" });
    for (const u of ["m1", "m2", "m3"]) await seedPlayer(u, { teamId: "team_miss" });
    await seedPlayer("t1", { teamId: "team_target" });
    // glance: 2/3 correct (66% -> glancing 1); miss: 1/3 (33% -> 0).
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_g1"), { uid: "g1", questionKey: "q1", optionIndex: 0 });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_g2"), { uid: "g2", questionKey: "q1", optionIndex: 0 });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_g3"), { uid: "g3", questionKey: "q1", optionIndex: 1 });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_m1"), { uid: "m1", questionKey: "q1", optionIndex: 0 });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_m2"), { uid: "m2", questionKey: "q1", optionIndex: 1 });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "s_m3"), { uid: "m3", questionKey: "q1", optionIndex: 1 });
    await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_glance"), { teamId: "team_glance", targetTeamId: "team_target" });
    await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_miss"), { teamId: "team_miss", targetTeamId: "team_target" });

    const r = await resolveBattleRound(db, SID, "q1", 0);
    expect(r.ok).toBe(true);
    // 10 - 1 (glancing) - 0 (miss) = 9.
    expect(fake.store.get(`liveSessions/${SID}/teams/team_target`)).toMatchObject({ hp: 9 });
    const summaries = await summariesFor("q1");
    const entries = summaries[0]?.["entries"] as Row[];
    expect(entries.find((e) => e["attackerTeamId"] === "team_glance")).toMatchObject({
      damageTier: "glancing",
      damage: 1,
      wasCorrect: true,
    });
    expect(entries.find((e) => e["attackerTeamId"] === "team_miss")).toMatchObject({
      damageTier: "miss",
      damage: 0,
      wasCorrect: false,
    });
  });

  test("B2: double_damage lifts solid (>=70%) to 2 but not glancing", async () => {
    await seedSession({
      gamePhase: "battle_royale",
      battlePhase: "question_active",
      battleQuestionKey: "q1",
    });
    await seedTeam("team_solid");
    await seedTeam("team_target", { hp: 10 });
    for (let i = 1; i <= 10; i++) await seedPlayer(`s${i}`, { teamId: "team_solid" });
    await seedPlayer("t1", { teamId: "team_target" });
    for (let i = 1; i <= 7; i++) {
      await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", `s_s${i}`), {
        uid: `s${i}`,
        questionKey: "q1",
        optionIndex: 0,
      });
    }
    for (let i = 8; i <= 10; i++) {
      await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", `s_s${i}`), {
        uid: `s${i}`,
        questionKey: "q1",
        optionIndex: 1,
      });
    }
    await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_solid"), {
      teamId: "team_solid",
      targetTeamId: "team_target",
    });
    await seedPowerupClaim({ teamId: "team_solid", pickerUid: "s1", powerupType: "double_damage" });

    const r = await resolveBattleRound(db, SID, "q1", 0);
    expect(r.ok).toBe(true);
    expect(fake.store.get(`liveSessions/${SID}/teams/team_target`)).toMatchObject({ hp: 8 });
    // The claimed power-up is consumed exactly once.
    expect(
      fake.store.get(`liveSessions/${SID}/teams/team_solid/powerups/pu_s1_double_damage`),
    ).toMatchObject({ isUsed: true });
  });

  test("B3: shield applies first, then deflect bounces the remainder", async () => {
    await seedBattleRound();
    // team_1 (2/2 = 100% -> base 2) attacks team_2, which shields + deflects:
    // shield blocks 1, deflect bounces the remaining 1 back to team_1.
    await seedPowerupClaim({ teamId: "team_2", pickerUid: "u3", powerupType: "shield" });
    await seedPlayer("u4", { teamId: "team_2" });
    await seedPowerupClaim({ teamId: "team_2", pickerUid: "u4", powerupType: "deflect" });

    const r = await resolveBattleRound(db, SID, "q1", 0);
    expect(r.ok).toBe(true);
    expect(fake.store.get(`liveSessions/${SID}/teams/team_2`)).toMatchObject({ hp: 10 });
    expect(fake.store.get(`liveSessions/${SID}/teams/team_1`)).toMatchObject({ hp: 9 });
    const summaries = await summariesFor("q1");
    const entries = summaries[0]?.["entries"] as Row[];
    expect(entries.find((e) => e["attackerTeamId"] === "team_1")).toMatchObject({
      shieldBlocked: 1,
      deflectedDamage: 1,
    });
  });

  test("B2/B3: heals land after damage (medkit +2, healing_potion +1 to another team)", async () => {
    await seedBattleRound();
    // team_1 deals base 2 to team_2 (10 -> 8), then medkit +2 on team_2
    // (8 -> 10) and a healing potion +1 from team_1 to team_2 (10 -> 11).
    await seedPowerupClaim({ teamId: "team_2", pickerUid: "u3", powerupType: "medkit" });
    await seedPowerupClaim({
      teamId: "team_1",
      pickerUid: "u1",
      powerupType: "healing_potion",
      healingTargetTeamId: "team_2",
    });

    const r = await resolveBattleRound(db, SID, "q1", 0);
    expect(r.ok).toBe(true);
    expect(fake.store.get(`liveSessions/${SID}/teams/team_2`)).toMatchObject({ hp: 11 });
  });

  test("B4: goBackBattlePhase battle_log→results and podium→battle_log", async () => {
    await seedSession({ gamePhase: "battle_royale", battlePhase: "battle_log" });
    const back1 = await goBackBattlePhase(db, SID, PRESENTER);
    expect(back1).toMatchObject({ ok: true, battlePhase: "results" });
    expect(fake.store.get(`liveSessions/${SID}`)).toMatchObject({ battlePhase: "results" });

    await seedSession({ gamePhase: "battle_royale", battlePhase: "podium" });
    const back2 = await goBackBattlePhase(db, SID, PRESENTER);
    expect(back2).toMatchObject({ ok: true, battlePhase: "battle_log" });
    expect(fake.store.get(`liveSessions/${SID}`)).toMatchObject({ battlePhase: "battle_log" });
  });

  test("B4: goBackBattlePhase rejects non-presenter, non-battle, and terminal phases", async () => {
    await seedSession({ gamePhase: "battle_royale", battlePhase: "podium" });
    await seedPlayer("u1", { teamId: "team_1" });
    const nonPresenter = await goBackBattlePhase(db, SID, "u1");
    expect(nonPresenter.ok).toBe(false);

    await seedSession({ gamePhase: "lobby", battlePhase: "podium" });
    const nonBattle = await goBackBattlePhase(db, SID, PRESENTER);
    expect(nonBattle.ok).toBe(false);

    await seedSession({ gamePhase: "battle_royale", battlePhase: "results" });
    const nothing = await goBackBattlePhase(db, SID, PRESENTER);
    expect(nothing.ok).toBe(false);
  });

  test("resetBattleTargetSelection restores target_selection and clears prep/claims", async () => {
    await seedSession({
      gamePhase: "battle_royale",
      battlePhase: "battle_log",
      battleQuestionKey: "q1",
    });
    await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_1"), {
      teamId: "team_1",
      targetTeamId: "team_2",
    });
    await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_2"), {
      teamId: "team_2",
      targetTeamId: "team_1",
    });
    await setDoc(doc(db, "liveSessions", SID, "powerupSelections", "u1"), {
      pickerUid: "u1",
      teamId: "team_1",
      powerupType: "shield",
      status: "confirmed",
    });

    const r = await resetBattleTargetSelection(db, SID, PRESENTER);
    expect(r).toMatchObject({ ok: true });
    expect(fake.store.get(`liveSessions/${SID}`)).toMatchObject({
      battlePhase: "target_selection",
      battleQuestionKey: null,
    });
    expect(fake.store.has(`liveSessions/${SID}/teamPrep/team_1`)).toBe(false);
    expect(fake.store.has(`liveSessions/${SID}/teamPrep/team_2`)).toBe(false);
    expect(fake.store.has(`liveSessions/${SID}/powerupSelections/u1`)).toBe(false);
  });

  test("resetBattleTargetSelection rejects non-presenter without writing", async () => {
    await seedSession({
      gamePhase: "battle_royale",
      battlePhase: "battle_log",
      battleQuestionKey: "q1",
    });
    await setDoc(doc(db, "liveSessions", SID, "teamPrep", "team_1"), {
      teamId: "team_1",
      targetTeamId: "team_2",
    });

    const r = await resetBattleTargetSelection(db, SID, "u1");
    expect(r.ok).toBe(false);
    expect(fake.store.get(`liveSessions/${SID}`)).toMatchObject({
      battlePhase: "battle_log",
      battleQuestionKey: "q1",
    });
    expect(fake.store.has(`liveSessions/${SID}/teamPrep/team_1`)).toBe(true);
  });
});

describe("Task D presenter pacing controls", () => {
  async function questionRow(key: string): Promise<Row | undefined> {
    return fake.store.get(`liveSessions/${SID}/questionStates/${key}`);
  }

  async function subsFor(questionKey: string): Promise<Row[]> {
    const snap = await getDocs(
      query(
        collection(db, "liveSessions", SID, "questionSubmissions"),
        where("questionKey", "==", questionKey),
      ),
    );
    return snap.docs.map((d) => d.data() as Row);
  }

  test("extend bumps an open deadline by +10s, preserving openedAt", async () => {
    await seedSession();
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 30 });
    const before = await questionRow("q1");
    const oldDeadline = before?.["deadlineMs"] as number;

    const r = await extendQuestionDeadline(db, SID, PRESENTER, "q1");

    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.deadlineMs).toBe(oldDeadline + 10_000);
    expect(r.clamped).toBe(false);
    await expect(questionRow("q1")).resolves.toMatchObject({
      status: "open",
      openedAtMs: before?.["openedAtMs"],
      deadlineMs: oldDeadline + 10_000,
    });
  });

  test("extend clamps at the 120s max and errors when already maxed", async () => {
    await seedSession();
    const openedAtMs = Date.now() - 115_000;
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
      questionKey: "q1",
      status: "open",
      openedAtMs,
      deadlineMs: openedAtMs + 115_000,
      durationSec: 30,
    });

    const r = await extendQuestionDeadline(db, SID, PRESENTER, "q1", 10);

    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.deadlineMs).toBe(openedAtMs + 120_000);
    expect(r.clamped).toBe(true);

    const again = await extendQuestionDeadline(db, SID, PRESENTER, "q1", 10);
    expect(again.ok).toBe(false);
  });

  test("extend rejects non-presenter, missing, and non-open questions", async () => {
    await seedSession();
    await seedPlayer("u1");
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 30 });

    await expect(extendQuestionDeadline(db, SID, "u1", "q1")).resolves.toMatchObject({
      ok: false,
    });
    await expect(
      extendQuestionDeadline(db, SID, PRESENTER, "never-started"),
    ).resolves.toMatchObject({ ok: false });
    await expect(
      extendQuestionDeadline(db, SID, PRESENTER, "q1", 0),
    ).resolves.toMatchObject({ ok: false });

    await stopQuestion(db, SID, PRESENTER, "q1", 0);
    await expect(extendQuestionDeadline(db, SID, PRESENTER, "q1")).resolves.toMatchObject({
      ok: false,
    });
  });

  test("restart clears submissions and reopens an open question", async () => {
    await seedSession();
    await seedPlayer("u1");
    await seedPlayer("u2");
    const openedAtMs = Date.now() - 20_000;
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
      questionKey: "q1",
      status: "open",
      openedAtMs,
      deadlineMs: openedAtMs + 30_000,
      durationSec: 30,
      correctOptionIndex: 1,
      awardsSettled: false,
    });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u1__q1"), {
      uid: "u1",
      questionKey: "q1",
      optionIndex: 0,
    });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u2__q1"), {
      uid: "u2",
      questionKey: "q1",
      optionIndex: 1,
    });

    const r = await restartQuestion(db, SID, PRESENTER, "q1");

    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.clearedSubmissions).toBe(2);
    const row = await questionRow("q1");
    expect(row).toMatchObject({ status: "open", correctOptionIndex: 1, awardsSettled: false });
    expect(row?.["openedAtMs"] as number).toBeGreaterThan(openedAtMs);
    expect((row?.["deadlineMs"] as number) - (row?.["openedAtMs"] as number)).toBe(30_000);
    await expect(subsFor("q1")).resolves.toHaveLength(0);
    expect(fake.store.get(`liveSessions/${SID}`)).toMatchObject({ openQuestionKey: "q1" });
    // Deterministic ids are reusable: the same players can answer again.
    const resubmit = await submitQuestionAnswer(db, SID, "u1", {
      questionKey: "q1",
      optionIndex: 1,
      optionCount: 3,
    });
    expect(resubmit.ok).toBe(true);
    await expect(subsFor("q1")).resolves.toHaveLength(1);
  });

  test("restart reopens a revealed question via delete+create (rules forbid revealed->open)", async () => {
    await seedSession();
    await seedPlayer("u1");
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q1"), {
      questionKey: "q1",
      status: "revealed",
      openedAtMs: Date.now() - 60_000,
      deadlineMs: Date.now() - 30_000,
      durationSec: 30,
      correctOptionIndex: 0,
      awardsSettled: true,
    });
    await setDoc(doc(db, "liveSessions", SID, "questionSubmissions", "sub_u1__q1"), {
      uid: "u1",
      questionKey: "q1",
      optionIndex: 0,
    });
    await setDoc(doc(db, "liveSessions", SID, "questionResults", "q1"), {
      questionKey: "q1",
      counts: [1],
      answeredCount: 1,
      correctOptionIndex: 0,
    });

    const r = await restartQuestion(db, SID, PRESENTER, "q1");

    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.clearedSubmissions).toBe(1);
    // Answer lock preserved, awards reset, stale aggregate gone.
    await expect(questionRow("q1")).resolves.toMatchObject({
      status: "open",
      correctOptionIndex: 0,
      awardsSettled: false,
    });
    await expect(subsFor("q1")).resolves.toHaveLength(0);
    await expect(
      getDoc(doc(db, "liveSessions", SID, "questionResults", "q1")).then((s) => s.exists()),
    ).resolves.toBe(false);
    expect(fake.store.get(`liveSessions/${SID}`)).toMatchObject({ openQuestionKey: "q1" });
  });

  test("setQuestionDeadline starts a timer on an open untimed question", async () => {
    await seedSession();
    await startQuestion(db, SID, PRESENTER, "q1");
    const before = Date.now();

    const r = await setQuestionDeadline(db, SID, PRESENTER, "q1", 30);

    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const row = await questionRow("q1");
    expect(row).toMatchObject({ status: "open", durationSec: 30 });
    const opened = row?.["openedAtMs"] as number;
    const deadline = row?.["deadlineMs"] as number;
    expect(opened).toBeGreaterThanOrEqual(before - 5000);
    expect(deadline - opened).toBe(30_000);
    expect(r.deadlineMs).toBe(deadline);
  });

  test("setQuestionDeadline rejects already-timed, not-open, and out-of-range", async () => {
    await seedSession();
    await seedPlayer("u1");
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 30 });

    await expect(
      setQuestionDeadline(db, SID, PRESENTER, "q1", 15),
    ).resolves.toMatchObject({ ok: false });
    await expect(setQuestionDeadline(db, SID, "u1", "q1", 15)).resolves.toMatchObject({
      ok: false,
    });
    await expect(
      setQuestionDeadline(db, SID, PRESENTER, "never-started", 15),
    ).resolves.toMatchObject({ ok: false });
    await expect(
      setQuestionDeadline(db, SID, PRESENTER, "q1", 3),
    ).resolves.toMatchObject({ ok: false });

    await stopQuestion(db, SID, PRESENTER, "q1", 0);
    await expect(
      setQuestionDeadline(db, SID, PRESENTER, "q1", 15),
    ).resolves.toMatchObject({ ok: false });
  });

  test("restart of an untimed question stays untimed", async () => {
    await seedSession();
    await seedPlayer("u1");
    await startQuestion(db, SID, PRESENTER, "q1");
    await submitQuestionAnswer(db, SID, "u1", {
      questionKey: "q1",
      optionIndex: 0,
      optionCount: 3,
    });

    const r = await restartQuestion(db, SID, PRESENTER, "q1");

    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.deadlineMs).toBeNull();
    await expect(questionRow("q1")).resolves.toMatchObject({
      status: "open",
      deadlineMs: null,
      durationSec: null,
    });
    await expect(subsFor("q1")).resolves.toHaveLength(0);
  });

  test("restart is presenter-only and guards another open question", async () => {
    await seedSession();
    await seedPlayer("u1");
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 30 });

    await expect(restartQuestion(db, SID, "u1", "q1")).resolves.toMatchObject({
      ok: false,
    });
    await expect(
      restartQuestion(db, SID, PRESENTER, "never-started"),
    ).resolves.toMatchObject({ ok: false });

    // q1 open + q2 revealed: restarting q2 must not orphan q1.
    await setDoc(doc(db, "liveSessions", SID, "questionStates", "q2"), {
      questionKey: "q2",
      status: "revealed",
      openedAtMs: Date.now() - 60_000,
      deadlineMs: Date.now() - 30_000,
      durationSec: 30,
      awardsSettled: true,
    });
    await expect(restartQuestion(db, SID, PRESENTER, "q2")).resolves.toMatchObject({
      ok: false,
    });
    await expect(questionRow("q1")).resolves.toMatchObject({ status: "open" });
  });
});

describe("Task C late-joiner auto-assign", () => {
  test("assignLateJoiner picks the smallest team", async () => {
    await seedSession({ gamePhase: "battle_royale", teamFormationState: "open" });
    await seedTeam("team_1");
    await seedTeam("team_2");
    await seedPlayer("a", { teamId: "team_1" });
    await seedPlayer("b", { teamId: "team_1" });
    await seedPlayer("c", { teamId: "team_2" });
    await seedPlayer("late");

    const r = await assignLateJoiner(db, SID, "late");

    expect(r.ok).toBe(true);
    if (!r.ok) return;
    // team_2 (1 member) is smaller than team_1 (2 members).
    expect(r.teamId).toBe("team_2");
    await expect(playerRow("late")).resolves.toMatchObject({ teamId: "team_2" });
  });

  test("assignLateJoiner is idempotent when already assigned", async () => {
    await seedSession({ gamePhase: "playing", teamFormationState: "open" });
    await seedTeam("team_1");
    await seedTeam("team_2");
    await seedPlayer("late", { teamId: "team_1" });

    const r = await assignLateJoiner(db, SID, "late");

    expect(r).toMatchObject({ ok: true, teamId: "team_1" });
  });

  test("assignLateJoiner respects the team join limit", async () => {
    await seedSession({ gamePhase: "battle_royale", teamFormationState: "open" });
    await seedTeam("team_1");
    await seedTeam("team_2");
    // 5 players / 2 teams -> limit = 3. team_1 is full at 3, team_2 has 1.
    await seedPlayer("a1", { teamId: "team_1" });
    await seedPlayer("a2", { teamId: "team_1" });
    await seedPlayer("a3", { teamId: "team_1" });
    await seedPlayer("b1", { teamId: "team_2" });
    await seedPlayer("late");

    const r = await assignLateJoiner(db, SID, "late");

    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.teamId).toBe("team_2");
  });

  test("assignLateJoiner fails with no teams or before joining the session", async () => {
    await seedSession({ gamePhase: "battle_royale", teamFormationState: "open" });
    await seedPlayer("late");

    const noTeams = await assignLateJoiner(db, SID, "late");
    expect(noTeams.ok).toBe(false);

    await seedTeam("team_1");
    await seedTeam("team_2");
    const noPlayer = await assignLateJoiner(db, SID, "ghost");
    expect(noPlayer.ok).toBe(false);
  });
});
