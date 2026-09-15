import { beforeEach, describe, expect, test, vi } from "vitest"

// ---------------------------------------------------------------------------
// In-memory fake for "firebase/firestore".
//
// Mirrors the real SDK constraints that matter for Phase 1.2:
// - Transaction.get() accepts DocumentReference only (queries throw), matching
//   Firebase 11 types + server semantics.
// - Transactions are atomic: concurrent transactions serialize, so reads
//   performed inside runTransaction observe the latest committed state while
//   reads performed outside race (which is exactly what the tests prove).
// - Every async op yields to the event loop so Promise.all() callers
//   interleave the way concurrent clients do over the network.
// ---------------------------------------------------------------------------

const fake = vi.hoisted(() => {
  type DocData = Record<string, unknown>;
  const store = new Map<string, DocData>();
  let autoId = 0;
  let txChain: Promise<void> = Promise.resolve();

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
    return snapOf(ref, store.get(ref.path));
  }

  async function setDoc(
    ref: DocRef,
    data: DocData,
    opts?: { merge?: boolean },
  ): Promise<void> {
    await tick();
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
    return queryDocs(colPath, filters, (p) => store.get(p), store.keys());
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
  }

  return {
    store,
    reset,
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
  joinTeam,
  purchasePowerup,
  resolveBattleRound,
  startQuestion,
  stopQuestion,
  submitQuestionAnswer,
  upsertPollVote,
} from "@/features/firestore/live-session-mutations";
import {
  collection,
  doc,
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

  test("double-spend race: points never go negative, single mint", async () => {
    await seedSession({ gamePhase: "store" });
    await seedTeam("team_1");
    await seedPlayer("u", { teamId: "team_1", playPoints: 100 });

    const [ra, rb] = await Promise.all([
      purchasePowerup(db, SID, "u", "team_1", "shield", 60),
      purchasePowerup(db, SID, "u", "team_1", "shield", 60),
    ]);

    expect([ra.ok, rb.ok].filter(Boolean)).toHaveLength(1);
    const loser = ra.ok ? rb : ra;
    expect(loser.ok).toBe(false);
    if (!loser.ok) expect(loser.error).toMatch(/enough/i);
    await expect(playerRow("u")).resolves.toMatchObject({ playPoints: 40 });
    await expect(powerupCount("team_1")).resolves.toBe(1);
  });

  test("insufficient funds returns a typed error with no write", async () => {
    await seedSession({ gamePhase: "store" });
    await seedTeam("team_1");
    await seedPlayer("u", { teamId: "team_1", playPoints: 10 });

    const r = await purchasePowerup(db, SID, "u", "team_1", "shield", 60);

    expect(r.ok).toBe(false);
    await expect(playerRow("u")).resolves.toMatchObject({ playPoints: 10 });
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
    // team_1 attacks team_2 for 1 damage exactly once: 10 -> 9.
    expect(fake.store.get(`liveSessions/${SID}/teams/team_2`)).toMatchObject({ hp: 9 });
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

  test("double-resolve is idempotent via battlePhase compare-and-set", async () => {
    await seedBattleRound();

    const ra = await resolveBattleRound(db, SID, "q1", 0);
    const rb = await resolveBattleRound(db, SID, "q1", 0);

    expect(ra.ok).toBe(true);
    expect(rb.ok).toBe(true);
    expect(fake.store.get(`liveSessions/${SID}/teams/team_2`)).toMatchObject({ hp: 9 });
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
