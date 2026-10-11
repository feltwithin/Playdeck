/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { describe, expect, test, vi } from "vitest"

import { api, internal } from "./_generated/api"
import type { Id } from "./_generated/dataModel"
import schema from "./schema"
import { studentIdFromEmail } from "./studentProfiles"

const modules = import.meta.glob("./**/*.ts")

async function setup() {
  const t = convexTest(schema, modules)
  const asTeacher = t.withIdentity({ subject: "teacher" })
  const asStudent = t.withIdentity({
    subject: "student",
    email: "10425072@student.vgu.edu.vn",
  })
  const asOther = t.withIdentity({
    subject: "other",
    email: "someone@gmail.com",
  })
  const { classId } = await asTeacher.mutation(api.takeaway.createClass, {
    name: "Calculus",
  })
  await asStudent.mutation(api.takeaway.join, { classId, name: "Minh" })
  await asOther.mutation(api.takeaway.join, { classId, name: "Other" })
  return { t, asTeacher, asStudent, asOther, classId }
}

type Page = { full: Id<"_storage">; thumb: Id<"_storage"> }

function storePage(t: ReturnType<typeof convexTest>): Promise<Page> {
  return t.run(async (ctx) => ({
    full: await ctx.storage.store(new Blob(["jpg"])),
    thumb: await ctx.storage.store(new Blob(["thumb"])),
  }))
}

function result(studentId: string, pages: Page[] = []) {
  return {
    studentId,
    sourceSubmissionId: 17,
    examCode: "2",
    score: 5.5,
    maxScore: 10,
    approvedAt: "2026-09-27T11:33:37+00:00",
    generalNote: "Well done",
    questions: [
      {
        label: "1a",
        awarded: 2.5,
        max: 3,
        earnedBecause: "Correct derivative.",
        notes: ["Check the bound $a_n < 2$."],
      },
    ],
    pages,
  }
}

describe("student profiles", () => {
  test("studentIdFromEmail only trusts the school domain", () => {
    expect(studentIdFromEmail("10425072@student.vgu.edu.vn")).toBe("10425072")
    expect(studentIdFromEmail("10425072@Student.VGU.edu.vn")).toBe("10425072")
    expect(studentIdFromEmail("10425072@gmail.com")).toBeNull()
    expect(studentIdFromEmail("minh.nguyen@student.vgu.edu.vn")).toBeNull()
    expect(studentIdFromEmail(null)).toBeNull()
  })

  test("derives the ID from the school email, idempotently", async () => {
    const { asStudent } = await setup()
    await expect(
      asStudent.mutation(api.studentProfiles.ensureFromEmail, {})
    ).resolves.toBe("10425072")
    await asStudent.mutation(api.studentProfiles.ensureFromEmail, {})
    const mine = await asStudent.query(api.studentProfiles.getMine, {})
    expect(mine.profile).toMatchObject({
      studentId: "10425072",
      source: "email",
    })
  })

  test("manual claim works once and can't take a held ID", async () => {
    const { t, asOther } = await setup()
    await expect(
      asOther.mutation(api.studentProfiles.ensureFromEmail, {})
    ).resolves.toBeNull()
    await expect(
      asOther.mutation(api.studentProfiles.claimManual, { studentId: "abc" })
    ).rejects.toThrow("digits only")
    await asOther.mutation(api.studentProfiles.claimManual, {
      studentId: " 10499999 ",
    })
    await expect(
      asOther.mutation(api.studentProfiles.claimManual, {
        studentId: "10400000",
      })
    ).rejects.toThrow("already set")

    const asThird = t.withIdentity({ subject: "third" })
    await expect(
      asThird.mutation(api.studentProfiles.claimManual, {
        studentId: "10499999",
      })
    ).rejects.toThrow("already linked")
  })

  test("a school email takes an ID back from a manual claim", async () => {
    const { asStudent, asOther } = await setup()
    await asOther.mutation(api.studentProfiles.claimManual, {
      studentId: "10425072",
    })
    await asStudent.mutation(api.studentProfiles.ensureFromEmail, {})
    const other = await asOther.query(api.studentProfiles.getMine, {})
    expect(other.profile).toBeNull()
  })
})

describe("reviews", () => {
  test("only the class owner can import", async () => {
    const { asOther, classId } = await setup()
    await expect(
      asOther.mutation(api.reviews.generateUploadUrl, { classId })
    ).rejects.toThrow("Class not found")
    await expect(
      asOther.mutation(api.reviews.importSet, {
        classId,
        sourceAssignmentId: 1,
        title: "Quiz 1",
        results: [result("10425072")],
      })
    ).rejects.toThrow("Class not found")
  })

  test("students see only their own review", async () => {
    const { t, asTeacher, asStudent, asOther, classId } = await setup()
    const image = await storePage(t)
    const { reviewSetId } = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425072", [image]), result("10400001")],
    })
    await asTeacher.mutation(api.reviews.setPublished, {
      reviewSetId,
      published: true,
    })

    // No student ID linked yet: nothing visible
    await expect(
      asStudent.query(api.reviews.listMine, { classId })
    ).resolves.toEqual([])

    await asStudent.mutation(api.studentProfiles.ensureFromEmail, {})
    const mine = await asStudent.query(api.reviews.listMine, { classId })
    expect(mine).toHaveLength(1)
    expect(mine[0]).toMatchObject({ title: "Quiz 1", score: 5.5, maxScore: 10 })

    const review = await asStudent.query(api.reviews.getReview, {
      reviewId: mine[0]!.reviewId,
    })
    expect(review?.questions[0]?.earnedBecause).toBe("Correct derivative.")
    expect(review?.pages).toHaveLength(1)

    // Another member, a teacher preview, and a stranger
    await asOther.mutation(api.studentProfiles.claimManual, {
      studentId: "10499999",
    })
    await expect(
      asOther.query(api.reviews.getReview, { reviewId: mine[0]!.reviewId })
    ).resolves.toBeNull()
    await expect(
      asTeacher.query(api.reviews.getReview, { reviewId: mine[0]!.reviewId })
    ).resolves.not.toBeNull()
  })

  test("a student with the ID who isn't in the class sees nothing", async () => {
    const { t, asTeacher, classId } = await setup()
    await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10411111")],
    })
    const outsider = t.withIdentity({
      subject: "outsider",
      email: "10411111@student.vgu.edu.vn",
    })
    await outsider.mutation(api.studentProfiles.ensureFromEmail, {})
    await expect(
      outsider.query(api.reviews.listMine, { classId })
    ).resolves.toEqual([])
  })

  test("summary shows which results reach a class member", async () => {
    const { asTeacher, asStudent, classId } = await setup()
    await asStudent.mutation(api.studentProfiles.ensureFromEmail, {})
    const { reviewSetId } = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425072"), result("10400001")],
    })
    const summary = await asTeacher.query(api.reviews.getSetSummary, {
      reviewSetId,
    })
    expect(summary?.rows.map((r) => [r.studentId, r.memberName])).toEqual([
      ["10400001", null],
      ["10425072", "Minh"],
    ])
  })

  test("re-import replaces results and drops unused photos", async () => {
    const { t, asTeacher, classId } = await setup()
    const [kept, dropped] = [await storePage(t), await storePage(t)]
    const first = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425072", [kept, dropped])],
    })
    const second = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1 (regraded)",
      results: [result("10425072", [kept])],
    })
    expect(second).toEqual({ reviewSetId: first.reviewSetId, replaced: true })
    await t.run(async (ctx) => {
      expect(await ctx.storage.getUrl(kept.full)).not.toBeNull()
      expect(await ctx.storage.getUrl(kept.thumb)).not.toBeNull()
      expect(await ctx.storage.getUrl(dropped.full)).toBeNull()
      expect(await ctx.storage.getUrl(dropped.thumb)).toBeNull()
      expect(await ctx.db.query("reviews").collect()).toHaveLength(1)
    })
    const sets = await asTeacher.query(api.reviews.listSets, { classId })
    expect(sets.map((s) => s.title)).toEqual(["Quiz 1 (regraded)"])
  })

  test("new imports stay hidden from students until published", async () => {
    const { asTeacher, asStudent, classId } = await setup()
    await asStudent.mutation(api.studentProfiles.ensureFromEmail, {})
    const { reviewSetId } = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425072")],
    })
    await expect(
      asStudent.query(api.reviews.listMine, { classId })
    ).resolves.toEqual([])
    const summary = await asTeacher.query(api.reviews.getSetSummary, {
      reviewSetId,
    })
    const reviewId = summary!.rows[0]!.reviewId
    await expect(
      asStudent.query(api.reviews.getReview, { reviewId })
    ).resolves.toBeNull()

    await asTeacher.mutation(api.reviews.setPublished, {
      reviewSetId,
      published: true,
    })
    await expect(
      asStudent.query(api.reviews.listMine, { classId })
    ).resolves.toHaveLength(1)
    await asTeacher.mutation(api.reviews.setPublished, {
      reviewSetId,
      published: false,
    })
    await expect(
      asStudent.query(api.reviews.listMine, { classId })
    ).resolves.toEqual([])
  })

  test("renames a set", async () => {
    const { asTeacher, asOther, classId } = await setup()
    const { reviewSetId } = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425072")],
    })
    await expect(
      asOther.mutation(api.reviews.renameSet, { reviewSetId, title: "x" })
    ).rejects.toThrow("Class not found")
    await expect(
      asTeacher.mutation(api.reviews.renameSet, { reviewSetId, title: "  " })
    ).rejects.toThrow("Title is required")
    await asTeacher.mutation(api.reviews.renameSet, {
      reviewSetId,
      title: " Quiz 1 (all sections) ",
    })
    const sets = await asTeacher.query(api.reviews.listSets, { classId })
    expect(sets[0]?.title).toBe("Quiz 1 (all sections)")
  })

  describe("merging", () => {
    async function twoSets() {
      const ctx = await setup()
      const image = await storePage(ctx.t)
      const a = await ctx.asTeacher.mutation(api.reviews.importSet, {
        classId: ctx.classId,
        sourceAssignmentId: 1,
        title: "Quiz 1 (A)",
        results: [result("10400001"), result("10400002")],
      })
      const b = await ctx.asTeacher.mutation(api.reviews.importSet, {
        classId: ctx.classId,
        sourceAssignmentId: 2,
        title: "Quiz 1 (B)",
        results: [
          { ...result("10400002", [image]), score: 9 },
          result("10400003"),
        ],
      })
      return { ...ctx, image, a: a.reviewSetId, b: b.reviewSetId }
    }

    async function scores(
      ctx: Awaited<ReturnType<typeof twoSets>>,
      reviewSetId: Id<"reviewSets">
    ) {
      const summary = await ctx.asTeacher.query(api.reviews.getSetSummary, {
        reviewSetId,
      })
      return summary?.rows.map((r) => [r.studentId, r.score])
    }

    test("previews conflicts, then moves results and removes the source", async () => {
      const ctx = await twoSets()
      await expect(
        ctx.asTeacher.query(api.reviews.previewMerge, {
          targetId: ctx.a,
          sourceId: ctx.b,
        })
      ).resolves.toEqual({ conflicts: 1, total: 3 })

      await expect(
        ctx.asTeacher.mutation(api.reviews.mergeSets, {
          targetId: ctx.a,
          sourceId: ctx.b,
          onConflict: "keep_target",
        })
      ).resolves.toEqual({ moved: 1, conflicts: 1 })
      expect(await scores(ctx, ctx.a)).toEqual([
        ["10400001", 5.5],
        ["10400002", 5.5],
        ["10400003", 5.5],
      ])
      const sets = await ctx.asTeacher.query(api.reviews.listSets, {
        classId: ctx.classId,
      })
      expect(sets.map((s) => s._id)).toEqual([ctx.a])
      // The dropped duplicate's photos are cleaned up
      await ctx.t.run(async (c) => {
        expect(await c.storage.getUrl(ctx.image.full)).toBeNull()
      })
    })

    test("keep_source replaces the target's result for shared students", async () => {
      const ctx = await twoSets()
      await ctx.asTeacher.mutation(api.reviews.mergeSets, {
        targetId: ctx.a,
        sourceId: ctx.b,
        onConflict: "keep_source",
      })
      expect(await scores(ctx, ctx.a)).toContainEqual(["10400002", 9])
      await ctx.t.run(async (c) => {
        expect(await c.storage.getUrl(ctx.image.full)).not.toBeNull()
      })
    })

    test("re-importing a merged assignment updates only its students", async () => {
      const ctx = await twoSets()
      await ctx.asTeacher.mutation(api.reviews.mergeSets, {
        targetId: ctx.a,
        sourceId: ctx.b,
        onConflict: "keep_target",
      })
      const again = await ctx.asTeacher.mutation(api.reviews.importSet, {
        classId: ctx.classId,
        sourceAssignmentId: 2,
        title: "Quiz 1 (B)",
        results: [{ ...result("10400003"), score: 7 }],
      })
      expect(again).toEqual({ reviewSetId: ctx.a, replaced: true })
      expect(await scores(ctx, ctx.a)).toEqual([
        ["10400001", 5.5],
        ["10400002", 5.5],
        ["10400003", 7],
      ])
      const sets = await ctx.asTeacher.query(api.reviews.listSets, {
        classId: ctx.classId,
      })
      expect(sets[0]?.title).toBe("Quiz 1 (A)")
    })

    test("only the owner can merge, and a set can't merge into itself", async () => {
      const ctx = await twoSets()
      await expect(
        ctx.asOther.mutation(api.reviews.mergeSets, {
          targetId: ctx.a,
          sourceId: ctx.b,
          onConflict: "keep_target",
        })
      ).rejects.toThrow("Class not found")
      await expect(
        ctx.asTeacher.mutation(api.reviews.mergeSets, {
          targetId: ctx.a,
          sourceId: ctx.a,
          onConflict: "keep_target",
        })
      ).rejects.toThrow("two different sets")
    })
  })

  test("relinking fixes a student ID, refusing duplicates", async () => {
    const { asTeacher, asStudent, asOther, classId } = await setup()
    await asStudent.mutation(api.studentProfiles.ensureFromEmail, {})
    const { reviewSetId } = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425702"), result("10400001")],
    })
    const rows = (await asTeacher.query(api.reviews.getSetSummary, {
      reviewSetId,
    }))!.rows
    const typo = rows.find((r) => r.studentId === "10425702")!
    await expect(
      asOther.mutation(api.reviews.relinkReview, {
        reviewId: typo.reviewId,
        studentId: "10425072",
      })
    ).rejects.toThrow("Class not found")
    await expect(
      asTeacher.mutation(api.reviews.relinkReview, {
        reviewId: typo.reviewId,
        studentId: "abc",
      })
    ).rejects.toThrow("digits only")
    await expect(
      asTeacher.mutation(api.reviews.relinkReview, {
        reviewId: typo.reviewId,
        studentId: "10400001",
      })
    ).rejects.toThrow("already has a result")

    await expect(
      asStudent.mutation(api.reviews.relinkReview, {
        reviewId: typo.reviewId,
        studentId: "10425072",
      })
    ).rejects.toThrow("Class not found")

    await asTeacher.mutation(api.reviews.relinkReview, {
      reviewId: typo.reviewId,
      studentId: " 10425072 ",
    })
    const after = await asTeacher.query(api.reviews.getSetSummary, {
      reviewSetId,
    })
    expect(after?.rows.find((r) => r.reviewId === typo.reviewId)).toMatchObject(
      { studentId: "10425072", memberName: "Minh" }
    )
  })

  test("reassigning a linked result moves it to the other student", async () => {
    const { asTeacher, asStudent, asOther, classId } = await setup()
    await asStudent.mutation(api.studentProfiles.ensureFromEmail, {})
    await asOther.mutation(api.studentProfiles.claimManual, {
      studentId: "10400001",
    })
    const { reviewSetId } = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425072")],
    })
    await asTeacher.mutation(api.reviews.setPublished, {
      reviewSetId,
      published: true,
    })
    const [mine] = await asStudent.query(api.reviews.listMine, { classId })
    const reviewId = mine!.reviewId

    expect(
      (await asStudent.query(api.reviews.getReview, { reviewId }))?.canEdit
    ).toBe(false)
    expect(
      (await asTeacher.query(api.reviews.getReview, { reviewId }))?.canEdit
    ).toBe(true)

    await asTeacher.mutation(api.reviews.relinkReview, {
      reviewId,
      studentId: "10400001",
    })
    await expect(
      asStudent.query(api.reviews.listMine, { classId })
    ).resolves.toEqual([])
    await expect(
      asStudent.query(api.reviews.getReview, { reviewId })
    ).resolves.toBeNull()
    await expect(
      asOther.query(api.reviews.listMine, { classId })
    ).resolves.toHaveLength(1)
  })

  test("rejects duplicate student IDs in one import", async () => {
    const { asTeacher, classId } = await setup()
    await expect(
      asTeacher.mutation(api.reviews.importSet, {
        classId,
        sourceAssignmentId: 1,
        title: "Quiz 1",
        results: [result("10425072"), result("10425072")],
      })
    ).rejects.toThrow("appears twice")
  })

  test("deleting the set or the class removes reviews and photos", async () => {
    const { t, asTeacher, classId } = await setup()
    const image = await storePage(t)
    const { reviewSetId } = await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425072", [image])],
    })
    await asTeacher.mutation(api.reviews.deleteSet, { reviewSetId })
    await t.run(async (ctx) => {
      expect(await ctx.storage.getUrl(image.full)).toBeNull()
      expect(await ctx.storage.getUrl(image.thumb)).toBeNull()
      expect(await ctx.db.query("reviews").collect()).toHaveLength(0)
    })

    await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 2,
      title: "Quiz 2",
      results: [result("10425072")],
    })
    await asTeacher.mutation(api.takeaway.deleteClass, { classId })
    await t.run(async (ctx) => {
      expect(await ctx.db.query("reviewSets").collect()).toHaveLength(0)
      expect(await ctx.db.query("reviews").collect()).toHaveLength(0)
    })
  })

  test("checkImport reports refusals before anything is uploaded", async () => {
    const { asTeacher, asOther, classId } = await setup()
    const base = { classId, sourceAssignmentId: 1, title: "Quiz 1" }
    expect(
      await asTeacher.query(api.reviews.checkImport, {
        ...base,
        studentIds: ["1", "2"],
      })
    ).toEqual({ error: null })
    expect(
      await asTeacher.query(api.reviews.checkImport, {
        ...base,
        studentIds: ["1", " 1 "],
      })
    ).toEqual({ error: "Student 1 appears twice in this export." })
    expect(
      await asTeacher.query(api.reviews.checkImport, {
        ...base,
        studentIds: [" "],
      })
    ).toEqual({ error: "Every result needs a student ID." })
    await expect(
      asOther.query(api.reviews.checkImport, { ...base, studentIds: ["1"] })
    ).rejects.toThrow("Class not found")
  })

  test("discardUploads deletes fresh unused files but never ones in use", async () => {
    const { t, asTeacher, asOther, classId } = await setup()
    const used = await storePage(t)
    const unused = await storePage(t)
    await asTeacher.mutation(api.reviews.importSet, {
      classId,
      sourceAssignmentId: 1,
      title: "Quiz 1",
      results: [result("10425072", [used])],
    })
    const storageIds = [used.full, used.thumb, unused.full, unused.thumb]
    await expect(
      asOther.mutation(api.reviews.discardUploads, { classId, storageIds })
    ).rejects.toThrow("Class not found")
    await asTeacher.mutation(api.reviews.discardUploads, {
      classId,
      storageIds,
    })
    await t.run(async (ctx) => {
      expect(await ctx.storage.getUrl(used.full)).not.toBeNull()
      expect(await ctx.storage.getUrl(unused.full)).toBeNull()
      expect(await ctx.storage.getUrl(unused.thumb)).toBeNull()
    })
  })

  test("sweepOrphanUploads removes old unreferenced files only", async () => {
    vi.useFakeTimers()
    try {
      const { t, asTeacher, classId } = await setup()
      const used = await storePage(t)
      const orphan = await storePage(t)
      await asTeacher.mutation(api.reviews.importSet, {
        classId,
        sourceAssignmentId: 1,
        title: "Quiz 1",
        results: [result("10425072", [used])],
      })
      await t.mutation(internal.reviews.sweepOrphanUploads, {})
      await t.run(async (ctx) => {
        // Too recent: could still belong to an import in progress.
        expect(await ctx.storage.getUrl(orphan.full)).not.toBeNull()
      })
      vi.advanceTimersByTime(2 * 60 * 60 * 1000)
      await t.mutation(internal.reviews.sweepOrphanUploads, {})
      await t.run(async (ctx) => {
        expect(await ctx.storage.getUrl(orphan.full)).toBeNull()
        expect(await ctx.storage.getUrl(orphan.thumb)).toBeNull()
        expect(await ctx.storage.getUrl(used.full)).not.toBeNull()
      })
    } finally {
      vi.useRealTimers()
    }
  })

  test("sweepOrphanUploads only looks at the last few hours", async () => {
    vi.useFakeTimers()
    try {
      const { t } = await setup()
      const ancient = await storePage(t)
      // Older than the sweep window: an earlier run already had its chance.
      vi.advanceTimersByTime(24 * 60 * 60 * 1000)
      const recent = await storePage(t)
      vi.advanceTimersByTime(2 * 60 * 60 * 1000)
      await t.mutation(internal.reviews.sweepOrphanUploads, {})
      await t.run(async (ctx) => {
        expect(await ctx.storage.getUrl(recent.full)).toBeNull()
        expect(await ctx.storage.getUrl(ancient.full)).not.toBeNull()
      })
    } finally {
      vi.useRealTimers()
    }
  })
})
