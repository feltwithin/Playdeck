import { afterAll, afterEach, beforeAll, beforeEach, vi } from "vitest"
import {
  createAccountManager,
  createDb,
  schema as s,
  type Db,
} from "jazz-tools"
import {
  deploy,
  startLocalJazzServer,
  type LocalJazzServerHandle,
} from "jazz-tools/testing"

import { app } from "@/schema"

// ---------------------------------------------------------------------------
// Shared in-memory Jazz authority for features/live/*.test.ts.
//
// Design (Phase 1 stabilization):
// - beforeAll starts ONE in-memory sync server + ONE deploy (OPEN permissions,
//   enforcing no ACLs), then runs a
//   probe write+read so a broken authority fails fast before any test runs.
//   This replaces the old per-test `startLocalJazzServer + deploy` (~48 boots
//   per suite) that OOM'd workers (`Ineffective mark-compacts`) and flaked
//   with `ERR_IPC_CHANNEL_CLOSED`.
// - beforeEach creates a FRESH Db on the shared server (fresh account
//   manager, memory driver, fresh local-first account). Row isolation still
//   comes from a unique SID per test (overwritten by seedSession's real
//   sessionId, same as before).
// - The Db handed to tests is wrapped in a serial gate (below): exactly one
//   `one` / `all` / `exclusiveTransaction` runs at a time. Plain writes pass
//   straight through.
// - afterEach shuts down ONLY the Db (napi-teardown guarded), then yields a
//   short quiescence beat so query-coverage bookkeeping settles before the
//   next fresh Db attaches (mitigates the prior `NotObserved: Timed out
//   waiting for query coverage` wedge seen ~test 7 with a shared-Db attempt).
// - afterAll shuts down the Db (if any) and stops the server.
//
// Why the gate: bisected 2026-09-17 — on jazz-tools 2.0.0-alpha.55, same-Db
// edge-tier reads (`db.one` / `db.all`) overlapping an open same-Db exclusive
// transaction livelock: the read never resolves, `res.wait()` never resolves,
// and the worker grows to the 4GB heap limit (`Ineffective mark-compacts`)
// even for a single test. The production `runExclusive` chain already
// serializes the transaction sections, but each mutation's fast-path reads
// run outside it, so `Promise.all([m1, m2])` race tests can still land a read
// inside the other's transaction window. Separately, three *concurrent* reads
// (e.g. restartQuestion's guard fan-out) leave the client runtime in a state
// where `db.shutdown()` stalls ~8-29s (grace-drain timeout) even though every
// read resolved. The gate closes both windows by serializing all gated ops.
// Race-test semantics are preserved: the loser's in-transaction fresh reads
// still observe the winner's commit (the chain releases only after `wait()`
// resolves), so first-wins / idempotent / compare-and-set assertions behave
// identically — only the alpha-runtime hazards are removed. Plain writes are
// never gated, so mid-flight inserts (e.g. an answer landing mid-stop) still
// land concurrently as designed.
//
// Permissions themselves are covered separately in
// test/jazz-permissions.test.ts against the real permissions bundle.
// ---------------------------------------------------------------------------

export const openPermissions = s.definePermissions(app, ({ policy }) => {
  for (const table of [
    "decks",
    "liveSessions",
    "players",
    "pollVotes",
    "questionStates",
    "questionSubmissions",
    "questionResults",
    "classes",
    "classMembers",
    "takeaways",
  ] as const) {
    policy[table].allowRead.always()
    policy[table].allowInsert.always()
    policy[table].allowUpdate.always()
    policy[table].allowDelete.always()
  }
})

vi.setConfig({ testTimeout: 60000, hookTimeout: 120000 })

let server: LocalJazzServerHandle | undefined
let db: Db | undefined
let sidCounter = 0

export interface SharedJazzSync {
  setDb: (db: Db) => void
  setSID: (sid: string) => void
}

// ---------------------------------------------------------------------------
// Serial gate (see header): exactly one gated Db operation at a time.
// Plain writes and tx-scoped ops bypass the gate.
// ---------------------------------------------------------------------------

class DbMutex {
  private tail: Promise<void> = Promise.resolve()

  async run<T>(fn: () => Promise<T>): Promise<T> {
    const prev = this.tail
    let release!: () => void
    this.tail = new Promise<void>((r) => {
      release = r
    })
    await prev
    try {
      return await fn()
    } finally {
      release()
    }
  }
}

type ExclusiveResult = { wait: (...args: never[]) => Promise<unknown> }

function gatedDb(raw: Db): Db {
  const mutex = new DbMutex()
  const handler: ProxyHandler<Db> = {
    get(target, prop: string | symbol, _receiver: unknown) {
      const value = (target as unknown as Record<string | symbol, unknown>)[
        prop
      ]
      if (prop === "one" || prop === "all") {
        const fn = value as (...args: never[]) => Promise<unknown>
        return (...args: never[]) => mutex.run(() => fn.apply(target, args))
      }
      if (prop === "exclusiveTransaction") {
        const fn = value as (...args: never[]) => Promise<ExclusiveResult>
        return (...args: never[]) =>
          mutex.run(async () => {
            const res = await fn.apply(target, args)
            // Settle inside the gate: the runtime keeps the transaction
            // window open until the durability wait resolves, so releasing
            // earlier would reopen the overlap livelock. The caller's own
            // `res.wait()` (e.g. prod `runExclusive`) then resolves
            // immediately against settled state.
            await res.wait()
            return res
          })
      }
      if (typeof value === "function") {
        return (value as (...args: never[]) => unknown).bind(target)
      }
      return value
    },
  }
  return new Proxy(raw, handler)
}

// Short settle beat between tests: lets the previous Db's shutdown and the
// authority's query-coverage bookkeeping drain before the next fresh Db
// attaches. Kept small so hook timeouts are unaffected.
const QUIESCE_MS = 50
function quiesce(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, QUIESCE_MS))
}

export function setupSharedJazzServer(sync: SharedJazzSync): void {
  beforeAll(async () => {
    server = await startLocalJazzServer({ inMemory: true })
    await deploy({
      serverUrl: server.url,
      appId: server.appId,
      adminSecret: server.adminSecret,
      schema: app,
      permissions: openPermissions,
    })
    // Probe: fail fast if the authority didn't come up healthy.
    let stored: string | null = null
    const probeAccounts = await createAccountManager({
      appId: server.appId,
      serverUrl: server.url,
      store: {
        read: async () => stored,
        update: async (transform) => {
          stored = transform(stored)
        },
      },
    })
    const probeDb = await createDb({
      appId: server.appId,
      serverUrl: server.url,
      account: probeAccounts.createLocalFirst(),
      driver: { type: "memory" },
    })
    try {
      const nonce = crypto.randomUUID()
      probeDb.insert(app.decks, {
        ownerId: crypto.randomUUID(),
        title: `probe-${nonce}`,
        slides: [],
        updatedAt: "t",
      })
      const rows = await probeDb.all(
        app.decks.where({ title: `probe-${nonce}` })
      )
      if (rows.length !== 1) {
        throw new Error(
          `Shared Jazz probe failed: expected 1 deck, saw ${rows.length}`
        )
      }
    } finally {
      await probeDb.shutdown().catch(() => {})
    }
  }, 120000)

  beforeEach(async () => {
    if (!server)
      throw new Error("Shared Jazz server not started (beforeAll failed?)")
    // Let any prior teardown settle before attaching a fresh client.
    await quiesce()
    let stored: string | null = null
    const accounts = await createAccountManager({
      appId: server.appId,
      serverUrl: server.url,
      store: {
        read: async () => stored,
        update: async (transform) => {
          stored = transform(stored)
        },
      },
    })
    const raw = await createDb({
      appId: server.appId,
      serverUrl: server.url,
      account: accounts.createLocalFirst(),
      driver: { type: "memory" },
    })
    db = gatedDb(raw)
    sidCounter += 1
    sync.setDb(db)
    sync.setSID(`s${sidCounter}`)
  }, 120000)

  afterEach(async () => {
    const current = db
    db = undefined
    await current?.shutdown().catch(() => {})
    await quiesce()
  }, 120000)

  afterAll(async () => {
    const current = db
    db = undefined
    await current?.shutdown().catch(() => {})
    await server?.stop().catch(() => {})
    server = undefined
  })
}
