"use client"

import Link from "next/link"
import { useMemo } from "react"
import { ArrowLeft } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { StudentReviewsSection } from "@/features/reviews/components/student-reviews-section"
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
      <div className="mx-auto max-w-4xl space-y-4 px-5 py-10">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 w-full" />
      </div>
    )
  }

  if (classState.error || !classState.data) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-10">
        <Alert variant="error">
          <AlertTitle>Class not found</AlertTitle>
          <AlertDescription>
            {classState.error?.message ?? "Check the code or ask your teacher."}
          </AlertDescription>
        </Alert>
        <Link
          href="/join/takeaway"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-4 inline-flex"
          )}
        >
          Back
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-5 py-10">
      <div className="space-y-2">
        <Link
          href="/join/takeaway"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          TakeAway
        </Link>
        <h1 className="font-display text-2xl font-medium tracking-tight">
          {classState.data.name}
        </h1>
      </div>

      {takeawaysState.error ? (
        <Alert variant="error">
          <AlertTitle>Could not load TakeAways</AlertTitle>
          <AlertDescription>{takeawaysState.error.message}</AlertDescription>
        </Alert>
      ) : takeaways.length === 0 ? (
        <EmptyState
          title="No TakeAways yet"
          description="Your teacher has not published any lessons for this class."
        />
      ) : (
        <ul className="divide-y divide-border rounded-sm border border-border">
          {takeaways.map((t) => (
            <li key={t.id}>
              <Link
                href={`/join/takeaway/${classId}/${t.id}`}
                className="block px-4 py-3 hover:bg-muted/40"
              >
                <span className="block text-sm font-medium">{t.title}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {formatRelativeTimeShort(t.updatedAt)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <StudentReviewsSection classId={classId} />
    </div>
  )
}
