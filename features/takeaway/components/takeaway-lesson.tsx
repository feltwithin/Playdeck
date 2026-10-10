"use client"

import Link from "next/link"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowLeft,
  Check,
  ListTree,
  Volume2,
  VolumeX,
} from "@react-zero-ui/icon-sprite"

import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"
import { Confetti } from "@/features/feedback/confetti"
import { useSound } from "@/features/feedback/sound"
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
              "h-0.5 w-4 rounded-full bg-white/70 transition-[width,background-color] duration-200 ease-(--ease-out)",
              statuses[index] === "correct" && "bg-success",
              statuses[index] === "missed" && "bg-warning",
              index === activeIndex && "w-6",
              index === activeIndex &&
                statuses[index] !== "correct" &&
                statuses[index] !== "missed" &&
                "bg-white"
            )}
          />
        ))}
      </button>
      <div
        id="lesson-contents"
        data-open={open}
        className="glass-panel absolute top-1/2 left-full ml-1 max-h-[75svh] w-72 origin-left -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl p-5 transition-[opacity,scale,visibility] duration-150 ease-(--ease-out) data-[open=false]:invisible data-[open=false]:scale-[0.97] data-[open=false]:opacity-0"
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
 * Ties the controls row to the scroll: it slides up and fades as you scroll
 * down, and back in as you scroll up, stopping wherever the scroll stops.
 */
function useScrollLinkedControls() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const SPAN = 72 // px of scrolling for a full hide or reveal
    let progress = 0 // 0 = shown, 1 = hidden
    let lastY = window.scrollY

    const apply = () => {
      const el = ref.current
      if (!el) return
      el.style.opacity = String(1 - progress)
      el.style.transform = `translateY(${-progress * 12}px)`
      el.style.visibility = progress >= 1 ? "hidden" : "visible"
    }
    const onScroll = () => {
      const y = Math.max(0, window.scrollY)
      progress += (y - lastY) / SPAN
      lastY = y
      // Always fully shown at the very top of the page.
      progress = Math.min(Math.max(progress, 0), Math.min(1, y / SPAN))
      apply()
    }
    // Keyboard users tabbing to a hidden control should get it back.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return
      progress = 0
      apply()
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  return ref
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
  const sound = useSound("player")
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
  const controlsRef = useScrollLinkedControls()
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
    <div className="live-frost min-h-svh">
      <ClearSkyBackground />
      {/* Same column as StudentTakeawayShell's header, so the controls sit on the page grid. */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30">
        <div
          ref={controlsRef}
          className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5"
        >
          <Link
            href={backHref}
            aria-label={`Back to ${backLabel}`}
            title={`Back to ${backLabel}`}
            className="frost-chip pointer-events-auto inline-flex h-10 items-center gap-1.5 rounded-full pr-4 pl-3 text-sm font-semibold text-[#1c2740] transition-colors duration-150 outline-none hover:bg-white/85 focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back
          </Link>
          <div className="pointer-events-auto flex gap-2">
            <button
              type="button"
              aria-label="Contents"
              title="Contents"
              className="frost-chip flex size-10 items-center justify-center rounded-full transition-colors duration-150 outline-none hover:bg-white/85 focus-visible:ring-4 focus-visible:ring-white/60 lg:hidden"
              onClick={() => setOutlineOpen(true)}
            >
              <ListTree className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              aria-pressed={sound.enabled}
              aria-label={sound.enabled ? "Mute sounds" : "Turn on sounds"}
              title={sound.enabled ? "Mute sounds" : "Turn on sounds"}
              className="frost-chip flex size-10 items-center justify-center rounded-full transition-colors duration-150 outline-none hover:bg-white/85 focus-visible:ring-4 focus-visible:ring-white/60"
              onClick={sound.toggle}
            >
              {sound.enabled ? (
                <Volume2 className="size-5" aria-hidden />
              ) : (
                <VolumeX className="size-5" aria-hidden />
              )}
            </button>
          </div>
        </div>
      </div>

      <ContentsRail
        sections={sections}
        statuses={statuses}
        activeIndex={activeIndex}
        onJump={jumpTo}
      />

      <div className="px-4 pt-24 pb-24 sm:px-6">
        <main className="mx-auto w-full max-w-3xl min-w-0 space-y-6">
          <div className="space-y-2 pb-2">
            <h1 className="font-display text-[2.25rem] leading-[1.05] font-medium tracking-[-0.02em] text-balance text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-5xl">
              {title}
            </h1>
            <p className="text-sm font-semibold text-white/85 [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]">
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
