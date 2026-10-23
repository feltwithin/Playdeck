"use client"

import { useMemo } from "react"

import { useAuthUser } from "@/features/live/auth-provider"
import { StudentTakeawayShell } from "@/features/takeaway/components/student-takeaway-shell"
import { TakeawayLesson } from "@/features/takeaway/components/takeaway-lesson"
import { lessonBlocksForDisplay } from "@/features/takeaway/parse-lesson-blocks"
import {
  useClass,
  useTakeaway,
  useTakeawayFolders,
} from "@/features/takeaway/use-takeaway"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  GlassLoaderInline,
} from "@/design-system"

type Props = {
  classId: string
  takeawayId: string
}

export function StudentTakeawayPlayer({ classId, takeawayId }: Props) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)
  const takeawayState = useTakeaway(takeawayId)
  const foldersState = useTakeawayFolders(classId)
  const folderId = takeawayState.data?.folderId
  const folder = folderId
    ? (foldersState.data.find((f) => f.id === folderId) ?? null)
    : null

  const markdown = takeawayState.data?.markdown
  const blocks = useMemo(() => {
    if (markdown == null) return []
    return lessonBlocksForDisplay(markdown)
  }, [markdown])

  if (takeawayState.loading) {
    return (
      <StudentTakeawayShell
        backHref={`/takeaway/${classId}`}
        backLabel="Class"
        className="max-w-prose space-y-4"
      >
        <GlassLoaderInline label="Loading lesson…" />
      </StudentTakeawayShell>
    )
  }

  if (takeawayState.error || !takeawayState.data) {
    return (
      <StudentTakeawayShell
        backHref={`/takeaway/${classId}`}
        backLabel="Class"
        className="max-w-prose"
      >
        <Alert variant="error">
          <AlertTitle>TakeAway not found</AlertTitle>
          <AlertDescription>
            {takeawayState.error?.message ??
              "Join the class first, or ask your teacher for access."}
          </AlertDescription>
        </Alert>
      </StudentTakeawayShell>
    )
  }

  return (
    <TakeawayLesson
      blocks={blocks}
      lessonId={takeawayId}
      title={takeawayState.data.title}
      backHref={
        folder
          ? `/takeaway/${classId}/folder/${folder.id}`
          : `/takeaway/${classId}`
      }
      backLabel={folder?.name ?? classState.data?.name ?? "Class"}
    />
  )
}
