"use client"

import Link from "next/link"
import { useQuery } from "convex/react"
import { useMemo } from "react"
import { BookOpen, ChevronRight, Target } from "@react-zero-ui/icon-sprite"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { useAuthUser } from "@/features/live/auth-provider"
import { ClassBanner } from "@/design-system"
import { StudentReviewsSection } from "@/features/reviews/components/student-reviews-section"
import {
  STUDENT_ROW_CLASS,
  StudentTakeawayShell,
} from "@/features/takeaway/components/student-takeaway-shell"
import {
  FolderCard,
  folderMeta,
} from "@/features/takeaway/components/folder-card"
import {
  buildClassTree,
  folderUpdatedAt,
} from "@/features/takeaway/folder-structure"
import {
  useClass,
  useTakeawayFolders,
  useTakeaways,
} from "@/features/takeaway/use-takeaway"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  GlassLoaderInline,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Props = {
  classId: string
}

export function StudentClassCatalog({ classId }: Props) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)
  const takeawaysState = useTakeaways(user?.uid, classId)
  // Empty while Dojo is hidden from this student, so the page never breaks.
  const dojoCourses = useQuery(api.dojo.student.catalog.listClassCourses, {
    classId: classId as Id<"classes">,
  })

  const foldersState = useTakeawayFolders(classId)
  const tree = useMemo(
    () => buildClassTree(foldersState.data, takeawaysState.data),
    [foldersState.data, takeawaysState.data]
  )
  // Empty folders stay hidden from students until they hold a lesson.
  const folders = tree.folders.filter((f) => f.lessons.length > 0)
  const takeaways = tree.loose

  if (classState.loading || takeawaysState.loading || foldersState.loading) {
    return (
      <StudentTakeawayShell
        backHref="/takeaway"
        backLabel="Your classes"
        className="max-w-3xl space-y-4"
      >
        <GlassLoaderInline label="Loading class…" />
      </StudentTakeawayShell>
    )
  }

  if (classState.error || !classState.data) {
    return (
      <StudentTakeawayShell
        backHref="/takeaway"
        backLabel="Your classes"
        className="max-w-3xl space-y-4"
      >
        <Alert variant="error">
          <AlertTitle>Class not found</AlertTitle>
          <AlertDescription>
            {classState.error?.message ?? "Check the code or ask your teacher."}
          </AlertDescription>
        </Alert>
      </StudentTakeawayShell>
    )
  }

  return (
    <StudentTakeawayShell
      backHref="/takeaway"
      backLabel="Your classes"
      className="max-w-3xl space-y-10"
    >
      <div className="space-y-4">
        <ClassBanner
          seed={classId}
          className="h-28 w-full rounded-3xl border border-white/60 sm:h-36"
        />
        <div className="space-y-1">
          <h1 className="font-display text-[2.25rem] leading-[1.05] font-medium tracking-[-0.02em] text-balance text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-5xl">
            {classState.data.name}
          </h1>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]">
          Lessons
        </h2>
        {takeawaysState.error ? (
          <Alert variant="error">
            <AlertTitle>Could not load TakeAways</AlertTitle>
            <AlertDescription>{takeawaysState.error.message}</AlertDescription>
          </Alert>
        ) : takeaways.length === 0 && folders.length === 0 ? (
          <EmptyState
            title="No lessons yet"
            description="Your teacher hasn't published any TakeAways for this class."
          />
        ) : null}
        {folders.length > 0 ? (
          <ul className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 lg:grid-cols-3">
            {folders.map((f) => (
              <li key={f.folder.id}>
                <FolderCard
                  href={`/takeaway/${classId}/folder/${f.folder.id}`}
                  seed={f.folder.id}
                  name={f.folder.name}
                  meta={folderMeta(f.lessons.length, folderUpdatedAt(f))}
                  previewTitles={f.lessons.slice(0, 2).map((l) => l.title)}
                />
              </li>
            ))}
          </ul>
        ) : null}
        {takeaways.length > 0 && folders.length > 0 ? (
          <h3 className="pt-3 text-sm font-semibold tracking-wide text-white/90 uppercase [text-shadow:0_1px_8px_rgb(60_80_140/0.35)]">
            More lessons
          </h3>
        ) : null}
        {takeaways.length > 0 ? (
          <ul className="space-y-3">
            {takeaways.map((t) => (
              <li key={t.id}>
                <Link
                  href={`/takeaway/${classId}/${t.id}`}
                  className={STUDENT_ROW_CLASS}
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/70 text-[#1c2740]">
                    <BookOpen
                      className="size-5"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold">{t.title}</span>
                    <span className="text-sm text-[#1c2740]/65 tabular-nums">
                      Updated {formatRelativeTimeShort(t.updatedAt)}
                    </span>
                  </span>
                  <ChevronRight
                    className="size-5 shrink-0 text-[#1c2740]/50"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {dojoCourses && dojoCourses.length > 0 ? (
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]">
            Practice in Dojo
          </h2>
          <ul className="space-y-3">
            {dojoCourses.map((course) => (
              <li key={course.id}>
                <Link href={`/dojo/${course.slug}`} className={STUDENT_ROW_CLASS}>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/70 text-[#1c2740]">
                    <Target className="size-5" strokeWidth={2.5} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold">{course.title}</span>
                    <span className="text-sm text-[#1c2740]/65">
                      Adaptive practice, one problem at a time
                    </span>
                  </span>
                  <ChevronRight
                    className="size-5 shrink-0 text-[#1c2740]/50"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <StudentReviewsSection classId={classId} />
    </StudentTakeawayShell>
  )
}
