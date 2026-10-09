"use client"

import Link from "next/link"
import { useMemo } from "react"
import { ArrowLeft, BookOpen, ChevronRight } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { StudentReviewsSection } from "@/features/reviews/components/student-reviews-section"
import { ClassCover } from "@/features/takeaway/components/class-cover"
import {
  STUDENT_ROW_CLASS,
  StudentTakeawayShell,
} from "@/features/takeaway/components/student-takeaway-shell"
import { useClass, useTakeaways } from "@/features/takeaway/use-takeaway"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  buttonVariants,
  EmptyState,
  Skeleton,
  cn,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Props = {
  classId: string
}

function BackToClasses() {
  return (
    <Link
      href="/join/takeaway"
      className={cn(
        buttonVariants({ variant: "ghost", size: "sm" }),
        "-ml-3 text-muted-foreground"
      )}
    >
      <ArrowLeft aria-hidden />
      Your classes
    </Link>
  )
}

export function StudentClassCatalog({ classId }: Props) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)
  const takeawaysState = useTakeaways(user?.uid, classId)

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
      <StudentTakeawayShell className="max-w-3xl space-y-4">
        <Skeleton className="h-36 w-full rounded-3xl" />
        <Skeleton className="h-9 w-56" />
        <Skeleton className="h-20 w-full rounded-2xl" />
      </StudentTakeawayShell>
    )
  }

  if (classState.error || !classState.data) {
    return (
      <StudentTakeawayShell className="max-w-3xl space-y-4">
        <BackToClasses />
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
    <StudentTakeawayShell className="max-w-3xl space-y-10">
      <div className="space-y-4">
        <BackToClasses />
        <ClassCover
          classId={classId}
          className="h-28 w-full rounded-3xl border-2 border-black/5 sm:h-36"
        />
        <div className="space-y-1">
          <h1 className="text-3xl leading-tight font-extrabold tracking-[-0.03em] text-balance sm:text-4xl">
            {classState.data.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {takeaways.length} {takeaways.length === 1 ? "lesson" : "lessons"}
            {classState.data.joinCode ? (
              <>
                {", join code "}
                <span className="font-mono font-bold tracking-wider text-foreground tabular-nums">
                  {classState.data.joinCode}
                </span>
              </>
            ) : null}
          </p>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold tracking-[-0.02em]">Lessons</h2>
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
                  href={`/join/takeaway/${classId}/${t.id}`}
                  className={STUDENT_ROW_CLASS}
                >
                  <ClassCover
                    classId={classId}
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl text-white"
                  >
                    <BookOpen
                      className="size-5 drop-shadow-sm"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                  </ClassCover>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold">{t.title}</span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                      Updated {formatRelativeTimeShort(t.updatedAt)}
                    </span>
                  </span>
                  <ChevronRight
                    className="size-5 shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <StudentReviewsSection classId={classId} />
    </StudentTakeawayShell>
  )
}
