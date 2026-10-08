/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { describe, expect, test } from "vitest"

import { api } from "./_generated/api"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

async function setup() {
  const t = convexTest(schema, modules)
  const asTeacher = t.withIdentity({ subject: "teacher" })
  const asStudent = t.withIdentity({ subject: "student" })
  const asOther = t.withIdentity({ subject: "other" })
  const { classId, code } = await asTeacher.mutation(api.takeaway.createClass, {
    name: "Period 1",
  })
  return { t, asTeacher, asStudent, asOther, classId, code }
}

describe("takeaway classes", () => {
  test("createClass mints a resolvable 6-digit code", async () => {
    const { asStudent, classId, code } = await setup()
    expect(code).toMatch(/^\d{6}$/)
    await expect(
      asStudent.query(api.takeaway.resolveClassCode, { code })
    ).resolves.toEqual({ classId })
    await expect(
      asStudent.query(api.takeaway.resolveClassCode, { code: "000000" })
    ).resolves.toBeNull()
  })

  test("join is idempotent and renames the existing membership", async () => {
    const { asTeacher, asStudent, classId } = await setup()
    await asStudent.mutation(api.takeaway.join, { classId, name: "Ada" })
    await asStudent.mutation(api.takeaway.join, { classId, name: "Ada L." })
    const members = await asTeacher.query(api.takeaway.listMembers, {
      classId,
    })
    expect(members).toHaveLength(1)
    expect(members[0]?.name).toBe("Ada L.")
  })

  test("owners see the full roster; members only their own row", async () => {
    const { asTeacher, asStudent, asOther, classId } = await setup()
    await asStudent.mutation(api.takeaway.join, { classId, name: "Ada" })
    const ownerView = await asTeacher.query(api.takeaway.listMembers, {
      classId,
    })
    expect(ownerView).toHaveLength(1)
    const studentView = await asStudent.query(api.takeaway.listMembers, {
      classId,
    })
    expect(studentView).toHaveLength(1)
    await expect(
      asOther.query(api.takeaway.listMembers, { classId })
    ).resolves.toHaveLength(0)
  })

  test("the teacher can change a class code", async () => {
    const { asTeacher, asStudent, classId, code } = await setup()
    const rotated = await asTeacher.mutation(api.takeaway.changeClassJoinCode, {
      classId,
    })
    expect(rotated.code).toMatch(/^\d{6}$/)
    expect(rotated.code).not.toBe(code)
    await expect(
      asStudent.query(api.takeaway.resolveClassCode, { code })
    ).resolves.toBeNull()
    await expect(
      asStudent.query(api.takeaway.resolveClassCode, { code: rotated.code })
    ).resolves.toEqual({ classId })
  })

  test("only the teacher can mint, update, or delete takeaways", async () => {
    const { asTeacher, asStudent, classId } = await setup()
    await expect(
      asStudent.mutation(api.takeaway.createTakeaway, {
        classId,
        title: "Homework",
      })
    ).rejects.toThrow("Class not found.")
    const { takeawayId } = await asTeacher.mutation(
      api.takeaway.createTakeaway,
      { classId, title: "Homework" }
    )
    await asTeacher.mutation(api.takeaway.updateTakeaway, {
      takeawayId,
      title: "Homework 1",
      markdown: "## Read",
    })
    const updated = await asTeacher.query(api.takeaway.getTakeaway, {
      takeawayId,
    })
    expect(updated?.title).toBe("Homework 1")
    expect(updated?.markdown).toBe("## Read")
    await expect(
      asStudent.mutation(api.takeaway.removeTakeaway, { takeawayId })
    ).rejects.toThrow("TakeAway not found.")
  })

  test("members can read takeaways; non-members cannot", async () => {
    const { asTeacher, asStudent, asOther, classId } = await setup()
    const { takeawayId } = await asTeacher.mutation(
      api.takeaway.createTakeaway,
      { classId, title: "Homework" }
    )
    await expect(
      asOther.query(api.takeaway.getTakeaway, { takeawayId })
    ).resolves.toBeNull()
    await expect(
      asOther.query(api.takeaway.listTakeaways, { classId })
    ).resolves.toHaveLength(0)
    await asStudent.mutation(api.takeaway.join, { classId, name: "Ada" })
    const visible = await asStudent.query(api.takeaway.listTakeaways, {
      classId,
    })
    expect(visible).toHaveLength(1)
    expect(visible[0]).not.toHaveProperty("markdown")
  })

  test("deleting a class cascades members and takeaways", async () => {
    const { t, asTeacher, asStudent, classId } = await setup()
    await asStudent.mutation(api.takeaway.join, { classId, name: "Ada" })
    const { takeawayId } = await asTeacher.mutation(
      api.takeaway.createTakeaway,
      { classId, title: "Homework" }
    )
    await asTeacher.mutation(api.takeaway.deleteClass, { classId })
    await expect(
      asTeacher.query(api.takeaway.getClass, { classId })
    ).resolves.toBeNull()
    await expect(
      asTeacher.query(api.takeaway.getTakeaway, { takeawayId })
    ).resolves.toBeNull()
    const rows = await t.run(async (ctx) => {
      return {
        members: await ctx.db
          .query("classMembers")
          .withIndex("by_classId", (q) => q.eq("classId", classId))
          .take(10),
      }
    })
    expect(rows.members).toHaveLength(0)
  })

  test("listMemberships only returns the caller's classes", async () => {
    const { asStudent, asOther, classId } = await setup()
    await asStudent.mutation(api.takeaway.join, { classId, name: "Ada" })
    const memberships = await asStudent.query(api.takeaway.listMemberships)
    expect(memberships.map((m) => m.classId)).toEqual([classId])
    await expect(asOther.query(api.takeaway.listMemberships)).resolves.toEqual(
      []
    )
  })
})
