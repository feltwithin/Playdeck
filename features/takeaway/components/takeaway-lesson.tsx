"use client"

import Link from "next/link"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, Check, ListTree, Volume2, VolumeX } from "lucide-react"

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

function ContentsList({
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
              className="flex items-center gap-2 rounded-lg py-1.5 text-[0.9375rem] leading-snug font-medium text-foreground/70 transition-[color,padding] duration-150 ease-(--ease-out) outline-none hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/30 aria-[current=location]:pl-4 aria-[current=location]:font-semibold aria-[current=location]:text-brand-edge"
            >
              <span className="line-clamp-2 min-w-0 flex-1">
                {section.label}
              </span>
              {status === "correct" ? (
                <Check
                  className="size-4 shrink-0 text-success"
                  strokeWidth={3}
                  aria-hidden
                />
              ) : status === "missed" ? (
                <span
                  className="size-2 shrink-0 rounded-full bg-warning"
                  aria-hidden
                />
              ) : null}
            </a>
          </li>
        )
      })}
    </ol>
  )
}

/**
 * Desktop contents: a short dash per section pinned to the left edge. The
 * current section's dash is longer; answered questions turn green or
 * yellow. Hovering or focusing the dashes opens the full list.
 */
function ContentsRail({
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
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)

  const show = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(false), 150)
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  return (
    <div
      className="fixed top-1/2 left-4 z-20 hidden -translate-y-1/2 lg:block xl:left-6"
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onFocus={show}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false)
      }}
    >
      <button
        type="button"
        aria-label="Contents"
        aria-expanded={open}
        aria-controls="lesson-contents"
        onClick={() => setOpen((value) => !value)}
        className="flex flex-col gap-2.5 rounded-xl px-2 py-3 outline-none focus-visible:ring-4 focus-visible:ring-ring/30"
      >
        {sections.map((section, index) => (
          <span
            key={section.id}
            className={cn(
              "h-0.5 w-4 rounded-full bg-border-strong transition-[width,background-color] duration-200 ease-(--ease-out)",
              statuses[index] === "correct" && "bg-success",
              statuses[index] === "missed" && "bg-warning",
              index === activeIndex && "w-6",
              index === activeIndex &&
                statuses[index] !== "correct" &&
                statuses[index] !== "missed" &&
                "bg-foreground"
            )}
          />
        ))}
      </button>
      <div
        id="lesson-contents"
        data-open={open}
        className="absolute top-1/2 left-full ml-1 max-h-[75svh] w-72 origin-left -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card p-5 shadow-lift transition-[opacity,scale,visibility] duration-150 ease-(--ease-out) data-[open=false]:invisible data-[open=false]:scale-[0.97] data-[open=false]:opacity-0"
      >
        <p className="mb-2 text-sm font-extrabold text-muted-foreground">
          Contents
        </p>
        <nav aria-label="Contents">
          <ContentsList
            sections={sections}
            statuses={statuses}
            activeIndex={activeIndex}
            onJump={(index) => {
              setOpen(false)
              onJump(index)
            }}
          />
        </nav>
      </div>
    </div>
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
 * can be skimmed, with a contents rail on the left (a sheet on smaller
 * screens) that shows where you are and which questions are done.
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

  return (
    <div className="pattern-dots min-h-svh">
      <header className="sticky top-0 z-30 border-b-2 border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-3 px-4 sm:gap-4 sm:px-6">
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
          <span className="flex-1" />
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setOutlineOpen(true)}
          >
            <ListTree aria-hidden />
            Contents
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

      <ContentsRail
        sections={sections}
        statuses={statuses}
        activeIndex={activeIndex}
        onJump={jumpTo}
      />

      <div className="px-4 pt-8 pb-24 sm:px-6">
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
            <DialogTitle>Contents</DialogTitle>
          </DialogHeader>
          <nav aria-label="Contents">
            <ContentsList
              sections={sections}
              statuses={statuses}
              activeIndex={activeIndex}
              onJump={jumpTo}
            />
          </nav>
        </DialogContent>
      </Dialog>
    </div>
  )
}
