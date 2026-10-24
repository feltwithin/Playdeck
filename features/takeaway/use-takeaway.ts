"use client"

import { useCallback } from "react"
import { useQuery } from "convex/react"
import type { FunctionReturnType } from "convex/server"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { EMPTY_ARRAY, useMappedQuery } from "@/features/live/query-state"
import {
  mapClassDoc,
  mapClassMemberDoc,
  mapTakeawayDoc,
  mapTakeawayFolderDoc,
} from "@/features/takeaway/takeaway-mutations"
import type {
  ClassDoc,
  ClassMemberDoc,
  TakeawayDoc,
  TakeawayFolder,
  TakeawaySummary,
} from "@/features/takeaway/types"

export function useClasses(_uid?: string | null) {
  const rows = useQuery(api.takeaway.listOwnedClasses)
  const map = useCallback(
    (docs: NonNullable<typeof rows>): ClassDoc[] =>
      docs.map((row) => mapClassDoc(row._id, row)),
    []
  )
  return useMappedQuery<NonNullable<typeof rows>, ClassDoc[]>(
    rows,
    map,
    EMPTY_ARRAY as ClassDoc[]
  )
}

/** Every class the student has joined, newest first, loaded as one list. */
export function useJoinedClasses() {
  const rows = useQuery(api.takeaway.listJoinedClasses)
  const map = useCallback(
    (docs: NonNullable<typeof rows>) =>
      docs.map((row) => mapClassDoc(row._id, row)),
    []
  )
  return useMappedQuery(rows, map, EMPTY_ARRAY as ClassDoc[])
}

export function useClass(
  _uid: string | null | undefined,
  classId: string | null | undefined
) {
  const doc = useQuery(
    api.takeaway.getClass,
    classId ? { classId: classId as Id<"classes"> } : "skip"
  )
  const map = useCallback(
    (row: Exclude<typeof doc, undefined>) =>
      row ? mapClassDoc(row._id, row) : null,
    []
  )
  return useMappedQuery(doc, map, null as ClassDoc | null, !!classId)
}

export function useClassMembers(
  _uid: string | null | undefined,
  classId: string | null | undefined
) {
  const rows = useQuery(
    api.takeaway.listMembers,
    classId ? { classId: classId as Id<"classes"> } : "skip"
  )
  const map = useCallback(
    (docs: NonNullable<typeof rows>) =>
      docs.map((row) => mapClassMemberDoc(row._id, row)),
    []
  )
  return useMappedQuery(rows, map, EMPTY_ARRAY as ClassMemberDoc[], !!classId)
}

export function useTakeaways(
  _uid: string | null | undefined,
  classId: string | null | undefined
) {
  const rows = useQuery(
    api.takeaway.listTakeaways,
    classId ? { classId: classId as Id<"classes"> } : "skip"
  )
  const map = useCallback(
    (docs: NonNullable<typeof rows>): TakeawaySummary[] =>
      docs.map((row) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { markdown, ...summary } = mapTakeawayDoc(row._id, row)
        return summary
      }),
    []
  )
  return useMappedQuery(rows, map, EMPTY_ARRAY as TakeawaySummary[], !!classId)
}

/** A class's folders in teacher order. */
export function useTakeawayFolders(classId: string | null | undefined) {
  const rows = useQuery(
    api.takeawayFolders.listFolders,
    classId ? { classId: classId as Id<"classes"> } : "skip"
  )
  const map = useCallback(
    (docs: NonNullable<typeof rows>): TakeawayFolder[] =>
      docs.map((row) => mapTakeawayFolderDoc(row._id, row)),
    []
  )
  return useMappedQuery(rows, map, EMPTY_ARRAY as TakeawayFolder[], !!classId)
}

export function useTakeaway(takeawayId: string | null | undefined) {
  const doc = useQuery(
    api.takeaway.getTakeaway,
    takeawayId ? { takeawayId: takeawayId as Id<"takeaways"> } : "skip"
  )
  const map = useCallback(
    (row: Exclude<typeof doc, undefined>) =>
      row ? mapTakeawayDoc(row._id, row) : null,
    []
  )
  return useMappedQuery(doc, map, null as TakeawayDoc | null, !!takeawayId)
}

export type SavedTakeawaySummary = FunctionReturnType<
  typeof api.savedTakeaways.listMine
>[number]
export type SavedTakeawayDoc = NonNullable<
  FunctionReturnType<typeof api.savedTakeaways.getMine>
>

function identity<T>(value: T): T {
  return value
}

/** The student's own "Saved" TakeAways (one per deck), newest first. */
export function useSavedTakeaways() {
  const rows = useQuery(api.savedTakeaways.listMine)
  return useMappedQuery(
    rows,
    identity<SavedTakeawaySummary[]>,
    EMPTY_ARRAY as SavedTakeawaySummary[]
  )
}

export function useSavedTakeaway(savedTakeawayId: string | null | undefined) {
  const doc = useQuery(
    api.savedTakeaways.getMine,
    savedTakeawayId ? { savedTakeawayId } : "skip"
  )
  return useMappedQuery(
    doc,
    identity<SavedTakeawayDoc | null>,
    null as SavedTakeawayDoc | null,
    !!savedTakeawayId
  )
}

export function useMemberships(_uid?: string | null) {
  const rows = useQuery(api.takeaway.listMemberships)
  const map = useCallback(
    (docs: NonNullable<typeof rows>) =>
      docs.map((row) => mapClassMemberDoc(row._id, row)),
    []
  )
  return useMappedQuery(rows, map, EMPTY_ARRAY as ClassMemberDoc[])
}

export function useClassMembership(
  classId: string | null | undefined,
  _uid?: string | null
) {
  const doc = useQuery(
    api.takeaway.getMembership,
    classId ? { classId: classId as Id<"classes"> } : "skip"
  )
  const map = useCallback(
    (row: Exclude<typeof doc, undefined>) =>
      row ? mapClassMemberDoc(row._id, row) : null,
    []
  )
  return useMappedQuery(doc, map, null as ClassMemberDoc | null, !!classId)
}

export type { ClassDoc, ClassMemberDoc, TakeawayDoc, TakeawaySummary }
