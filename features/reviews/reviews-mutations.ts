import type { ConvexReactClient } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { toErrorMessage } from "@/features/live/mutation-errors"
import { parseGradrrBundle } from "@/features/reviews/parse-gradrr-bundle"

type Db = ConvexReactClient | null
type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string }

const NOT_CONNECTED = "Not connected."
const UPLOAD_CONCURRENCY = 4

export type ImportProgress = { uploaded: number; total: number }

/**
 * Import a Gradrr "Export for TakeAway" zip into a class: upload each page
 * photo to Convex storage, then write all results in one mutation.
 */
export async function importGradrrZip(
  db: Db,
  classIdValue: string,
  file: Blob,
  onProgress?: (p: ImportProgress) => void
): Promise<Result<{ title: string; count: number; replaced: boolean }>> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  const parsed = parseGradrrBundle(new Uint8Array(await file.arrayBuffer()))
  if (!parsed.ok) return parsed
  const { manifest, images } = parsed.bundle
  const classId = classIdValue as Id<"classes">

  const storageIds = new Map<string, Id<"_storage">>()
  try {
    // Refuse a bad import before any photo is uploaded.
    const { error } = await db.query(api.reviews.checkImport, {
      classId,
      sourceAssignmentId: manifest.assignment.id,
      title: manifest.assignment.title,
      studentIds: manifest.results.map((r) => r.studentId),
    })
    if (error) return { ok: false, error }

    const paths = [...images.keys()]
    let uploaded = 0
    onProgress?.({ uploaded, total: paths.length })
    const queue = [...paths]
    async function worker() {
      for (let path = queue.shift(); path; path = queue.shift()) {
        const url = await db!.mutation(api.reviews.generateUploadUrl, {
          classId,
        })
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "image/jpeg" },
          body: new Blob([images.get(path)! as BlobPart], {
            type: "image/jpeg",
          }),
        })
        if (!res.ok) throw new Error(`Upload failed for ${path}`)
        const { storageId } = (await res.json()) as {
          storageId: Id<"_storage">
        }
        storageIds.set(path, storageId)
        onProgress?.({ uploaded: ++uploaded, total: paths.length })
      }
    }
    // allSettled: let in-flight uploads finish so cleanup sees every file.
    const settled = await Promise.allSettled(
      Array.from({ length: Math.min(UPLOAD_CONCURRENCY, paths.length) }, worker)
    )
    const failed = settled.find((s) => s.status === "rejected")
    if (failed) throw (failed as PromiseRejectedResult).reason

    const result = await db.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: manifest.assignment.id,
      title: manifest.assignment.title,
      results: manifest.results.map((r) => ({
        studentId: r.studentId,
        sourceSubmissionId: r.submissionId,
        examCode: r.examCode,
        score: r.score,
        maxScore: r.maxScore,
        approvedAt: r.approvedAt,
        generalNote: r.generalNote,
        questions: r.questions,
        pages: r.pages.map((p) => ({
          full: storageIds.get(p.full)!,
          thumb: storageIds.get(p.thumb)!,
        })),
      })),
    })
    return {
      ok: true,
      title: manifest.assignment.title,
      count: manifest.results.length,
      replaced: result.replaced,
    }
  } catch (e) {
    if (storageIds.size > 0) {
      // Best effort: the hourly sweep catches anything this misses.
      await db
        .mutation(api.reviews.discardUploads, {
          classId,
          storageIds: [...storageIds.values()],
        })
        .catch(() => {})
    }
    return { ok: false, error: toErrorMessage(e) ?? "Could not import" }
  }
}

export async function deleteReviewSet(
  db: Db,
  reviewSetId: string
): Promise<Result> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.reviews.deleteSet, {
      reviewSetId: reviewSetId as Id<"reviewSets">,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not delete" }
  }
}

export async function renameReviewSet(
  db: Db,
  reviewSetId: string,
  title: string
): Promise<Result> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.reviews.renameSet, {
      reviewSetId: reviewSetId as Id<"reviewSets">,
      title,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not rename" }
  }
}

export async function setReviewSetPublished(
  db: Db,
  reviewSetId: string,
  published: boolean
): Promise<Result> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.reviews.setPublished, {
      reviewSetId: reviewSetId as Id<"reviewSets">,
      published,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not update" }
  }
}

export async function mergeReviewSets(
  db: Db,
  targetId: string,
  sourceId: string,
  onConflict: "keep_target" | "keep_source"
): Promise<Result<{ moved: number; conflicts: number }>> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const r = await db.mutation(api.reviews.mergeSets, {
      targetId: targetId as Id<"reviewSets">,
      sourceId: sourceId as Id<"reviewSets">,
      onConflict,
    })
    return { ok: true, ...r }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not merge" }
  }
}

export async function relinkReview(
  db: Db,
  reviewId: string,
  studentId: string
): Promise<Result> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.reviews.relinkReview, {
      reviewId: reviewId as Id<"reviews">,
      studentId,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not update the ID" }
  }
}

export async function ensureStudentIdFromEmail(
  db: Db
): Promise<Result<{ studentId: string | null }>> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    const studentId = await db.mutation(api.studentProfiles.ensureFromEmail, {})
    return { ok: true, studentId }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not link your ID" }
  }
}

export async function claimStudentId(
  db: Db,
  studentId: string
): Promise<Result> {
  if (!db) return { ok: false, error: NOT_CONNECTED }
  try {
    await db.mutation(api.studentProfiles.claimManual, { studentId })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Could not save your ID" }
  }
}
