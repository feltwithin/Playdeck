"use client"

import { cn } from "@/design-system"
import type { ParsedSlide } from "@/features/decks/slide-markdown-document"
import { tryParseCodeFromSlideBody } from "@/features/decks/parse-slide-code"
import { parseQuestionSlideBody } from "@/features/decks/parse-slide-question"
import { tryParsePollFromSlideBody } from "@/features/decks/parse-slide-poll"

type Props = {
  slides: ParsedSlide[]
  activeIndex: number
  onSelect: (index: number) => void
  onAddSlide: () => void
  className?: string
}

function detectKind(slide: ParsedSlide): string | null {
  const title = slide.title.trim().toLowerCase()
  if (title.startsWith("battle royale")) return "Battle"
  const q = parseQuestionSlideBody({ slideTitle: slide.title, body: slide.body })
  if (q.kind === "question" || q.kind === "invalid-question") return "MCQ"
  if (tryParseCodeFromSlideBody(slide.body)) return "Code"
  if (tryParsePollFromSlideBody(slide.body)) return "Poll"
  if (title.startsWith("question")) return "MCQ"
  if (title.startsWith("poll")) return "Poll"
  return null
}

function previewLines(slide: ParsedSlide): string[] {
  const lines = slide.body
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l !== "" && l !== "---")
    .slice(0, 3)
  return lines
}

export function DeckSlideOutlinePanel({
  slides,
  activeIndex,
  onSelect,
  onAddSlide,
  className,
}: Props) {
  return (
    <div className={cn("flex min-h-0 flex-col bg-[#ececea]/60", className)}>
      <div className="flex shrink-0 items-center justify-between px-3 pt-3 pb-2">
        <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
          Slides · {slides.length}
        </p>
        <button
          type="button"
          onClick={onAddSlide}
          className="rounded-md px-1.5 py-0.5 text-[12px] font-medium text-neutral-500 hover:bg-black/5 hover:text-neutral-800"
          aria-label="Add slide"
          title="Add slide"
        >
          +
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {slides.length === 0 ? (
          <div className="rounded-lg border border-dashed border-black/10 bg-white/60 p-3 text-[12px] text-neutral-500">
            No slides yet. Type `# Title` to start.
          </div>
        ) : (
          <ol className="flex flex-col gap-1.5">
            {slides.map((s, i) => {
              const kind = detectKind(s)
              const isActive = i === activeIndex
              const title = s.title.trim() || "Untitled"
              const lines = previewLines(s)
              return (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => onSelect(i)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group flex w-full gap-2 rounded-lg border p-2 text-left transition-colors",
                      isActive
                        ? "border-blue-200 bg-white shadow-sm ring-2 ring-blue-100"
                        : "border-black/[0.06] bg-white/70 hover:border-black/10 hover:bg-white",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums",
                        isActive
                          ? "bg-blue-100 text-blue-700"
                          : "bg-black/[0.06] text-neutral-500",
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-[12.5px] font-semibold text-neutral-800">
                          {title}
                        </span>
                        {kind ? (
                          <span className="shrink-0 rounded-full bg-black/[0.05] px-1.5 py-px text-[10px] font-medium text-neutral-600">
                            {kind}
                          </span>
                        ) : null}
                      </span>
                      {lines.length > 0 ? (
                        <span className="mt-1 line-clamp-3 block text-[11px] leading-snug text-neutral-500">
                          {lines.join(" · ")}
                        </span>
                      ) : (
                        <span className="mt-1 block text-[11px] text-neutral-400 italic">
                          Empty slide
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </div>
  )
}
