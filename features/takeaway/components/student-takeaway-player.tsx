"use client"

import Link from "next/link"
import { useMemo } from "react"
import { ArrowLeft } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { LessonBlockRunner } from "@/features/takeaway/components/lesson-block-runner"
import { lessonBlocksForDisplay } from "@/features/takeaway/parse-lesson-blocks"
import { useClass, useTakeaway } from "@/features/takeaway/use-takeaway"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  buttonVariants,
  Skeleton,
  cn,
} from "@/design-system"

type Props = {
  classId: string
  takeawayId: string
}

export function StudentTakeawayPlayer({ classId, takeawayId }: Props) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)
  const takeawayState = useTakeaway(takeawayId)

  const markdown = takeawayState.data?.markdown
  const blocks = useMemo(() => {
    if (markdown == null) return []
    return lessonBlocksForDisplay(markdown)
  }, [markdown])

  if (takeawayState.loading) {
    return (
      <div className="mx-auto max-w-prose space-y-4 px-5 py-10">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 w-full" />
      </div>
    )
  }

  if (takeawayState.error || !takeawayState.data) {
    return (
      <div className="mx-auto max-w-prose px-5 py-10">
        <Alert variant="error">
          <AlertTitle>TakeAway not found</AlertTitle>
          <AlertDescription>
            {takeawayState.error?.message ??
              "Join the class first, or ask your teacher for access."}
          </AlertDescription>
        </Alert>
        <Link
          href={`/join/takeaway/${classId}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-4 inline-flex"
          )}
        >
          Back to class
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-prose space-y-6 px-5 py-10 md:px-8">
      <div className="space-y-2">
        <Link
          href={`/join/takeaway/${classId}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          {classState.data?.name ?? "Class"}
        </Link>
        <h1 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
          {takeawayState.data.title}
        </h1>
      </div>

      <LessonBlockRunner blocks={blocks} lessonId={takeawayId} />
    </div>
  )
}
