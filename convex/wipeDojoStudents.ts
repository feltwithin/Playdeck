import { v } from "convex/values"

import { internal } from "./_generated/api"
import type { Id, TableNames } from "./_generated/dataModel"
import { internalMutation } from "./_generated/server"

const BATCH = 100

/** Student rows scoped to a course: deleted when their courseId is in `courseIds`. */
const COURSE_TABLES = [
  "dojoEnrollments",
  "dojoKpStates",
  "dojoCards",
  "dojoServed",
  "dojoAttempts",
  "dojoExposures",
  "dojoLessonProgress",
  "dojoFlags",
  "dojoReports",
  "dojoOverrides",
  "dojoNotices",
] as const satisfies readonly TableNames[]

/** Student rows with no course key (or counters): deleted wholesale. */
const ALL_TABLES = [
  "dojoDailyActivity",
  "dojoStudentSettings",
  "dojoItemStats",
] as const satisfies readonly TableNames[]

const TABLES: readonly TableNames[] = [...COURSE_TABLES, ...ALL_TABLES]

/**
 * One-off: remove every student's Dojo data for the given courses.
 *   npx convex run wipeDojoStudents:run '{"courseIds":["..."]}' --prod
 */
export const run = internalMutation({
  args: {
    courseIds: v.array(v.id("dojoCourses")),
    tableIndex: v.optional(v.number()),
    cursor: v.optional(v.union(v.string(), v.null())),
    deleted: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const tableIndex = args.tableIndex ?? 0
    const total = args.deleted ?? 0
    const table = TABLES[tableIndex]
    if (table === undefined) {
      console.log(`wipeDojoStudents done: ${total} rows deleted`)
      return null
    }
    const wholesale = (ALL_TABLES as readonly TableNames[]).includes(table)
    const page = await ctx.db
      .query(table)
      .paginate({ numItems: BATCH, cursor: args.cursor ?? null })
    let removed = 0
    for (const row of page.page) {
      const courseId = (row as { courseId?: Id<"dojoCourses"> }).courseId
      if (wholesale || (courseId !== undefined && args.courseIds.includes(courseId))) {
        await ctx.db.delete(table, row._id)
        removed++
      }
    }
    await ctx.scheduler.runAfter(0, internal.wipeDojoStudents.run, {
      courseIds: args.courseIds,
      tableIndex: page.isDone ? tableIndex + 1 : tableIndex,
      cursor: page.isDone ? null : page.continueCursor,
      deleted: total + removed,
    })
    return null
  },
})
