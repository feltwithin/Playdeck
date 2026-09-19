import type { Db } from "jazz-tools"

import { app } from "@/schema"
import { joinCodeByCode } from "@/features/live/refs"

export const JOIN_CODE_TTL_SECONDS = 24 * 60 * 60

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

export function generateJoinCode(): string {
  const len = 6
  const bytes = new Uint8Array(len)
  crypto.getRandomValues(bytes)
  let out = ""
  for (let i = 0; i < len; i++) {
    out += CODE_CHARS[bytes[i]! % CODE_CHARS.length]!
  }
  return out
}

export function normalizeJoinCode(raw: string): string | null {
  const t = raw.trim().toUpperCase()
  if (t.length < 4 || t.length > 8) return null
  if (!/^[A-Z0-9]+$/.test(t)) return null
  return t
}

function codeExpiryMs(ttlSeconds: number): number {
  return Date.now() + ttlSeconds * 1000
}

export async function registerJoinCode(
  db: Db,
  sessionId: string,
  presenterUid: string,
  ttlSeconds = JOIN_CODE_TTL_SECONDS,
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  const sid = sessionId.trim()
  if (!sid) return { ok: false, error: "sessionId is required" }
  for (let attempt = 0; attempt < 24; attempt++) {
    const code = generateJoinCode()
    try {
      // Atomic allocate: the authority accepts this as one serializable unit,
      // so two presenters racing for the same code cannot both win.
      const result = await db.exclusiveTransaction(async (tx) => {
        const taken = await tx.one(joinCodeByCode(code))
        if (taken) throw new Error("taken")
        const created = tx.insert(app.joinCodes, {
          code,
          sessionId: sid,
          presenterId: presenterUid,
          expiresAt: codeExpiryMs(ttlSeconds),
        })
        return created.code
      })
      await result.wait()
      return { ok: true, code }
    } catch {
      continue
    }
  }
  return { ok: false, error: "Could not allocate a code" }
}

export async function resolveJoinCode(
  db: Db,
  code: string,
): Promise<{ ok: true; sessionId: string } | { ok: false; error: string }> {
  const normalized = normalizeJoinCode(code)
  if (!normalized) return { ok: false, error: "Invalid code" }
  const row = await db.one(joinCodeByCode(normalized))
  if (!row || typeof row.sessionId !== "string" || !row.sessionId) {
    return { ok: false, error: "Not found" }
  }
  if (typeof row.expiresAt === "number" && row.expiresAt < Date.now()) {
    return { ok: false, error: "Not found" }
  }
  return { ok: true, sessionId: row.sessionId }
}

export async function deleteJoinCode(
  db: Db,
  code: string,
): Promise<void> {
  const normalized = normalizeJoinCode(code)
  if (!normalized) return
  const row = await db.one(joinCodeByCode(normalized))
  if (row) db.delete(app.joinCodes, row.id)
}

export async function changeJoinCode(
  db: Db,
  oldCode: string,
  newCode: string,
  sessionId: string,
  presenterUid: string,
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  const oldN = normalizeJoinCode(oldCode)
  const newN = normalizeJoinCode(newCode)
  if (!oldN || !newN) {
    return { ok: false, error: "Invalid code format (must be 4-8 alphanumeric characters)" }
  }
  if (!sessionId.trim()) return { ok: false, error: "sessionId is required" }
  if (oldN === newN) return { ok: true, code: newN }
  try {
    const result = await db.exclusiveTransaction(async (tx) => {
      const taken = await tx.one(joinCodeByCode(newN))
      if (taken) throw new Error("taken")
      tx.insert(app.joinCodes, {
        code: newN,
        sessionId: sessionId.trim(),
        presenterId: presenterUid,
        expiresAt: codeExpiryMs(JOIN_CODE_TTL_SECONDS),
      })
      const old = await tx.one(joinCodeByCode(oldN))
      if (old) tx.delete(app.joinCodes, old.id)
      return newN
    })
    await result.wait()
    return { ok: true, code: newN }
  } catch (e) {
    if (e instanceof Error && e.message === "taken") {
      return { ok: false, error: "Code is already in use" }
    }
    return { ok: false, error: e instanceof Error ? e.message : "Could not change code" }
  }
}
