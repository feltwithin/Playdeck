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
  const { classId } = await asTeacher.mutation(api.takeaway.createClass, {
    name: "Algebra",
  })
  await asStudent.mutation(api.takeaway.join, { classId, name: "Ada" })
  const lesson = async (title: string) =>
    (await asTeacher.mutation(api.takeaway.createTakeaway, { classId, title }))
      .takeawayId
  return { t, asTeacher, asStudent, asOther, classId, lesson }
}

describe("takeaway folders", () => {
  test("folders list in order for owner and members, not for outsiders", async () => {
    const { asTeacher, asStudent, asOther, classId } = await setup()
    const { folderId: a } = await asTeacher.mutation(
      api.takeawayFolders.createFolder,
      { classId, name: "Vectors" }
    )
    const { folderId: b } = await asTeacher.mutation(
      api.takeawayFolders.createFolder,
      { classId, name: "Matrices" }
    )
    await asTeacher.mutation(api.takeawayFolders.reorderFolders, {
      classId,
      folderIds: [b, a],
    })
    const names = (
      await asStudent.query(api.takeawayFolders.listFolders, { classId })
    ).map((f) => f.name)
    expect(names).toEqual(["Matrices", "Vectors"])
    await expect(
      asOther.query(api.takeawayFolders.listFolders, { classId })
    ).resolves.toEqual([])
  })

  test("only the class owner can change folders", async () => {
    const { asTeacher, asStudent, classId } = await setup()
    await expect(
      asStudent.mutation(api.takeawayFolders.createFolder, {
        classId,
        name: "Mine",
      })
    ).rejects.toThrow()
    const { folderId } = await asTeacher.mutation(
      api.takeawayFolders.createFolder,
      { classId, name: "Unit 1" }
    )
    await expect(
      asStudent.mutation(api.takeawayFolders.deleteFolder, { folderId })
    ).rejects.toThrow()
  })

  test("placing appends to the target section; reorder sets positions", async () => {
    const { asTeacher, classId, lesson } = await setup()
    const { folderId } = await asTeacher.mutation(
      api.takeawayFolders.createFolder,
      { classId, name: "Unit 1" }
    )
    await asTeacher.mutation(api.takeawayFolders.updateFolder, {
      folderId,
      sections: [{ id: "s1", title: "Part A" }],
    })
    const one = await lesson("One")
    const two = await lesson("Two")
    for (const id of [one, two]) {
      await asTeacher.mutation(api.takeawayFolders.placeTakeaway, {
        takeawayId: id,
        folderId,
        sectionId: "s1",
      })
    }
    let rows = await asTeacher.query(api.takeaway.listTakeaways, { classId })
    const byId = (id: string) => rows.find((r) => r._id === id)
    expect(byId(one)).toMatchObject({ folderId, sectionId: "s1", position: 0 })
    expect(byId(two)).toMatchObject({ folderId, sectionId: "s1", position: 1 })

    await asTeacher.mutation(api.takeawayFolders.reorderTakeaways, {
      classId,
      takeawayIds: [two, one],
    })
    rows = await asTeacher.query(api.takeaway.listTakeaways, { classId })
    expect(byId(two)?.position).toBe(0)
    expect(byId(one)?.position).toBe(1)

    await expect(
      asTeacher.mutation(api.takeawayFolders.placeTakeaway, {
        takeawayId: one,
        folderId,
        sectionId: "missing",
      })
    ).rejects.toThrow()
  })

  test("removing a section or folder keeps its lessons", async () => {
    const { asTeacher, classId, lesson } = await setup()
    const { folderId } = await asTeacher.mutation(
      api.takeawayFolders.createFolder,
      { classId, name: "Unit 1" }
    )
    await asTeacher.mutation(api.takeawayFolders.updateFolder, {
      folderId,
      sections: [{ id: "s1", title: "Part A" }],
    })
    const one = await lesson("One")
    await asTeacher.mutation(api.takeawayFolders.placeTakeaway, {
      takeawayId: one,
      folderId,
      sectionId: "s1",
    })
    await asTeacher.mutation(api.takeawayFolders.updateFolder, {
      folderId,
      sections: [],
    })
    let row = (
      await asTeacher.query(api.takeaway.listTakeaways, { classId })
    ).find((r) => r._id === one)
    expect(row?.folderId).toBe(folderId)
    expect(row?.sectionId).toBeUndefined()

    await asTeacher.mutation(api.takeawayFolders.deleteFolder, { folderId })
    row = (
      await asTeacher.query(api.takeaway.listTakeaways, { classId })
    ).find((r) => r._id === one)
    expect(row?.folderId).toBeUndefined()
    expect(row?.title).toBe("One")
  })

  test("createTakeaway can start a lesson inside a folder section", async () => {
    const { asTeacher, classId } = await setup()
    const { folderId } = await asTeacher.mutation(
      api.takeawayFolders.createFolder,
      { classId, name: "Unit 1" }
    )
    await asTeacher.mutation(api.takeawayFolders.updateFolder, {
      folderId,
      sections: [{ id: "s1", title: "Part A" }],
    })
    const { takeawayId } = await asTeacher.mutation(
      api.takeaway.createTakeaway,
      { classId, title: "Intro", folderId, sectionId: "s1" }
    )
    const row = (
      await asTeacher.query(api.takeaway.listTakeaways, { classId })
    ).find((r) => r._id === takeawayId)
    expect(row).toMatchObject({ folderId, sectionId: "s1", position: 0 })
  })

  test("deleting the class deletes its folders", async () => {
    const { t, asTeacher, classId } = await setup()
    await asTeacher.mutation(api.takeawayFolders.createFolder, {
      classId,
      name: "Unit 1",
    })
    await asTeacher.mutation(api.takeaway.deleteClass, { classId })
    const left = await t.run((ctx) => ctx.db.query("takeawayFolders").collect())
    expect(left).toHaveLength(0)
  })
})
