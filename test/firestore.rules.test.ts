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
import { doc, setDoc, deleteDoc, updateDoc, Timestamp } from "firebase/firestore"

let env: RulesTestEnvironment

const PROJECT_ID = "playdeck-rules-test"
const SESSION = "sess1"
const PRESENTER = "presenter1"
const ALICE = "alice"
const BOB = "bob"

async function seedAsPresenter() {
  const ctx = env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore()
    await setDoc(doc(db, `liveSessions/${SESSION}`), {
      presenterUid: PRESENTER,
      deckTitle: "Test",
      markdown: "# Hi",
      activeSlideIndex: 0,
      status: "live",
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
    await setDoc(doc(db, `liveSessions/${SESSION}/teams/team-a`), {
      teamId: "team-a",
      name: "A",
      leaderUid: ALICE,
    })
    await setDoc(doc(db, `liveSessions/${SESSION}/teams/team-b`), {
      teamId: "team-b",
      name: "B",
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
})

describeEmu("votes schema", () => {
  it("rejects out-of-range optionIndex", async () => {
    const aliceDb = env.authenticatedContext(ALICE).firestore()
    await assertFails(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/pollVotes/v1`), {
        uid: ALICE,
        pollKey: "p1",
        optionIndex: 9999,
      }),
    )
    await assertSucceeds(
      setDoc(doc(aliceDb, `liveSessions/${SESSION}/pollVotes/v1`), {
        uid: ALICE,
        pollKey: "p1",
        optionIndex: 1,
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

  it("blocks minting powerup into another team", async () => {
    const bobDb = env.authenticatedContext(BOB).firestore()
    await assertFails(
      setDoc(doc(bobDb, `liveSessions/${SESSION}/teams/team-a/powerups/x1`), {
        type: "shield",
        ownerUid: BOB,
        isUsed: false,
      }),
    )
  })
})
