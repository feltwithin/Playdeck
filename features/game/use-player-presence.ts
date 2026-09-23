"use client"

import { useEffect, useRef, useState } from "react"

import { getConvexDb } from "@/features/live/convex-provider"
import { joinLiveSession } from "@/features/live/live-session-mutations"
import type { PlayerDoc } from "@/features/live/types"
import { liveFollowerPresenceAction } from "@/features/slides/live-follower-presence"

/**
 * Keep this viewer joined to the session (idempotent re-join after refresh)
 * and report a kick. Same state machine as the slides follower: a kick is
 * only a present → absent transition, never initial snapshot lag.
 */
export function usePlayerPresence(args: {
  sessionId: string
  uid: string
  displayName: string
  players: readonly PlayerDoc[]
  loading: boolean
}): { isKicked: boolean } {
  const { sessionId, uid, displayName, players, loading } = args
  const [kickedKey, setKickedKey] = useState<string | null>(null)
  const seenPresentRef = useRef(false)
  const joinInFlightRef = useRef(false)
  const kickedRef = useRef(false)
  const identityKey = `${sessionId}:${uid}`
  const lastIdentityRef = useRef(identityKey)

  useEffect(() => {
    if (lastIdentityRef.current !== identityKey) {
      lastIdentityRef.current = identityKey
      seenPresentRef.current = false
      joinInFlightRef.current = false
      kickedRef.current = false
    }
    const action = liveFollowerPresenceAction({
      loading,
      uid,
      isCurrentlyIn: players.some((p) => p.uid === uid),
      seenPresent: seenPresentRef.current,
      joinInFlight: joinInFlightRef.current,
      kicked: kickedRef.current,
      displayName,
    })
    if (action === "noop") return
    if (action === "mark-present") {
      seenPresentRef.current = true
      joinInFlightRef.current = false
      if (kickedRef.current) {
        kickedRef.current = false
        queueMicrotask(() => setKickedKey(null))
      }
      return
    }
    if (action === "mark-kicked") {
      seenPresentRef.current = false
      kickedRef.current = true
      queueMicrotask(() => setKickedKey(identityKey))
      return
    }
    const db = getConvexDb()
    if (!db) return
    joinInFlightRef.current = true
    void joinLiveSession(db, sessionId, uid, displayName).finally(() => {
      joinInFlightRef.current = false
    })
  }, [loading, players, sessionId, uid, displayName, identityKey])

  return { isKicked: kickedKey === identityKey }
}
