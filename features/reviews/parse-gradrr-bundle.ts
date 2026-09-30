import { unzipSync } from "fflate"
import { z } from "zod"

/** Matches `gradrr/src/gradrr/bundle.py` (format "gradrr-reviews", version 1). */
const questionSchema = z.object({
  label: z.string(),
  awarded: z.number(),
  max: z.number(),
  earnedBecause: z.string(),
  notes: z.array(z.string()),
})

const resultSchema = z.object({
  submissionId: z.number(),
  studentId: z.string().trim().min(1),
  examCode: z.string().nullable(),
  score: z.number(),
  maxScore: z.number().nullable(),
  approvedAt: z.string(),
  generalNote: z.string(),
  questions: z.array(questionSchema),
  pages: z.array(z.object({ full: z.string(), thumb: z.string() })),
})

const manifestSchema = z.object({
  format: z.literal("gradrr-reviews"),
  version: z.literal(1),
  assignment: z.object({
    id: z.number(),
    title: z.string().trim().min(1),
    exportedAt: z.string(),
  }),
  results: z.array(resultSchema),
})

export type GradrrManifest = z.infer<typeof manifestSchema>
export type GradrrResult = z.infer<typeof resultSchema>

export type GradrrBundle = {
  manifest: GradrrManifest
  /** Page photos keyed by their path in the zip. */
  images: Map<string, Uint8Array>
}

export function parseGradrrBundle(
  zip: Uint8Array
): { ok: true; bundle: GradrrBundle } | { ok: false; error: string } {
  let files: Record<string, Uint8Array>
  try {
    files = unzipSync(zip)
  } catch {
    return { ok: false, error: "That file isn't a zip." }
  }
  const raw = files["manifest.json"]
  if (!raw) {
    return { ok: false, error: "No manifest.json — export it from Gradrr." }
  }
  let json: unknown
  try {
    json = JSON.parse(new TextDecoder().decode(raw))
  } catch {
    return { ok: false, error: "manifest.json isn't valid JSON." }
  }
  const parsed = manifestSchema.safeParse(json)
  if (!parsed.success) {
    return {
      ok: false,
      error: "This isn't a Gradrr export this version of TakeAway understands.",
    }
  }
  const seen = new Set<string>()
  for (const { studentId } of parsed.data.results) {
    if (seen.has(studentId)) {
      return {
        ok: false,
        error: `Student ${studentId} appears twice in this export.`,
      }
    }
    seen.add(studentId)
  }
  const images = new Map<string, Uint8Array>()
  for (const result of parsed.data.results) {
    for (const path of result.pages.flatMap((p) => [p.full, p.thumb])) {
      const bytes = files[path]
      if (!bytes) {
        return { ok: false, error: `The export is missing ${path}.` }
      }
      images.set(path, bytes)
    }
  }
  return { ok: true, bundle: { manifest: parsed.data, images } }
}
