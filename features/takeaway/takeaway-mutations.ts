import {
  PersistedWriteRejectedError,
  type Db,
  type TransactionScope,
} from "jazz-tools"

import { app } from "@/schema"
import { nowIso } from "@/features/live/deck-mutations"
import { generateJoinCode, normalizeJoinCode } from "@/features/live/join-codes"
import {
  classById,
  classByJoinCode,
  classesByOwner,
  memberByClassUid,
  membersByClass,
  takeawayById,
  takeawaysByClass,
} from "@/features/live/refs"
import type {
  ClassDoc,
  ClassMemberDoc,
  TakeawayDoc,
} from "@/features/takeaway/types"

const DEFAULT_TAKEAWAY_MARKDOWN = `## Welcome

Write your TakeAway here. Split cards with \`---\` on its own line.

---

## Check

? What is $2 + 2$?

1. 3
2. 4
3. 5
4. 6
5. 7

**Correct:** 2
**Explain:** $2+2=4$.
`

function asRecord(row: object): Record<string, unknown> {
  return row as Record<string, unknown>
}

export function mapClassDoc(
  id: string,
  data: Record<string, unknown>
): ClassDoc {
  return {
    id,
    ownerId: typeof data.ownerId === "string" ? data.ownerId : "",
    name: typeof data.name === "string" ? data.name : "Untitled",
    joinCode: typeof data.joinCode === "string" ? data.joinCode : "",
    createdAt: typeof data.createdAt === "string" ? data.createdAt : nowIso(),
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : nowIso(),
  }
}

export function mapClassMemberDoc(
  id: string,
  data: Record<string, unknown>
): ClassMemberDoc {
  return {
    id,
    classId: typeof data.classId === "string" ? data.classId : "",
    uid: typeof data.uid === "string" ? data.uid : "",
    name: typeof data.name === "string" ? data.name : "Student",
    joinedAt: typeof data.joinedAt === "string" ? data.joinedAt : nowIso(),
  }
}

export function mapTakeawayDoc(
  id: string,
  data: Record<string, unknown>
): TakeawayDoc {
  return {
    id,
    classId: typeof data.classId === "string" ? data.classId : "",
    ownerId: typeof data.ownerId === "string" ? data.ownerId : "",
    title: typeof data.title === "string" ? data.title : "Untitled",
    markdown: typeof data.markdown === "string" ? data.markdown : "",
    createdAt: typeof data.createdAt === "string" ? data.createdAt : nowIso(),
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : nowIso(),
  }
}

export function validateClassName(
  name: string
): { ok: true; name: string } | { ok: false; error: string } {
  const trimmed = name.trim()
  if (!trimmed) return { ok: false, error: "Name is required." }
  return { ok: true, name: trimmed }
}

export function validateTakeawayTitle(
  title: string
): { ok: true; title: string } | { ok: false; error: string } {
  const trimmed = title.trim()
  if (!trimmed) return { ok: false, error: "Title is required." }
  return { ok: true, title: trimmed }
}

let exclusiveChain: Promise<void> = Promise.resolve()

async function runExclusive<T>(
  db: Db,
  fn: (tx: TransactionScope<"exclusive">) => Promise<T>,
  attempts = 3
): Promise<T> {
  const prev = exclusiveChain
  let release!: () => void
  exclusiveChain = new Promise<void>((r) => {
    release = r
  })
  await prev
  try {
    let last: unknown = null
    for (let i = 0; i < attempts; i++) {
      try {
        const res = await db.exclusiveTransaction(fn)
        return await res.wait()
      } catch (e) {
        last = e
        if (i + 1 < attempts && e instanceof PersistedWriteRejectedError) {
          await new Promise((r) => setTimeout(r, 100 * (i + 1)))
          continue
        }
        throw e
      }
    }
    throw last
  } finally {
    release()
  }
}

function txError(e: unknown, fallback: string): { ok: false; error: string } {
  if (e instanceof PersistedWriteRejectedError) {
    return { ok: false, error: fallback }
  }
  if (e instanceof Error && e.message.trim()) {
    return { ok: false, error: e.message }
  }
  return { ok: false, error: fallback }
}

/** Mint a unique 6-digit class code (checks classes table only). */
async function mintClassCode(
  tx: TransactionScope<"exclusive">
): Promise<string> {
  for (let attempt = 0; attempt < 24; attempt++) {
    const code = generateJoinCode()
    const taken = await tx.one(classByJoinCode(code))
    if (!taken) return code
  }
  throw new Error("Could not allocate a code")
}

export async function createClassFromName(
  db: Db,
  uid: string,
  name: string
): Promise<
  { ok: true; classId: string; code: string } | { ok: false; error: string }
> {
  const v = validateClassName(name)
  if (!v.ok) return v
  try {
    // Jazz alpha: exclusiveTransaction requires the client to exist first.
    await db.all(classesByOwner(uid).limit(1))
    return await runExclusive(db, async (tx) => {
      const code = await mintClassCode(tx)
      const now = nowIso()
      const inserted = tx.insert(app.classes, {
        ownerId: uid,
        name: v.name,
        joinCode: code,
        createdAt: now,
        updatedAt: now,
      })
      return { ok: true as const, classId: inserted.id, code }
    })
  } catch (e) {
    return txError(e, "Could not create class")
  }
}

export async function deleteClassById(
  db: Db,
  uid: string,
  classId: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const existing = await db.one(classById(classId))
    if (!existing || existing.ownerId !== uid) {
      return { ok: false, error: "Class not found." }
    }
    await db.transaction(async (tx) => {
      const members = await tx.all(membersByClass(classId))
      for (const m of members) tx.delete(app.classMembers, m.id)
      const takes = await tx.all(takeawaysByClass(classId))
      for (const t of takes) tx.delete(app.takeaways, t.id)
      tx.delete(app.classes, existing.id)
    })
    return { ok: true }
  } catch (e) {
    return txError(e, "Could not delete class")
  }
}

export async function changeClassJoinCode(
  db: Db,
  classId: string,
  actorUid: string
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  try {
    await db.one(classById(classId))
    return await runExclusive(db, async (tx) => {
      const row = await tx.one(classById(classId))
      if (!row) throw new Error("Class not found.")
      if (row.ownerId !== actorUid) {
        throw new Error("Only the teacher can change the code.")
      }
      const code = await mintClassCode(tx)
      tx.update(app.classes, row.id, {
        joinCode: code,
        updatedAt: nowIso(),
      })
      return { ok: true as const, code }
    })
  } catch (e) {
    return txError(e, "Could not change code")
  }
}

/** Resolve a class join code (no TTL — classes are persistent). */
export async function resolveClassCode(
  db: Db,
  code: string
): Promise<{ ok: true; classId: string } | { ok: false; error: string }> {
  const normalized = normalizeJoinCode(code)
  if (!normalized) return { ok: false, error: "Invalid code" }
  const row = await db.one(classByJoinCode(normalized), { tier: "edge" })
  if (!row || typeof row.id !== "string") {
    return { ok: false, error: "Not found" }
  }
  return { ok: true, classId: row.id }
}

/** Join a class by code (or by id after resolve). Idempotent. */
export async function joinClass(
  db: Db,
  classId: string,
  uid: string,
  name: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const trimmed = name.trim() || "Student"
  try {
    const klass = await db.one(classById(classId), { tier: "edge" })
    if (!klass) return { ok: false, error: "Class not found." }
    // Teachers don't need a membership row to manage the class.
    if (klass.ownerId === uid) return { ok: true }

    return await runExclusive(db, async (tx) => {
      const existing = await tx.one(memberByClassUid(classId, uid))
      if (existing) {
        if (existing.name !== trimmed) {
          tx.update(app.classMembers, existing.id, { name: trimmed })
        }
        return { ok: true as const }
      }
      tx.insert(app.classMembers, {
        classId,
        uid,
        name: trimmed,
        joinedAt: nowIso(),
      })
      return { ok: true as const }
    })
  } catch (e) {
    return txError(e, "Could not join class")
  }
}

export async function createTakeawayFromTitle(
  db: Db,
  uid: string,
  classId: string,
  title: string
): Promise<{ ok: true; takeawayId: string } | { ok: false; error: string }> {
  const v = validateTakeawayTitle(title)
  if (!v.ok) return v
  try {
    const klass = await db.one(classById(classId))
    if (!klass || klass.ownerId !== uid) {
      return { ok: false, error: "Class not found." }
    }
    const now = nowIso()
    const { value } = db.insert(app.takeaways, {
      classId,
      ownerId: uid,
      title: v.title,
      markdown: DEFAULT_TAKEAWAY_MARKDOWN,
      createdAt: now,
      updatedAt: now,
    })
    return { ok: true, takeawayId: value.id }
  } catch (e) {
    return txError(e, "Could not create takeaway")
  }
}

export async function updateTakeaway(
  db: Db,
  uid: string,
  takeawayId: string,
  patch: { title?: string; markdown?: string }
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const existing = await db.one(takeawayById(takeawayId))
    if (!existing || existing.ownerId !== uid) {
      return { ok: false, error: "TakeAway not found." }
    }
    const next: { title?: string; markdown?: string; updatedAt: string } = {
      updatedAt: nowIso(),
    }
    if (patch.title != null) {
      const v = validateTakeawayTitle(patch.title)
      if (!v.ok) return v
      next.title = v.title
    }
    if (patch.markdown != null) {
      next.markdown = patch.markdown
    }
    db.update(app.takeaways, existing.id, next)
    return { ok: true }
  } catch (e) {
    return txError(e, "Could not save takeaway")
  }
}

export async function deleteTakeawayById(
  db: Db,
  uid: string,
  takeawayId: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const existing = await db.one(takeawayById(takeawayId))
    if (!existing || existing.ownerId !== uid) {
      return { ok: false, error: "TakeAway not found." }
    }
    db.delete(app.takeaways, existing.id)
    return { ok: true }
  } catch (e) {
    return txError(e, "Could not delete takeaway")
  }
}

export async function listOwnedClasses(
  db: Db,
  uid: string
): Promise<ClassDoc[]> {
  const rows = await db.all(classesByOwner(uid))
  return rows.map((r) => mapClassDoc(r.id, asRecord(r)))
}
