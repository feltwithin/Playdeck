import type { Auth } from "convex/server"

import type { CourseSettings } from "../../../features/dojo/content/settings"
import type { Doc, Id } from "../../_generated/dataModel"
import { env } from "../../_generated/server"
import { type AppCtx, type AppUser, fail, requireUser } from "../../lib/identity"

/**
 * Dojo roles (docs/dojo/SPEC.md §2). Admins are listed by `tokenIdentifier` in
 * `DOJO_ADMIN_UIDS`. Deliberately not `lib/admin/guard.ts` (Clerk-dev only).
 */

function adminUids(): Set<string> {
  return new Set(
    (env.DOJO_ADMIN_UIDS ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  )
}

export function isDojoEnabled(): boolean {
  return env.DOJO_ENABLED === "true"
}

/** The caller's uid if they are a Dojo admin, else null. Works in any ctx. */
export async function dojoAdminUid(ctx: { auth: Auth }): Promise<string | null> {
  const identity = await ctx.auth.getUserIdentity()
  if (!identity) return null
  return adminUids().has(identity.tokenIdentifier) ? identity.tokenIdentifier : null
}

export async function requireDojoAdmin(ctx: { auth: Auth }): Promise<string> {
  const uid = await dojoAdminUid(ctx)
  if (!uid) fail("Only Dojo admins can do that.")
  return uid
}

// ── Student access (docs/dojo/data-model.md §2) ──

const MAX_MEMBERSHIPS = 50
/** Per class, and for the course's own exams (`MAX_EXAMS` in `lib/exams.ts`). */
const MAX_EXAMS_PER_SCOPE = 20

/** Signed-in student (or admin) while Dojo is enabled for them. */
export async function requireDojoStudent(ctx: AppCtx): Promise<AppUser> {
  const user = await requireUser(ctx)
  if ((await dojoAdminUid(ctx)) == null && !isDojoEnabled()) {
    fail("Dojo isn't available yet.")
  }
  return user
}

export type CourseView = {
  course: Doc<"dojoCourses">
  /** Whose content rows make up the course: `[parent, fork]` for a fork. */
  contentCourseIds: Id<"dojoCourses">[]
  /**
   * The `courseId` of the student's state rows (kpStates, cards, attempts,
   * exposures, lessonProgress, overrides): the parent's for a fork, so
   * progress on a KP is shared between a course and its forks.
   */
  progressCourseId: Id<"dojoCourses">
  /** Linked classes the student belongs to (empty for public-only access). */
  classIds: Id<"classes">[]
  /** Course settings with the effective teacher overrides applied. */
  settings: CourseSettings
  disabledTopicIds: ReadonlySet<string>
  disabledKpIds: ReadonlySet<string>
  disabledLessonIds: ReadonlySet<string>
  /** Only a fork disables single items. */
  disabledItemIds: ReadonlySet<string>
  /** The course's own exams plus those of every linked class the student is in. */
  exams: {
    title: string
    dateMs: number
    topicIds: string[]
    topics: { topicId: string; weight: number }[]
    aggregation: "min" | "weighted"
  }[]
  /** "Change focus" groups: the course's own, else a fork's parent's. */
  focusGroups: Doc<"dojoCourses">["focusGroups"] | null
}

// ── Forks (docs/dojo/forks.md) ──

/** Where a course's student state lives: the parent's id for a fork. */
export function progressCourseIdOf(course: Doc<"dojoCourses">): Id<"dojoCourses"> {
  return course.fork?.parentCourseId ?? course._id
}

/** Whose content rows make up a course: the parent's, then the fork's own. */
export function contentCourseIdsOf(course: Doc<"dojoCourses">): Id<"dojoCourses">[] {
  return course.fork ? [course.fork.parentCourseId, course._id] : [course._id]
}

/** `progressCourseIdOf` by id, for callers that only hold the course id. */
export async function progressCourseIdFor(
  ctx: AppCtx,
  courseId: Id<"dojoCourses">
): Promise<Id<"dojoCourses">> {
  const course = await ctx.db.get("dojoCourses", courseId)
  return course ? progressCourseIdOf(course) : courseId
}

/** Courses of `classIds` a class link exists for, keyed by class. */
async function classLinksFor(
  ctx: AppCtx,
  courseId: Id<"dojoCourses">,
  classIds: readonly Id<"classes">[]
): Promise<Doc<"dojoClassLinks">[]> {
  const links: Doc<"dojoClassLinks">[] = []
  for (const classId of classIds) {
    const link = await ctx.db
      .query("dojoClassLinks")
      .withIndex("by_courseId_and_classId", (q) =>
        q.eq("courseId", courseId).eq("classId", classId)
      )
      .first()
    if (link) links.push(link)
  }
  return links
}

/** Class ids the user belongs to. */
export async function memberClassIds(ctx: AppCtx, uid: string): Promise<Id<"classes">[]> {
  const rows = await ctx.db
    .query("classMembers")
    .withIndex("by_uid", (q) => q.eq("uid", uid))
    .take(MAX_MEMBERSHIPS)
  return rows.map((r) => r.classId)
}

/**
 * What a student can see of a course, or null if they have no access: a
 * published course is reachable through a linked class they belong to, or
 * because it is public (admins reach any published course).
 *
 * The overlay is the **intersection** over their linked classes: a topic, KP
 * or lesson is hidden only if every linking class disables it. Public-only
 * access has no overlay. `targetSuccess` and `fsrsRequestRetention` take the
 * minimum override.
 */
export async function effectiveCourseView(
  ctx: AppCtx,
  uid: string,
  courseId: Id<"dojoCourses">
): Promise<CourseView | null> {
  const course = await ctx.db.get("dojoCourses", courseId)
  if (!course || course.status !== "published" || course.publishedVersion < 1) {
    return null
  }
  let focusGroups = course.focusGroups ?? null
  if (course.fork) {
    const parent = await ctx.db.get("dojoCourses", course.fork.parentCourseId)
    if (!parent || parent.publishedVersion < 1) return null
    focusGroups ??= parent.focusGroups ?? null
  }
  const links = await classLinksFor(ctx, courseId, await memberClassIds(ctx, uid))
  const isAdmin = (await dojoAdminUid(ctx)) != null
  if (links.length === 0 && !course.isPublic && !isAdmin) return null

  // A fork's own disables hide content for everyone; class overlays add to that.
  const hiddenByAll = (
    pick: (l: Doc<"dojoClassLinks">) => readonly string[],
    forkHidden: readonly string[] = []
  ) => {
    const hidden = new Set<string>(forkHidden)
    if (links.length === 0) return hidden
    const [first, ...rest] = links.map((l) => new Set(pick(l)))
    for (const id of first) if (rest.every((s) => s.has(id))) hidden.add(id)
    return hidden
  }

  const settings = { ...course.settings }
  for (const link of links) {
    const { targetSuccess, fsrsRequestRetention } = link.settingsOverride
    if (targetSuccess != null) {
      settings.targetSuccess = Math.min(settings.targetSuccess, targetSuccess)
    }
    if (fsrsRequestRetention != null) {
      settings.fsrsRequestRetention = Math.min(
        settings.fsrsRequestRetention,
        fsrsRequestRetention
      )
    }
  }

  // Course-level exams (classId unset) for everyone, then each linked class's.
  const exams: CourseView["exams"] = []
  for (const classId of [undefined, ...links.map((l) => l.classId)]) {
    const rows = await ctx.db
      .query("dojoExams")
      .withIndex("by_courseId_and_classId_and_dateMs", (q) =>
        q.eq("courseId", courseId).eq("classId", classId)
      )
      .take(MAX_EXAMS_PER_SCOPE)
    for (const e of rows) {
      exams.push({
        title: e.title,
        dateMs: e.dateMs,
        topicIds: e.topics.map((t) => t.topicId),
        topics: e.topics.map((t) => ({ topicId: t.topicId, weight: t.weight })),
        aggregation: e.aggregation,
      })
    }
  }

  return {
    course,
    contentCourseIds: contentCourseIdsOf(course),
    progressCourseId: progressCourseIdOf(course),
    classIds: links.map((l) => l.classId),
    settings,
    disabledTopicIds: hiddenByAll((l) => l.disabledTopicIds, course.fork?.disabledTopicIds),
    disabledKpIds: hiddenByAll((l) => l.disabledKpIds, course.fork?.disabledKpIds),
    disabledLessonIds: hiddenByAll((l) => l.disabledLessonIds, course.fork?.disabledLessonIds),
    disabledItemIds: new Set<string>(course.fork?.disabledItemIds ?? []),
    exams,
    focusGroups,
  }
}

// ── Teacher access (docs/dojo/studio.md §3–4) ──

/**
 * The class's owner (or a Dojo admin) while Dojo is enabled. Teachers are
 * identified by owning a TakeAway `classes` row, never by a role flag.
 */
export async function requireClassOwner(
  ctx: AppCtx,
  classId: Id<"classes">
): Promise<{ uid: string; klass: Doc<"classes"> }> {
  const user = await requireUser(ctx)
  const isAdmin = (await dojoAdminUid(ctx)) != null
  if (!isAdmin && !isDojoEnabled()) fail("Dojo isn't available yet.")
  const klass = await ctx.db.get("classes", classId)
  if (!klass || (klass.ownerId !== user.uid && !isAdmin)) {
    fail("Class not found.")
  }
  return { uid: user.uid, klass }
}

/** Owner check plus: the course is linked to this class. */
export async function requireLinkedClass(
  ctx: AppCtx,
  classId: Id<"classes">,
  courseId: Id<"dojoCourses">
): Promise<{ uid: string; klass: Doc<"classes">; link: Doc<"dojoClassLinks"> }> {
  const owner = await requireClassOwner(ctx, classId)
  const link = await ctx.db
    .query("dojoClassLinks")
    .withIndex("by_courseId_and_classId", (q) =>
      q.eq("courseId", courseId).eq("classId", classId)
    )
    .first()
  if (!link) fail("That course isn't linked to this class.")
  return { ...owner, link }
}

/**
 * Owner + linked + the subject is a member of the class (invariant 6).
 * Every student-scoped teacher function goes through this.
 */
export async function requireClassStudent(
  ctx: AppCtx,
  classId: Id<"classes">,
  courseId: Id<"dojoCourses">,
  studentUid: string
) {
  const access = await requireLinkedClass(ctx, classId, courseId)
  const member = await ctx.db
    .query("classMembers")
    .withIndex("by_classId_and_uid", (q) =>
      q.eq("classId", classId).eq("uid", studentUid)
    )
    .first()
  if (!member) fail("That student isn't in this class.")
  return { ...access, member }
}
