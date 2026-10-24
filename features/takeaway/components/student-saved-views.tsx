"use client"

import Link from "next/link"
import { useMemo } from "react"
import { BookMarked, ChevronRight } from "@react-zero-ui/icon-sprite"

import {
  STUDENT_ROW_CLASS,
  StudentTakeawayShell,
} from "@/features/takeaway/components/student-takeaway-shell"
import { TakeawayLesson } from "@/features/takeaway/components/takeaway-lesson"
import { savedQuestionsToLessonBlocks } from "@/features/takeaway/saved-question-blocks"
import {
  useSavedTakeaway,
  useSavedTakeaways,
} from "@/features/takeaway/use-takeaway"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  GlassLoaderInline,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

const HEADING_SHADOW = "[text-shadow:0_1px_12px_rgb(60_80_140/0.3)]"

/** The "Saved" folder: one TakeAway per deck the student saved questions from. */
export function StudentSavedFolderView() {
  const saved = useSavedTakeaways()

  return (
    <StudentTakeawayShell
      backHref="/takeaway"
      backLabel="Classes"
      className="max-w-3xl space-y-10"
    >
      <div className="space-y-1">
        <h1
          className={`font-display text-[2rem] leading-[1.05] font-medium tracking-[-0.02em] text-white sm:text-[2.75rem] ${HEADING_SHADOW}`}
        >
          Saved
        </h1>
        <p className={`text-sm font-medium text-white/90 ${HEADING_SHADOW}`}>
          Questions you saved during live sessions, with their solutions.
        </p>
      </div>

      {saved.loading ? (
        <GlassLoaderInline label="Loading saved questions…" />
      ) : saved.data.length === 0 ? (
        <EmptyState
          icon={<BookMarked className="size-8 text-[#1c2740]/70" aria-hidden />}
          title="Nothing saved yet"
          description="In a live session, tap Save on a question once it ends."
        />
      ) : (
        <ol className="space-y-3">
          {saved.data.map((deck) => (
            <li key={deck.id}>
              <Link
                href={`/takeaway/saved/${deck.id}`}
                className={STUDENT_ROW_CLASS}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/70 font-display text-lg font-semibold text-[#1c2740] tabular-nums">
                  {deck.questionCount}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">
                    {deck.deckTitle || "Untitled deck"}
                  </span>
                  <span className="text-sm text-[#1c2740]/65 tabular-nums">
                    {deck.questionCount}{" "}
                    {deck.questionCount === 1 ? "question" : "questions"} ·
                    Updated {formatRelativeTimeShort(deck.updatedAt)}
                  </span>
                </span>
                <ChevronRight
                  className="size-5 shrink-0 text-[#1c2740]/50"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </StudentTakeawayShell>
  )
}

/** A deck's saved questions, played as a TakeAway lesson. */
export function StudentSavedTakeawayPlayer({
  savedTakeawayId,
}: {
  savedTakeawayId: string
}) {
  const saved = useSavedTakeaway(savedTakeawayId)
  const questions = saved.data?.questions
  const blocks = useMemo(
    () => (questions ? savedQuestionsToLessonBlocks(questions) : []),
    [questions]
  )

  if (saved.loading) {
    return (
      <StudentTakeawayShell
        backHref="/takeaway/saved"
        backLabel="Saved"
        className="max-w-prose space-y-4"
      >
        <GlassLoaderInline label="Loading lesson…" />
      </StudentTakeawayShell>
    )
  }

  if (saved.error || !saved.data) {
    return (
      <StudentTakeawayShell
        backHref="/takeaway/saved"
        backLabel="Saved"
        className="max-w-prose"
      >
        <Alert variant="error">
          <AlertTitle>TakeAway not found</AlertTitle>
          <AlertDescription>
            {saved.error?.message ??
              "It may have been removed. Go back to see your saved questions."}
          </AlertDescription>
        </Alert>
      </StudentTakeawayShell>
    )
  }

  return (
    <TakeawayLesson
      blocks={blocks}
      lessonId={`saved-${savedTakeawayId}`}
      title={saved.data.deckTitle || "Saved questions"}
      backHref="/takeaway/saved"
      backLabel="Saved"
    />
  )
}
