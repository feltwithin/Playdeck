import type { Doc, Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"

import { memberClassIds } from "./access"

const MAX_COURSES = 50
export const MAX_LINKS_PER_CLASS = 30

export type CatalogEntry = {
  course: Doc<"dojoCourses">
  /** "Based on ⟨parent⟩" for a fork, null otherwise. */
  basedOn: string | null
  /** The student's classes that link this course. */
  classNames: string[]
}

/**
 * The student's courses (student-experience.md §1): courses linked to their
 * classes plus public ones they enrolled in ("mine"), and the public rest
 * ("explore"). Only published courses; a fork only while its parent is.
 */
export async function loadCatalog(
  ctx: AppCtx,
  uid: string
): Promise<{ mine: CatalogEntry[]; explore: CatalogEntry[] }> {
  const classIds = await memberClassIds(ctx, uid)
  const viaClass = new Map<Id<"dojoCourses">, string[]>()
  for (const classId of classIds) {
    const klass = await ctx.db.get("classes", classId)
    if (!klass) continue
    const links = await ctx.db
      .query("dojoClassLinks")
      .withIndex("by_classId", (q) => q.eq("classId", classId))
      .take(MAX_LINKS_PER_CLASS)
    for (const link of links) {
      const names = viaClass.get(link.courseId) ?? []
      names.push(klass.name)
      viaClass.set(link.courseId, names)
    }
  }

  const enrolled = await ctx.db
    .query("dojoEnrollments")
    .withIndex("by_uid_and_courseId", (q) => q.eq("uid", uid))
    .take(MAX_COURSES)

  const publicCourses = await ctx.db
    .query("dojoCourses")
    .withIndex("by_status_and_isPublic", (q) =>
      q.eq("status", "published").eq("isPublic", true)
    )
    .take(MAX_COURSES)

  const mineIds = new Set<Id<"dojoCourses">>([
    ...viaClass.keys(),
    ...enrolled.map((e) => e.courseId),
  ])

  // A fork is listed only while its parent is published, labelled "Based on …".
  const parentTitles = new Map<string, string | null>()
  async function basedOn(course: Doc<"dojoCourses">): Promise<string | null | false> {
    if (!course.fork) return null
    const parentId = course.fork.parentCourseId
    if (!parentTitles.has(parentId)) {
      const parent = await ctx.db.get("dojoCourses", parentId)
      parentTitles.set(parentId, parent && parent.publishedVersion > 0 ? parent.title : null)
    }
    return parentTitles.get(parentId) ?? false
  }

  const mine: CatalogEntry[] = []
  for (const id of mineIds) {
    const course = await ctx.db.get("dojoCourses", id)
    if (!course || course.status !== "published" || course.publishedVersion < 1) {
      continue
    }
    // A class link alone is enough; an enrolment only counts for public courses.
    if (!viaClass.has(id) && !course.isPublic) continue
    const parentTitle = await basedOn(course)
    if (parentTitle === false) continue
    mine.push({ course, basedOn: parentTitle, classNames: viaClass.get(id) ?? [] })
  }

  const explore: CatalogEntry[] = []
  for (const course of publicCourses) {
    if (course.publishedVersion < 1 || mineIds.has(course._id)) continue
    const parentTitle = await basedOn(course)
    if (parentTitle === false) continue
    explore.push({ course, basedOn: parentTitle, classNames: [] })
  }

  return { mine, explore }
}
