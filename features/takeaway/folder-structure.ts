import type { TakeawayFolder, TakeawaySummary } from "@/features/takeaway/types"

/** One run of lessons in a folder: above the sections (no title) or one section. */
export type LessonGroup = {
  /** `null` for the lessons above the first section. */
  sectionId: string | null
  title: string | null
  lessons: TakeawaySummary[]
}

export type FolderTree = {
  folder: TakeawayFolder
  groups: LessonGroup[]
  /** Every lesson in reading order (groups flattened). */
  lessons: TakeawaySummary[]
}

export type ClassTree = {
  folders: FolderTree[]
  /** Lessons outside any folder, in teacher order. */
  loose: TakeawaySummary[]
}

/** Teacher order: set positions first, then unplaced lessons oldest first. */
export function compareLessons(a: TakeawaySummary, b: TakeawaySummary) {
  const pa = a.position ?? Number.POSITIVE_INFINITY
  const pb = b.position ?? Number.POSITIVE_INFINITY
  if (pa !== pb) return pa - pb
  return a.createdAt.localeCompare(b.createdAt)
}

/**
 * Arrange a class's lessons the way the teacher designed it: folders in
 * order, each with its unsectioned lessons and then its sections top to
 * bottom; lessons whose folder or section no longer exists fall back to the
 * nearest valid level.
 */
export function buildClassTree(
  folders: TakeawayFolder[],
  takeaways: TakeawaySummary[]
): ClassTree {
  const ordered = [...folders].sort((a, b) => a.position - b.position)
  const byFolder = new Map<string, TakeawaySummary[]>()
  const loose: TakeawaySummary[] = []
  const folderIds = new Set(ordered.map((f) => f.id))
  for (const lesson of takeaways) {
    if (lesson.folderId && folderIds.has(lesson.folderId)) {
      const list = byFolder.get(lesson.folderId) ?? []
      list.push(lesson)
      byFolder.set(lesson.folderId, list)
    } else {
      loose.push(lesson)
    }
  }
  loose.sort(compareLessons)

  return {
    loose,
    folders: ordered.map((folder) => {
      const inFolder = byFolder.get(folder.id) ?? []
      const sectionIds = new Set(folder.sections.map((s) => s.id))
      const top: TakeawaySummary[] = []
      const bySection = new Map<string, TakeawaySummary[]>()
      for (const lesson of inFolder) {
        if (lesson.sectionId && sectionIds.has(lesson.sectionId)) {
          const list = bySection.get(lesson.sectionId) ?? []
          list.push(lesson)
          bySection.set(lesson.sectionId, list)
        } else {
          top.push(lesson)
        }
      }
      const groups: LessonGroup[] = []
      if (top.length > 0) {
        groups.push({ sectionId: null, title: null, lessons: top.sort(compareLessons) })
      }
      for (const section of folder.sections) {
        groups.push({
          sectionId: section.id,
          title: section.title,
          lessons: (bySection.get(section.id) ?? []).sort(compareLessons),
        })
      }
      return { folder, groups, lessons: groups.flatMap((g) => g.lessons) }
    }),
  }
}

/** The latest update among a folder's lessons (or the folder itself). */
export function folderUpdatedAt(tree: FolderTree): string {
  let latest = tree.folder.updatedAt
  for (const lesson of tree.lessons) {
    if (lesson.updatedAt > latest) latest = lesson.updatedAt
  }
  return latest
}

/** Swap an item with its neighbour; returns the new order, or null at an edge. */
export function moveItem<T>(items: T[], index: number, delta: -1 | 1): T[] | null {
  const target = index + delta
  if (index < 0 || target < 0 || target >= items.length) return null
  const next = [...items]
  const [item] = next.splice(index, 1)
  next.splice(target, 0, item as T)
  return next
}
