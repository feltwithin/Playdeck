"use client"

import { useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { EMPTY_ARRAY, useMappedQuery } from "@/features/live/query-state"

const identity = <T>(value: T) => value

export function useReviewSets(classId: string) {
  const rows = useQuery(api.reviews.listSets, {
    classId: classId as Id<"classes">,
  })
  return useMappedQuery(
    rows,
    identity<NonNullable<typeof rows>>,
    EMPTY_ARRAY as NonNullable<typeof rows>
  )
}

export function useReviewSetSummary(reviewSetId: string | null) {
  const doc = useQuery(
    api.reviews.getSetSummary,
    reviewSetId ? { reviewSetId: reviewSetId as Id<"reviewSets"> } : "skip"
  )
  return useMappedQuery(
    doc,
    identity<Exclude<typeof doc, undefined>>,
    null,
    !!reviewSetId
  )
}

export function useMergePreview(
  targetId: string | null,
  sourceId: string | null
) {
  const doc = useQuery(
    api.reviews.previewMerge,
    targetId && sourceId
      ? {
          targetId: targetId as Id<"reviewSets">,
          sourceId: sourceId as Id<"reviewSets">,
        }
      : "skip"
  )
  return useMappedQuery(
    doc,
    identity<Exclude<typeof doc, undefined>>,
    null,
    !!targetId && !!sourceId
  )
}

export function useMyReviews(classId: string) {
  const rows = useQuery(api.reviews.listMine, {
    classId: classId as Id<"classes">,
  })
  return useMappedQuery(
    rows,
    identity<NonNullable<typeof rows>>,
    EMPTY_ARRAY as NonNullable<typeof rows>
  )
}

export function useReview(reviewId: string) {
  const doc = useQuery(api.reviews.getReview, {
    reviewId: reviewId as Id<"reviews">,
  })
  return useMappedQuery(doc, identity<Exclude<typeof doc, undefined>>, null)
}

export function useMyStudentProfile() {
  const doc = useQuery(api.studentProfiles.getMine, {})
  return useMappedQuery(doc, identity<Exclude<typeof doc, undefined>>, null)
}
