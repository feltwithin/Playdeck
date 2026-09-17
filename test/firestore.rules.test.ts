import { readFileSync } from "node:fs"
import { beforeAll, afterAll, beforeEach, describe, it } from "vitest"

// Skip gracefully when run via plain `pnpm test` without emulator.
// Run explicitly with:
//   pnpm exec firebase emulators:exec --only firestore \
//     "pnpm exec vitest run test/firestore.rules.test.ts"
const HAS_EMULATOR = Boolean(process.env.FIRESTORE_EMULATOR_HOST)
const describeEmu = HAS_EMULATOR ? describe : describe.skip
import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
  type RulesTestEnvironment,
} from "@firebase/rules-unit-testing"
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  deleteDoc,
  updateDoc,
  Timestamp,
  where,
} from "firebase/firestore"

let env: RulesTestEnvironment

const PROJECT_ID = "playdeck-rules-test"
const SESSION = "sess1"
const PRESENTER = "presenter1"
const ALICE = "alice"
const BOB = "bob"

function anonDb(uid: string) {
  return env
    .authenticatedContext(uid, {
      firebase: { sign_in_provider: "anonymous" },
    })
    .firestore()
}

async function seedAsPresenter() {
  const ctx = env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore()
    await setDoc(doc(db, `liveSessions/${SESSION}`), {
      presenterUid: PRESENTER,
      deckTitle: "Test",
      markdown: "# Hi",
      activeSlideIndex: 0,
      status: "live",
      gamePhase: "lobby",
      closedPollKeys: ["poll_closed"],
    })
    await setDoc(doc(db, `liveSessions/${SESSION}/players/${ALICE}`), {
      uid: ALICE,
      name: "Alice",
      playPoints: 0,
      teamId: "team-a",
    })
    await setDoc(doc(db, `liveSessions/${SESSION}/players/${BOB}`), {
      uid: BOB,
      name: "Bob",
      playPoints: 5,
      teamId: "team-b",
    })
    await setDoc(doc(db, `liveSessions/${SESSION}/players/cara`), {
      uid: "cara",
      name: "Cara",
      playPoints: 0,
      teamId: "team-a",
    })
    await setDoc(doc(db, `liveSessions/${SESSION}/teams/team-a`), {
      teamId: "team-a",
      name: "A",
      leaderUid: ALICE,
    })
    await setDoc(doc(db, `liveSessions/${SESSION}/teams/team-b`), {
      teamId: "team-b",
      name: "B",
    })
    await setDoc(doc(db, `liveSessions/${SESSION}/questionStates/q1`), {
      questionKey: "q1",
      status: "open",
      openedAtMs: Date.now(),
      deadlineMs: Date.now() + 60_000,
      durationSec: 60,
      correctOptionIndex: 0,
      awardsSettled: false,
    })
  })
  return ctx
}

beforeAll(async () => {
  if (!HAS_EMULATOR) return
  env = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules: readFileSync("firestore.rules", "utf8"),
      host: "127.0.0.1",
      port: 8080,
    },
  })
}, 30000)

beforeEach(async () => {
  if (!HAS_EMULATOR) return
  await env.clearFirestore()
  await seedAsPresenter()
})

afterAll(async () => {
  if (!HAS_EMULATOR) return
  await env?.cleanup()
})

describeEmu("decks and sessions are presenter-only", () => {
  it("anon cannot create decks or sessions, presenters can", async () => {
    const anon = anonDb("anon1")
    await assertFails(
      setDoc(doc(anon, "users/anon1/decks/d1"), {
        title: "Anon deck",
        updatedAt: new Date().toISOString(),
        slides: [{ id: "s1", title: "t", body: "b" }],
      }),
    )
    await assertFails(
      setDoc(doc(anon, "liveSessions/anon-session"), {
        presenterUid: "anon1",
        deckTitle: "Anon",
        markdown: "# x",
        activeSlideIndex: 0,
        status: "live",
        gamePhase: "lobby",
      }),
    )

    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertSucceeds(
      setDoc(doc(presenterDb, "users/presenter1/decks/d1"), {
        title: "Real deck",
        updatedAt: new Date().toISOString(),
        slides: [{ id: "s1", title: "t", body: "b" }],
      }),
    )
    // presenterUid must equal the caller
    await assertFails(
      setDoc(doc(presenterDb, "liveSessions/spoof"), {
        presenterUid: "someone-else",
        deckTitle: "Spoof",
        markdown: "# x",
        activeSlideIndex: 0,
        status: "live",
        gamePhase: "lobby",
      }),
    )
  })

  it("presenter cannot rewrite presenterUid or reopen closed polls", async () => {
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertFails(
      updateDoc(doc(presenterDb, `liveSessions/${SESSION}`), {
        presenterUid: "mallory",
      }),
    )
    await assertFails(
      updateDoc(doc(presenterDb, `liveSessions/${SESSION}`), {
        closedPollKeys: [],
      }),
    )
    await assertSucceeds(
      updateDoc(doc(presenterDb, `liveSessions/${SESSION}`), {
        activeSlideIndex: 2,
      }),
    )
  })
})

describeEmu("joinCodes", () => {
  it("presenter can mint own code, anon audience cannot hijack", async () => {
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertSucceeds(
      setDoc(doc(presenterDb, "joinCodes/ABC123"), {
        sessionId: SESSION,
        presenterUid: PRESENTER,
        expiresAt: Timestamp.fromDate(new Date(Date.now() + 3600_000)),
      }),
    )

    const aliceDb = env.authenticatedContext(ALICE).firestore()
    // hijack: overwrite presenter code to point elsewhere
    await assertFails(
      setDoc(doc(aliceDb, "joinCodes/ABC123"), {
        sessionId: "evil",
        presenterUid: ALICE,
        expiresAt: Timestamp.fromDate(new Date(Date.now() + 3600_000)),
      }),
    )
    // delete other's code
    await assertFails(deleteDoc(doc(aliceDb, "joinCodes/ABC123")))
  })

  it("codes are not listable and cannot point at other presenters sessions", async () => {
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertSucceeds(
      setDoc(doc(presenterDb, "joinCodes/ABC123"), {
        sessionId: SESSION,
        presenterUid: PRESENTER,
        expiresAt: Timestamp.fromDate(new Date(Date.now() + 3600_000)),
      }),
    )
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    await assertFails(getDocs(collection(aliceDb, "joinCodes")))

    // foreign session owned by someone else
    await env.withSecurityRulesDisabled(async (c) => {
      const db = c.firestore()
      await setDoc(doc(db, "liveSessions/sess-evil"), {
        presenterUid: "evil",
        deckTitle: "Evil",
        markdown: "# x",
        activeSlideIndex: 0,
        status: "live",
        gamePhase: "lobby",
      })
    })
    await assertFails(
      setDoc(doc(presenterDb, "joinCodes/EVIL01"), {
        sessionId: "sess-evil",
        presenterUid: PRESENTER,
        expiresAt: Timestamp.fromDate(new Date(Date.now() + 3600_000)),
      }),
    )
    // bad code format
    await assertFails(
      setDoc(doc(presenterDb, "joinCodes/abc"), {
        sessionId: SESSION,
        presenterUid: PRESENTER,
        expiresAt: Timestamp.fromDate(new Date(Date.now() + 3600_000)),
      }),
    )
  })
})

describeEmu("players schema", () => {
  it("blocks playPoints mint on create and large jumps on update", async () => {
    const mallory = env.authenticatedContext("mallory").firestore()
    await assertFails(
      setDoc(doc(mallory, `liveSessions/${SESSION}/players/mallory`), {
        uid: "mallory",
        name: "Mallory",
        playPoints: 1000000000,
      }),
    )
    await assertSucceeds(
      setDoc(doc(mallory, `liveSessions/${SESSION}/players/mallory`), {
        uid: "mallory",
        name: "Mallory",
        playPoints: 0,
      }),
    )

    const bobDb = env.authenticatedContext(BOB).firestore()
    // +1e9 jump blocked (max +20 per write)
    await assertFails(
      updateDoc(doc(bobDb, `liveSessions/${SESSION}/players/${BOB}`), {
        uid: BOB,
        name: "Bob",
        playPoints: 1000000000,
      }),
    )
  })

  it("owner cannot smuggle teamId through a points update, but team join path works", async () => {
    const bobDb = env.authenticatedContext(BOB).firestore()
    // teamId pinned on the name/points path: a points bump bundled with a
    // team switch is denied (would bypass team-size limits silently)
    await assertFails(
      updateDoc(doc(bobDb, `liveSessions/${SESSION}/players/${BOB}`), {
        uid: BOB,
        name: "Bob",
        playPoints: 15,
        teamId: "team-a",
      }),
    )
    // teamId-only join path allowed
    await assertSucceeds(
      updateDoc(doc(bobDb, `liveSessions/${SESSION}/players/${BOB}`), {
        teamId: "team-a",
      }),
    )
    // owner can delete (leave) their own doc
    await assertSucceeds(
      deleteDoc(doc(bobDb, `liveSessions/${SESSION}/players/${BOB}`)),
    )
  })
})

describeEmu("votes schema", () => {
  it("enforces deterministic ids and rejects out-of-range optionIndex", async () => {
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    await assertFails(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/pollVotes/v1`), {
        uid: ALICE,
        pollKey: "p1",
        optionIndex: 9999,
      }),
    )
    // random id rejected even with a valid body (one doc per voter+poll)
    await assertFails(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/pollVotes/random-id`), {
        uid: ALICE,
        pollKey: "poll_abc",
        optionIndex: 1,
      }),
    )
    await assertSucceeds(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/pollVotes/vote_${ALICE}__poll_abc`), {
        uid: ALICE,
        pollKey: "poll_abc",
        optionIndex: 1,
      }),
    )
  })

  it("blocks non-members, presenters, and closed polls", async () => {
    const mallory = env.authenticatedContext("mallory").firestore()
    await assertFails(
      setDoc(doc(mallory, `liveSessions/${SESSION}/pollVotes/vote_mallory__poll_abc`), {
        uid: "mallory",
        pollKey: "poll_abc",
        optionIndex: 0,
      }),
    )
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertFails(
      setDoc(
        doc(presenterDb, `liveSessions/${SESSION}/pollVotes/vote_${PRESENTER}__poll_abc`),
        {
          uid: PRESENTER,
          pollKey: "poll_abc",
          optionIndex: 0,
        },
      ),
    )
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    await assertFails(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/pollVotes/vote_${ALICE}__poll_closed`), {
        uid: ALICE,
        pollKey: "poll_closed",
        optionIndex: 0,
      }),
    )
  })
})

describeEmu("submissions are secret until reveal", () => {
  it("requires an open question and deterministic ids", async () => {
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    // q-missing was never opened
    await assertFails(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/questionSubmissions/sub_${ALICE}__q_missing`), {
        uid: ALICE,
        questionKey: "q_missing",
        optionIndex: 0,
      }),
    )
    // q1 is open in seed
    await assertSucceeds(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/questionSubmissions/sub_${ALICE}__q1`), {
        uid: ALICE,
        questionKey: "q1",
        optionIndex: 1,
      }),
    )
    // second doc for the same answer rejected
    await assertFails(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/questionSubmissions/another-id`), {
        uid: ALICE,
        questionKey: "q1",
        optionIndex: 1,
      }),
    )
  })

  it("isolates reads to owner and presenter", async () => {
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    await assertSucceeds(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/questionSubmissions/sub_${ALICE}__q1`), {
        uid: ALICE,
        questionKey: "q1",
        optionIndex: 1,
      }),
    )
    const bobDb = env.authenticatedContext(BOB).firestore()
    await assertFails(
      getDoc(doc(bobDb, `liveSessions/${SESSION}/questionSubmissions/sub_${ALICE}__q1`)),
    )
    await assertFails(
      getDocs(collection(bobDb, `liveSessions/${SESSION}/questionSubmissions`)),
    )
    // owner-scoped query works
    await assertSucceeds(
      getDocs(
        query(
          collection(bobDb, `liveSessions/${SESSION}/questionSubmissions`),
          where("uid", "==", BOB),
        ),
      ),
    )
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertSucceeds(
      getDoc(doc(presenterDb, `liveSessions/${SESSION}/questionSubmissions/sub_${ALICE}__q1`)),
    )
  })

  it("allows owner existence checks on missing answer docs", async () => {
    // Regression: submitQuestionAnswer runs tx.get(subRef) before the first
    // submit. With an owner check against resource.data, that read failed
    // with permission-denied (BatchGetDocuments) because missing docs have
    // no resource.data. Owner ID-pinned get must succeed with exists() false.
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    const bobDb = env.authenticatedContext(BOB).firestore()
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertSucceeds(
      getDoc(doc(aliceDb, `liveSessions/${SESSION}/questionSubmissions/sub_${ALICE}__q1`)),
    )
    // Cross-owner existence probes stay denied, even when missing.
    await assertFails(
      getDoc(doc(bobDb, `liveSessions/${SESSION}/questionSubmissions/sub_${ALICE}__q1`)),
    )
    // Presenter can existence-check anyone's doc.
    await assertSucceeds(
      getDoc(doc(presenterDb, `liveSessions/${SESSION}/questionSubmissions/sub_${ALICE}__q1`)),
    )
  })

  it("presenter-published aggregates are room-readable, member writes denied", async () => {
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertSucceeds(
      setDoc(doc(presenterDb, `liveSessions/${SESSION}/questionResults/q1`), {
        questionKey: "q1",
        counts: [2, 5],
        answeredCount: 7,
        correctOptionIndex: 1,
      }),
    )
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    await assertSucceeds(
      getDoc(doc(aliceDb, `liveSessions/${SESSION}/questionResults/q1`)),
    )
    await assertFails(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/questionResults/q1`), {
        questionKey: "q1",
        counts: [99],
        answeredCount: 99,
      }),
    )
  })
})

describeEmu("teamPrep / powerups", () => {
  it("blocks cross-team prep spoof", async () => {
    const bobDb = env.authenticatedContext(BOB).firestore()
    // Bob is team-b, cannot write team-a prep row
    await assertFails(
      setDoc(doc(bobDb, `liveSessions/${SESSION}/teamPrep/team-a`), {
        teamId: "team-a",
        targetTeamId: "team-b",
      }),
    )
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    await assertSucceeds(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/teamPrep/team-a`), {
        teamId: "team-a",
        targetTeamId: "team-b",
      }),
    )
  })

  it("only the team leader may write prep (not any member)", async () => {
    const caraDb = env.authenticatedContext("cara").firestore()
    // Cara is on team-a but not the leader
    await assertFails(
      setDoc(doc(caraDb, `liveSessions/${SESSION}/teamPrep/team-a`), {
        teamId: "team-a",
        targetTeamId: "team-b",
      }),
    )
  })

  it("blocks direct member minting; request flow works", async () => {
    const bobDb = env.authenticatedContext(BOB).firestore()
    await assertFails(
      setDoc(doc(bobDb, `liveSessions/${SESSION}/teams/team-a/powerups/x1`), {
        type: "shield",
        ownerUid: BOB,
        isUsed: false,
      }),
    )
    // cross-team request denied
    await assertFails(
      setDoc(doc(bobDb, `liveSessions/${SESSION}/powerupRequests/r1`), {
        uid: BOB,
        teamId: "team-a",
        powerupType: "shield",
        cost: 60,
        status: "pending",
      }),
    )
    // own-team request allowed
    await assertSucceeds(
      setDoc(doc(bobDb, `liveSessions/${SESSION}/powerupRequests/r1`), {
        uid: BOB,
        teamId: "team-b",
        powerupType: "shield",
        cost: 60,
        status: "pending",
      }),
    )
    // presenter fulfills; member cannot self-fulfill
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertFails(
      updateDoc(doc(bobDb, `liveSessions/${SESSION}/powerupRequests/r1`), {
        status: "fulfilled",
      }),
    )
    await assertSucceeds(
      updateDoc(doc(presenterDb, `liveSessions/${SESSION}/powerupRequests/r1`), {
        uid: BOB,
        teamId: "team-b",
        powerupType: "shield",
        cost: 60,
        status: "fulfilled",
      }),
    )
    // presenter mint allowed
    await assertSucceeds(
      setDoc(doc(presenterDb, `liveSessions/${SESSION}/teams/team-b/powerups/p1`), {
        type: "shield",
        ownerUid: BOB,
        isUsed: false,
      }),
    )
  })
})

describeEmu("questionStates timers", () => {
  it("presenter can start with deadline, audience cannot spoof duration", async () => {
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    await assertSucceeds(
      setDoc(doc(presenterDb, `liveSessions/${SESSION}/questionStates/q1b`), {
        questionKey: "q1b",
        status: "open",
        openedAtMs: Date.now(),
        deadlineMs: Date.now() + 27_000,
        durationSec: 27,
        correctOptionIndex: 1,
        awardsSettled: false,
      }),
    )
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    await assertFails(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/questionStates/q2`), {
        questionKey: "q2",
        status: "open",
        openedAtMs: Date.now(),
        deadlineMs: Date.now() + 27_000,
        durationSec: 27,
      }),
    )
    // out-of-range duration blocked even for presenter
    await assertFails(
      setDoc(doc(presenterDb, `liveSessions/${SESSION}/questionStates/q-bad`), {
        questionKey: "q-bad",
        status: "open",
        durationSec: 999,
      }),
    )
  })

  it("locks the answer and awards once set", async () => {
    const presenterDb = env.authenticatedContext(PRESENTER).firestore()
    // correctOptionIndex swap blocked (seed q1 has correctOptionIndex 0)
    await assertFails(
      updateDoc(doc(presenterDb, `liveSessions/${SESSION}/questionStates/q1`), {
        correctOptionIndex: 3,
      }),
    )
    // settle then try to unsettle
    await assertSucceeds(
      updateDoc(doc(presenterDb, `liveSessions/${SESSION}/questionStates/q1`), {
        status: "revealed",
        awardsSettled: true,
      }),
    )
    await assertFails(
      updateDoc(doc(presenterDb, `liveSessions/${SESSION}/questionStates/q1`), {
        awardsSettled: false,
      }),
    )
  })

  it("audience can close after deadline but not before, and cannot change timers", async () => {
    const past = Date.now() - 60_000
    await env.withSecurityRulesDisabled(async (c) => {
      const db = c.firestore()
      await setDoc(doc(db, `liveSessions/${SESSION}/questionStates/q-exp`), {
        questionKey: "q-exp",
        status: "open",
        openedAtMs: past,
        deadlineMs: past + 5_000,
        durationSec: 5,
        correctOptionIndex: 0,
        awardsSettled: false,
      })
      await setDoc(doc(db, `liveSessions/${SESSION}/questionStates/q-future`), {
        questionKey: "q-future",
        status: "open",
        openedAtMs: Date.now(),
        deadlineMs: Date.now() + 120_000,
        durationSec: 120,
        correctOptionIndex: 0,
        awardsSettled: false,
      })
    })
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    // expired -> close succeeds (status-only)
    await assertSucceeds(
      updateDoc(doc(aliceDb, `liveSessions/${SESSION}/questionStates/q-exp`), {
        status: "revealed",
      }),
    )
    // smuggling awardsSettled alongside the close fails
    await assertFails(
      updateDoc(doc(aliceDb, `liveSessions/${SESSION}/questionStates/q-future`), {
        status: "open",
        awardsSettled: true,
      }),
    )
    // future deadline -> close fails
    await assertFails(
      updateDoc(doc(aliceDb, `liveSessions/${SESSION}/questionStates/q-future`), {
        status: "revealed",
      }),
    )
  })
})
