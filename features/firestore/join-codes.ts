import {
  deleteDoc,
  getDoc,
  runTransaction,
  serverTimestamp,
  Timestamp,
  type Firestore,
} from "firebase/firestore"

import { joinCodeDocRef } from "@/features/firestore/refs"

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

export async function registerJoinCode(
  db: Firestore,
  sessionId: string,
  presenterUid: string,
  ttlSeconds = JOIN_CODE_TTL_SECONDS,
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  const sid = sessionId.trim()
  if (!sid) return { ok: false, error: "sessionId is required" }
  for (let attempt = 0; attempt < 24; attempt++) {
    const code = generateJoinCode()
    const ref = joinCodeDocRef(db, code)
    try {
      await runTransaction(db, async (tx) => {
        const snap = await tx.get(ref)
        if (snap.exists()) throw new Error("taken")
        tx.set(ref, {
          sessionId: sid,
          presenterUid,
          createdAt: serverTimestamp(),
          expiresAt: Timestamp.fromDate(
            new Date(Date.now() + ttlSeconds * 1000),
          ),
        })
      })
      return { ok: true, code }
    } catch {
      continue
    }
  }
  return { ok: false, error: "Could not allocate a code" }
}

export async function resolveJoinCode(
  db: Firestore,
  code: string,
): Promise<{ ok: true; sessionId: string } | { ok: false; error: string }> {
  const normalized = normalizeJoinCode(code)
  if (!normalized) return { ok: false, error: "Invalid code" }
  const snap = await getDoc(joinCodeDocRef(db, normalized))
  if (!snap.exists()) return { ok: false, error: "Not found" }
  const data = snap.data() as { sessionId?: unknown; expiresAt?: Timestamp }
  if (typeof data.sessionId !== "string" || !data.sessionId) {
    return { ok: false, error: "Not found" }
  }
  if (data.expiresAt instanceof Timestamp && data.expiresAt.toMillis() < Date.now()) {
    return { ok: false, error: "Not found" }
  }
  return { ok: true, sessionId: data.sessionId }
}

export async function deleteJoinCode(
  db: Firestore,
  code: string,
): Promise<void> {
  const normalized = normalizeJoinCode(code)
  if (!normalized) return
  await deleteDoc(joinCodeDocRef(db, normalized))
}

export async function changeJoinCode(
  db: Firestore,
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
  const newRef = joinCodeDocRef(db, newN)
  const oldRef = joinCodeDocRef(db, oldN)
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(newRef)
      if (snap.exists()) throw new Error("taken")
      tx.set(newRef, {
        sessionId: sessionId.trim(),
        presenterUid,
        createdAt: serverTimestamp(),
        expiresAt: Timestamp.fromDate(
          new Date(Date.now() + JOIN_CODE_TTL_SECONDS * 1000),
        ),
      })
      tx.delete(oldRef)
    })
    return { ok: true, code: newN }
  } catch (e) {
    if (e instanceof Error && e.message === "taken") {
      return { ok: false, error: "Code is already in use" }
    }
    return { ok: false, error: e instanceof Error ? e.message : "Could not change code" }
  }
}
