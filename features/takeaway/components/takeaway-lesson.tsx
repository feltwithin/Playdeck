"use client"

import Link from "next/link"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, Check, ListTree, Volume2, VolumeX, X } from "lucide-react"

import { Confetti } from "@/features/game/components/confetti"
import { useGameSound } from "@/features/game/game-sound"
import { LazyLessonCard } from "@/features/takeaway/components/lazy-lesson-card"
import {
  countFirstTryCorrect,
  isBlockDone,
  LessonBlockCard,
  useLessonBlockState,
  type LessonBlockState,
} from "@/features/takeaway/components/lesson-block-runner"
import type { LessonBlock } from "@/features/takeaway/parse-lesson-blocks"
import {
  Button,
  buttonVariants,
  cn,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ProgressBar,
} from "@/design-system"

type SectionStatus = "read" | "todo" | "correct" | "missed" | "revealed"

type Section = {
  id: string
  label: string
  isQuestion: boolean
}

const ESTIMATED_HEIGHT: Record<LessonBlock["type"], number> = {
  content: 280,
  reveal: 260,
  input: 320,
  mcq: 440,
}

/** Markdown to a short plain-text label for the outline. */
function plainLabel(markdown: string): string {
  const firstLine =
    markdown
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line !== "") ?? ""
  return firstLine
    .replace(/^#+\s*/, "")
    .replace(/^\?\s*/, "")
    .replace(/\$+/g, "")
    .replace(/[*_`]/g, "")
    .replace(/\\[a-zA-Z]+/g, "")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function buildSections(blocks: LessonBlock[]): Section[] {
  let questionNumber = 0
  return blocks.map((block, index) => {
    const isQuestion = block.type !== "content"
    if (isQuestion) questionNumber += 1
    const title = block.title ? plainLabel(block.title) : ""
    const fallback =
      block.type === "content"
        ? plainLabel(block.markdown) || "Reading"
        : `Question ${questionNumber}`
    return {
      id: `section-${index + 1}`,
      label: title || fallback,
      isQuestion,
    }
  })
}

function sectionStatus(
  block: LessonBlock,
  index: number,
  state: LessonBlockState
): SectionStatus {
  if (block.type === "content") return "read"
  if (block.type === "reveal") {
    return (state.revealMap[index] ?? 0) > 0 ? "revealed" : "todo"
  }
  const misses = state.metaMap[index]?.misses ?? 0
  const correct =
    block.type === "input"
      ? state.inputMap[index] === "correct"
      : state.mcqMap[index]?.submitted === true &&
        state.mcqMap[index]?.selected === block.correctIndex
  if (correct) return "correct"
  if (misses > 0) return "missed"
  return "todo"
}

const STATUS_LABEL: Record<SectionStatus, string> = {
  read: "",
  todo: "Not answered yet",
  correct: "Answered correctly",
  missed: "Needs another look",
  revealed: "Solution opened",
}

function StatusMark({ status }: { status: SectionStatus }) {
  const base = "flex size-5 shrink-0 items-center justify-center rounded-full"
  if (status === "read") {
    return (
      <span className={base} aria-hidden>
        <span className="size-1.5 rounded-full bg-current opacity-50" />
      </span>
    )
  }
  if (status === "correct") {
    return (
      <span className={cn(base, "bg-success text-success-foreground")}>
        <Check className="size-3" strokeWidth={3.5} aria-hidden />
      </span>
    )
  }
  if (status === "missed") {
    return (
      <span className={cn(base, "bg-warning text-warning-foreground")}>
        <X className="size-3" strokeWidth={3.5} aria-hidden />
      </span>
    )
  }
  if (status === "revealed") {
    return (
      <span className={cn(base, "border-2 border-brand bg-brand-soft")}>
        <span className="size-1.5 rounded-full bg-brand" />
      </span>
    )
  }
  return <span className={cn(base, "border-2 border-border-strong bg-card")} />
}

function SectionOutline({
  sections,
  statuses,
  activeIndex,
  onJump,
}: {
  sections: Section[]
  statuses: SectionStatus[]
  activeIndex: number
  onJump: (index: number) => void
}) {
  return (
    <ol className="space-y-0.5">
      {sections.map((section, index) => {
        const status = statuses[index]
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={index === activeIndex ? "location" : undefined}
              aria-label={
                STATUS_LABEL[status]
                  ? `${section.label}, ${STATUS_LABEL[status]}`
                  : undefined
              }
              onClick={(event) => {
                event.preventDefault()
                onJump(index)
              }}
              className={cn(
                "flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-sm leading-snug font-semibold text-muted-foreground transition-colors duration-150 outline-none hover:bg-muted hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/30",
                "aria-[current=location]:bg-brand-soft aria-[current=location]:text-brand-edge",
                !section.isQuestion && "font-medium"
              )}
            >
              <StatusMark status={status} />
              <span className="line-clamp-2 min-w-0 flex-1">
                {section.label}
              </span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
}

/**
 * A TakeAway lesson for students: every section on one scrolling page so it
 * can be skimmed, with a sticky outline of sections (a sheet on phones) that
 * shows where you are and which questions are done.
 */
export function TakeawayLesson({
  blocks,
  lessonId,
  title,
  backHref,
  backLabel,
}: {
  blocks: LessonBlock[]
  lessonId: string
  title: string
  backHref: string
  backLabel: string
}) {
  const sound = useGameSound("player")
  const state = useLessonBlockState({
    onResult: (correct) => sound.play(correct ? "correct" : "wrong"),
  })
  const sections = useMemo(() => buildSections(blocks), [blocks])
  const statuses = blocks.map((block, index) =>
    sectionStatus(block, index, state)
  )
  const questionIndexes = blocks.flatMap((block, index) =>
    block.type === "mcq" || block.type === "input" ? [index] : []
  )
  const doneCount = questionIndexes.filter((index) =>
    isBlockDone(blocks[index], index, state)
  ).length
  const allDone =
    questionIndexes.length > 0 && doneCount === questionIndexes.length
  const firstOpen = questionIndexes.find(
    (index) => !isBlockDone(blocks[index], index, state)
  )
  const { firstTry } = countFirstTryCorrect(blocks, state)

  const [activeIndex, setActiveIndex] = useState(0)
  const [outlineOpen, setOutlineOpen] = useState(false)
  const sectionRefs = useRef<(HTMLElement | null)[]>([])

  // Highlight the section crossing a band near the top of the viewport.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const visible = new Set<number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number((entry.target as HTMLElement).dataset.section)
          if (entry.isIntersecting) visible.add(index)
          else visible.delete(index)
        }
        if (visible.size > 0) setActiveIndex(Math.min(...visible))
      },
      { rootMargin: "-20% 0px -65% 0px" }
    )
    for (const el of sectionRefs.current) if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [blocks.length])

  const jumpTo = useCallback((index: number) => {
    const el = sectionRefs.current[index]
    if (!el) return
    setOutlineOpen(false)
    setActiveIndex(index)
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth"
    el.scrollIntoView({ behavior, block: "start" })
    // Cards above may mount while scrolling and push the target down;
    // settle on it once more after they have.
    window.setTimeout(() => el.scrollIntoView({ block: "start" }), 450)
    window.history.replaceState(null, "", `#${el.id}`)
  }, [])

  const nextAfter = (index: number) =>
    index + 1 < blocks.length ? () => jumpTo(index + 1) : undefined

  const outline = (
    <SectionOutline
      sections={sections}
      statuses={statuses}
      activeIndex={activeIndex}
      onJump={jumpTo}
    />
  )

  return (
    <div className="pattern-dots min-h-svh">
      <header className="sticky top-0 z-30 border-b-2 border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:gap-4 sm:px-6">
          <Link
            href={backHref}
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2 max-w-[40%] shrink-0 text-muted-foreground"
            )}
          >
            <ArrowLeft aria-hidden />
            <span className="truncate">{backLabel}</span>
          </Link>
          {questionIndexes.length > 0 ? (
            <>
              <ProgressBar
                value={doneCount}
                max={questionIndexes.length}
                label={`${doneCount} of ${questionIndexes.length} questions done`}
                className="min-w-16 flex-1"
              />
              <span className="shrink-0 text-sm font-extrabold text-muted-foreground tabular-nums">
                {doneCount}/{questionIndexes.length}
              </span>
            </>
          ) : (
            <span className="flex-1" />
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setOutlineOpen(true)}
          >
            <ListTree aria-hidden />
            Sections
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-pressed={sound.enabled}
            aria-label={sound.enabled ? "Mute sounds" : "Turn on sounds"}
            title={sound.enabled ? "Mute sounds" : "Turn on sounds"}
            className="shrink-0 text-muted-foreground"
            onClick={sound.toggle}
          >
            {sound.enabled ? <Volume2 /> : <VolumeX />}
          </Button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 pb-24 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_12rem]">
        <aside className="hidden lg:block">
          <nav
            aria-label="Sections"
            className="sticky top-24 max-h-[calc(100svh-7.5rem)] overflow-y-auto overscroll-contain pr-1"
          >
            <p className="mb-2 px-2.5 text-sm font-extrabold">Sections</p>
            {outline}
          </nav>
        </aside>

        <main className="mx-auto w-full max-w-3xl min-w-0 space-y-6">
          <div className="space-y-2 pb-2">
            <h1 className="text-3xl leading-tight font-extrabold tracking-[-0.03em] text-balance sm:text-4xl">
              {title}
            </h1>
            <p className="text-sm font-semibold text-muted-foreground">
              {questionIndexes.length > 0
                ? `${questionIndexes.length} ${questionIndexes.length === 1 ? "question" : "questions"} in ${blocks.length} ${blocks.length === 1 ? "section" : "sections"}`
                : `${blocks.length} ${blocks.length === 1 ? "section" : "sections"}`}
            </p>
          </div>

          {blocks.map((block, index) => (
            <section
              key={`${block.type}-${index}`}
              id={sections[index].id}
              data-section={index}
              aria-label={sections[index].label}
              ref={(el) => {
                sectionRefs.current[index] = el
              }}
              className="scroll-mt-24"
            >
              <LazyLessonCard estimatedHeight={ESTIMATED_HEIGHT[block.type]}>
                <LessonBlockCard
                  block={block}
                  index={index}
                  lessonId={lessonId}
                  state={state}
                  onContinue={
                    block.type === "mcq" || block.type === "input"
                      ? nextAfter(index)
                      : undefined
                  }
                />
              </LazyLessonCard>
            </section>
          ))}

          {questionIndexes.length > 0 ? (
            <section
              aria-live="polite"
              data-feedback={allDone ? "correct" : undefined}
              className="feedback-frame flex flex-col items-start gap-4 p-6 sm:p-8"
            >
              {allDone ? (
                <>
                  <Confetti />
                  <h2 className="text-2xl font-extrabold tracking-[-0.02em]">
                    Lesson complete
                  </h2>
                  <p className="text-muted-foreground">
                    You got {firstTry} of {questionIndexes.length}{" "}
                    {questionIndexes.length === 1 ? "question" : "questions"}{" "}
                    right on the first try.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={backHref}
                      className={buttonVariants({
                        variant: "success",
                        size: "lg",
                      })}
                    >
                      Back to {backLabel}
                    </Link>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => {
                        state.reset()
                        jumpTo(0)
                      }}
                    >
                      Start over
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-extrabold tracking-[-0.02em]">
                    {questionIndexes.length - doneCount} of{" "}
                    {questionIndexes.length}{" "}
                    {questionIndexes.length === 1 ? "question" : "questions"}{" "}
                    left
                  </h2>
                  <p className="text-muted-foreground">
                    Answer them all to finish this lesson.
                  </p>
                  {firstOpen != null ? (
                    <Button
                      type="button"
                      size="lg"
                      onClick={() => jumpTo(firstOpen)}
                    >
                      Next unanswered question
                    </Button>
                  ) : null}
                </>
              )}
            </section>
          ) : null}
        </main>
      </div>

      <Dialog open={outlineOpen} onOpenChange={setOutlineOpen}>
        <DialogContent className="max-h-[80svh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Sections</DialogTitle>
          </DialogHeader>
          <nav aria-label="Sections">{outline}</nav>
        </DialogContent>
      </Dialog>
    </div>
  )
}
