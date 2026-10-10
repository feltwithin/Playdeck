"use client"

import Link from "next/link"
import { useQuery } from "convex/react"
import { useMemo } from "react"
import { BookOpen, ChevronRight, Target } from "@react-zero-ui/icon-sprite"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { useAuthUser } from "@/features/live/auth-provider"
import { StudentClassCover } from "@/features/takeaway/components/student-class-cover"
import { StudentReviewsSection } from "@/features/reviews/components/student-reviews-section"
import {
  STUDENT_ROW_CLASS,
  StudentTakeawayShell,
} from "@/features/takeaway/components/student-takeaway-shell"
import { useClass, useTakeaways } from "@/features/takeaway/use-takeaway"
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

  const takeaways = useMemo(() => {
    const items = [...takeawaysState.data]
    items.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    return items
  }, [takeawaysState.data])

  if (classState.loading || takeawaysState.loading) {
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
        <StudentClassCover
          classId={classId}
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
        ) : takeaways.length === 0 ? (
          <EmptyState
            title="No lessons yet"
            description="Your teacher hasn't published any TakeAways for this class."
          />
        ) : (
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
        )}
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
