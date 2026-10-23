import { describe, expect, test } from "vitest"

import { buildClassTree, moveItem } from "@/features/takeaway/folder-structure"
import type { TakeawayFolder, TakeawaySummary } from "@/features/takeaway/types"

function lesson(
  id: string,
  extra: Partial<TakeawaySummary> = {}
): TakeawaySummary {
  return {
    id,
    classId: "c",
    ownerId: "t",
    title: id,
    folderId: null,
    sectionId: null,
    position: null,
    createdAt: `2026-01-0${id.length}T00:00:00Z`,
    updatedAt: "2026-01-01T00:00:00Z",
    ...extra,
  }
}

function folder(id: string, position: number, sections: string[] = []): TakeawayFolder {
  return {
    id,
    classId: "c",
    name: id,
    position,
    sections: sections.map((s) => ({ id: s, title: s.toUpperCase() })),
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
  }
}

describe("buildClassTree", () => {
  test("orders folders, sections and lessons the way the teacher set them", () => {
    const tree = buildClassTree(
      [folder("f2", 1, ["a", "b"]), folder("f1", 0)],
      [
        lesson("x", { folderId: "f2", sectionId: "b", position: 0 }),
        lesson("y", { folderId: "f2", sectionId: "a", position: 1 }),
        lesson("z", { folderId: "f2", sectionId: "a", position: 0 }),
        lesson("w", { folderId: "f2" }),
        lesson("loose2", { position: 1 }),
        lesson("loose1", { position: 0 }),
      ]
    )
    expect(tree.folders.map((f) => f.folder.id)).toEqual(["f1", "f2"])
    const f2 = tree.folders[1]!
    expect(f2.groups.map((g) => [g.title, g.lessons.map((l) => l.id)])).toEqual([
      [null, ["w"]],
      ["A", ["z", "y"]],
      ["B", ["x"]],
    ])
    expect(f2.lessons.map((l) => l.id)).toEqual(["w", "z", "y", "x"])
    expect(tree.loose.map((l) => l.id)).toEqual(["loose1", "loose2"])
  })

  test("lessons in a missing folder or section fall back a level", () => {
    const tree = buildClassTree(
      [folder("f1", 0, ["a"])],
      [
        lesson("gone", { folderId: "deleted" }),
        lesson("orphan", { folderId: "f1", sectionId: "deleted" }),
      ]
    )
    expect(tree.loose.map((l) => l.id)).toEqual(["gone"])
    expect(tree.folders[0]!.groups[0]).toMatchObject({ sectionId: null })
    expect(tree.folders[0]!.groups[0]!.lessons.map((l) => l.id)).toEqual(["orphan"])
  })

  test("unplaced lessons follow placed ones, oldest first", () => {
    const tree = buildClassTree([], [
      lesson("bbb"),
      lesson("a"),
      lesson("cc", { position: 0 }),
    ])
    expect(tree.loose.map((l) => l.id)).toEqual(["cc", "a", "bbb"])
  })
})

describe("moveItem", () => {
  test("swaps neighbours and refuses the edges", () => {
    expect(moveItem([1, 2, 3], 1, -1)).toEqual([2, 1, 3])
    expect(moveItem([1, 2, 3], 2, 1)).toBeNull()
    expect(moveItem([1, 2, 3], 0, -1)).toBeNull()
  })
})
