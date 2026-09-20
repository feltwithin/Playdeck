import type { ConvexReactClient } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { nowIso } from "@/features/live/deck-mutations"
import { toErrorMessage } from "@/features/live/mutation-errors"
import type {
  ClassDoc,
  ClassMemberDoc,
  TakeawayDoc,
} from "@/features/takeaway/types"

type Db = ConvexReactClient | null

const NOT_CONNECTED = "Not connected."

function classId(id: string): Id<"classes"> {
  return id as Id<"classes">
}

function takeawayId(id: string): Id<"takeaways"> {
  return id as Id<"takeaways">
}

// ---------------------------------------------------------------------------
// Mappers (Convex document -> plain UI types)
// ---------------------------------------------------------------------------

export function mapClassDoc(id: string, data: Record<string, unknown>): ClassDoc {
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

// ---------------------------------------------------------------------------
// Mutations
// ---------------------------------------------------------------------------

export async function createClassFromName(
  db: Db,
  _uid: string,
  name: string
): Promise<
  { ok: true; classId: string; code: string } | { ok: false; error: string }
> {
  const v = validateClassName(name)
  if (!v.ok) return v
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.takeaway.createClass, { name: v.name })
    return { ok: true, classId: result.classId, code: result.code }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not create class" }
  }
}

export async function deleteClassById(
  db: Db,
  _uid: string,
  classIdValue: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.takeaway.deleteClass, {
      classId: classId(classIdValue),
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not delete class" }
  }
}

export async function changeClassJoinCode(
  db: Db,
  classIdValue: string,
  _actorUid: string
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.takeaway.changeClassJoinCode, {
      classId: classId(classIdValue),
    })
    return { ok: true, code: result.code }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not change code" }
  }
}

/** Resolve a class join code (no TTL — classes are persistent). */
export async function resolveClassCode(
  db: Db,
  code: string
): Promise<{ ok: true; classId: string } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.query(api.takeaway.resolveClassCode, { code })
    if (!result) return { ok: false, error: "Not found" }
    return { ok: true, classId: result.classId }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Not found" }
  }
}

/** Join a class by id (or by id after resolve). Idempotent. */
export async function joinClass(
  db: Db,
  classIdValue: string,
  _uid: string,
  name: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.takeaway.join, {
      classId: classId(classIdValue),
      name,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not join class" }
  }
}

export async function createTakeawayFromTitle(
  db: Db,
  _uid: string,
  classIdValue: string,
  title: string
): Promise<{ ok: true; takeawayId: string } | { ok: false; error: string }> {
  const v = validateTakeawayTitle(title)
  if (!v.ok) return v
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const result = await db.mutation(api.takeaway.createTakeaway, {
      classId: classId(classIdValue),
      title: v.title,
    })
    return { ok: true, takeawayId: result.takeawayId }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not create takeaway" }
  }
}

export async function updateTakeaway(
  db: Db,
  _uid: string,
  takeawayIdValue: string,
  patch: { title?: string; markdown?: string }
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  if (patch.title != null) {
    const v = validateTakeawayTitle(patch.title)
    if (!v.ok) return v
  }
  try {
    await db.mutation(api.takeaway.updateTakeaway, {
      takeawayId: takeawayId(takeawayIdValue),
      title: patch.title,
      markdown: patch.markdown,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not save takeaway" }
  }
}

export async function deleteTakeawayById(
  db: Db,
  _uid: string,
  takeawayIdValue: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.takeaway.removeTakeaway, {
      takeawayId: takeawayId(takeawayIdValue),
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not delete takeaway" }
  }
}
