import type { Id } from "../../_generated/dataModel"
import type { MutationCtx } from "../../_generated/server"

const MAX_DETAILS = 4000

/** One `dojoAuditLog` row (docs/dojo/studio.md §2.9). Details are JSON ≤ 4 KB. */
export async function logAudit(
  ctx: MutationCtx,
  entry: {
    actorUid: string
    action: string
    courseId?: Id<"dojoCourses">
    subjectUid?: string
    details?: Record<string, unknown>
  }
) {
  let details = JSON.stringify(entry.details ?? {})
  if (details.length > MAX_DETAILS) details = JSON.stringify({ truncated: true })
  await ctx.db.insert("dojoAuditLog", {
    actorUid: entry.actorUid,
    action: entry.action,
    ...(entry.courseId ? { courseId: entry.courseId } : {}),
    ...(entry.subjectUid ? { subjectUid: entry.subjectUid } : {}),
    details,
    atMs: Date.now(),
  })
}
