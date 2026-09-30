import { strToU8, zipSync } from "fflate"
import { describe, expect, test } from "vitest"

import { parseGradrrBundle } from "@/features/reviews/parse-gradrr-bundle"

const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xd9])

function manifest(overrides: Record<string, unknown> = {}) {
  return {
    format: "gradrr-reviews",
    version: 1,
    assignment: {
      id: 3,
      title: "Quiz 1",
      exportedAt: "2026-09-28T00:00:00+00:00",
    },
    results: [
      {
        submissionId: 17,
        studentId: "10425072",
        examCode: null,
        score: 5.5,
        maxScore: 10,
        approvedAt: "2026-09-27T11:33:37+00:00",
        generalNote: "",
        questions: [
          { label: "1a", awarded: 2.5, max: 3, earnedBecause: "…", notes: [] },
        ],
        pages: [{ full: "images/17/1.jpg", thumb: "images/17/1.thumb.jpg" }],
      },
    ],
    ...overrides,
  }
}

function zip(files: Record<string, Uint8Array>) {
  return zipSync(files)
}

describe("parseGradrrBundle", () => {
  test("reads the manifest and its page photos", () => {
    const r = parseGradrrBundle(
      zip({
        "manifest.json": strToU8(JSON.stringify(manifest())),
        "images/17/1.jpg": JPEG,
        "images/17/1.thumb.jpg": JPEG,
      })
    )
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.bundle.manifest.results[0]?.studentId).toBe("10425072")
    expect(r.bundle.images.get("images/17/1.jpg")).toEqual(JPEG)
    expect(r.bundle.images.get("images/17/1.thumb.jpg")).toEqual(JPEG)
  })

  test("rejects non-zips, missing manifests, other formats and missing photos", () => {
    expect(parseGradrrBundle(strToU8("hello"))).toMatchObject({ ok: false })
    expect(parseGradrrBundle(zip({ "a.txt": strToU8("x") }))).toMatchObject({
      ok: false,
      error: expect.stringContaining("manifest.json"),
    })
    expect(
      parseGradrrBundle(
        zip({
          "manifest.json": strToU8(JSON.stringify(manifest({ version: 2 }))),
        })
      )
    ).toMatchObject({ ok: false })
    expect(
      parseGradrrBundle(
        zip({ "manifest.json": strToU8(JSON.stringify(manifest())) })
      )
    ).toMatchObject({
      ok: false,
      error: expect.stringContaining("images/17/1.jpg"),
    })
  })

  test("rejects a duplicated student ID", () => {
    const base = manifest()
    const dup = manifest({ results: [base.results[0], base.results[0]] })
    expect(
      parseGradrrBundle(
        zip({
          "manifest.json": strToU8(JSON.stringify(dup)),
          "images/17/1.jpg": JPEG,
          "images/17/1.thumb.jpg": JPEG,
        })
      )
    ).toEqual({
      ok: false,
      error: "Student 10425072 appears twice in this export.",
    })
  })
})
