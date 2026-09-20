"use client"

import { useMemo } from "react"

import { getJazzServerUrl, isJazzConfigured } from "@/features/live/jazz-config"
import { useJazzDb } from "@/features/live/jazz-provider"
import {
  useLiveCollection,
  useLiveDoc,
  useLiveSubscription,
} from "@/features/live/hooks"
import {
  classById,
  classesByOwner,
  memberByClassUid,
  membersByClass,
  membershipsByUid,
  takeawayById,
  takeawaysByClass,
} from "@/features/live/refs"
import {
  isAwaitingJazzIdentity,
  isMissingJazzUid,
} from "@/features/live/use-decks"
import {
  mapClassDoc,
  mapClassMemberDoc,
  mapTakeawayDoc,
} from "@/features/takeaway/takeaway-mutations"
import type {
  ClassDoc,
  ClassMemberDoc,
  TakeawayDoc,
} from "@/features/takeaway/types"

const MISSING_UID_ERROR = new Error("Jazz identity is not available.")

export function useClasses(uid: string | null | undefined) {
  const db = useJazzDb()
  const configured = isJazzConfigured()
  const missingUid = isMissingJazzUid(configured, uid)
  const awaiting = isAwaitingJazzIdentity(configured, uid, db)
  const q = useMemo(() => {
    if (!db || !uid) return null
    return classesByOwner(uid)
  }, [db, uid])
  const state = useLiveCollection(q, (row) => mapClassDoc(row.id, row))
  if (missingUid) {
    return {
      loading: false as const,
      data: [] as ClassDoc[],
      error: MISSING_UID_ERROR,
      retry: state.retry,
    }
  }
  if (awaiting) {
    return {
      loading: true as const,
      data: [] as ClassDoc[],
      error: null,
      retry: state.retry,
    }
  }
  return state
}

export function useClass(
  uid: string | null | undefined,
  classId: string | null | undefined
) {
  const db = useJazzDb()
  const configured = isJazzConfigured()
  const missingUid = isMissingJazzUid(configured, uid)
  const awaiting = isAwaitingJazzIdentity(configured, uid, db)
  const q = useMemo(() => {
    if (!db || !classId) return null
    return classById(classId)
  }, [db, classId])
  const state = useLiveDoc(q, (row) => mapClassDoc(row.id, row))
  if (missingUid) {
    return {
      loading: false as const,
      data: null,
      error: MISSING_UID_ERROR,
      retry: state.retry,
    }
  }
  if (awaiting) {
    return {
      loading: true as const,
      data: null,
      error: null,
      retry: state.retry,
    }
  }
  return state
}

/**
 * Presenter-side roster. Member rows live on other devices, and the read
 * policy depends on the class row (`classes.exists`), so the initial read
 * comes from the server rather than an empty local replica. `useLiveSubscription`
 * owns the subscription so a stalled open can be retried instead of staying
 * pending in the shared query cache. Local-only mode (no sync server) keeps
 * the default local tier, which settles from the local replica.
 */
const MEMBERS_QUERY_OPTIONS = getJazzServerUrl()
  ? ({ tier: "edge" } as const)
  : undefined

export function useClassMembers(
  uid: string | null | undefined,
  classId: string | null | undefined
) {
  const q = useMemo(
    () => (classId ? membersByClass(classId) : null),
    [classId]
  )
  const state = useLiveSubscription(uid, q, MEMBERS_QUERY_OPTIONS)
  return useMemo(
    () => ({
      ...state,
      data: state.data.map((row) => mapClassMemberDoc(row.id, row)),
    }),
    [state]
  )
}

export function useTakeaways(
  uid: string | null | undefined,
  classId: string | null | undefined
) {
  const q = useMemo(
    () => (classId ? takeawaysByClass(classId) : null),
    [classId]
  )
  const state = useLiveSubscription(uid, q)
  return useMemo(
    () => ({
      ...state,
      data: state.data.map((row) => mapTakeawayDoc(row.id, row)),
    }),
    [state]
  )
}

export function useTakeaway(takeawayId: string | null | undefined) {
  const db = useJazzDb()
  const q = useMemo(() => {
    if (!db || !takeawayId) return null
    return takeawayById(takeawayId)
  }, [db, takeawayId])
  return useLiveDoc(q, (row) => mapTakeawayDoc(row.id, row))
}

export function useMemberships(uid: string | null | undefined) {
  const db = useJazzDb()
  const configured = isJazzConfigured()
  const missingUid = isMissingJazzUid(configured, uid)
  const awaiting = isAwaitingJazzIdentity(configured, uid, db)
  const q = useMemo(() => {
    if (!db || !uid) return null
    return membershipsByUid(uid)
  }, [db, uid])
  const state = useLiveCollection(q, (row) => mapClassMemberDoc(row.id, row))
  if (missingUid) {
    return {
      loading: false as const,
      data: [] as ClassMemberDoc[],
      error: MISSING_UID_ERROR,
      retry: state.retry,
    }
  }
  if (awaiting) {
    return {
      loading: true as const,
      data: [] as ClassMemberDoc[],
      error: null,
      retry: state.retry,
    }
  }
  return state
}

export function useClassMembership(
  classId: string | null | undefined,
  uid: string | null | undefined
) {
  const db = useJazzDb()
  const q = useMemo(() => {
    if (!db || !classId || !uid) return null
    return memberByClassUid(classId, uid)
  }, [db, classId, uid])
  return useLiveDoc(q, (row) => mapClassMemberDoc(row.id, row))
}

export type { ClassDoc, ClassMemberDoc, TakeawayDoc }
