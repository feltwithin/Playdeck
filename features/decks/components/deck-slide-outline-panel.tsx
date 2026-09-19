"use client"

import { cn } from "@/design-system"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { GridSlideThumbnail } from "@/features/slides/grid-slide-thumbnail"

type Props = {
  slides: RevealSlideModel[]
  activeIndex: number
  onSelect: (index: number) => void
  className?: string
}

// Windowing for large decks: full-fidelity thumbnails only render near the
// active slide; distant slides get a cheap placeholder with the same layout
// footprint. Small decks render everything (no behavior change).
const WINDOW_THRESHOLD = 30
const WINDOW_RADIUS = 12

export function DeckSlideOutlinePanel({
  slides,
  activeIndex,
  onSelect,
  className,
}: Props) {
  return (
    <div className={cn("flex min-h-0 flex-col bg-[#ececea]/60", className)}>
      <div className="flex shrink-0 items-center justify-between px-3 pt-3 pb-2">
        <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
          Slides
        </p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {slides.length === 0 ? (
          <div className="rounded-lg border border-dashed border-black/10 bg-white/60 p-3 text-[12px] text-neutral-500">
            No slides yet. Type `# Title` to start.
          </div>
        ) : (
          <ol className="flex flex-col gap-2">
            {slides.map((slide, i) => {
              const isActive = i === activeIndex
              const title = slide.title.trim() || "Untitled"
              const renderThumb =
                slides.length <= WINDOW_THRESHOLD ||
                Math.abs(i - activeIndex) <= WINDOW_RADIUS
              return (
                <li key={i} className="relative">
                  <button
                    type="button"
                    onClick={() => onSelect(i)}
                    aria-current={isActive ? "true" : undefined}
                    aria-label={`Slide ${i + 1}: ${title}`}
                    className={cn(
                      "group relative w-full overflow-hidden rounded-lg border text-left transition-colors",
                      isActive
                        ? "border-blue-200 shadow-sm ring-2 ring-blue-100"
                        : "border-black/6 hover:border-black/10",
                    )}
                  >
                    {renderThumb ? (
                      <GridSlideThumbnail slide={slide} index={i} />
                    ) : (
                      <div
                        className="flex w-full flex-col justify-center gap-1 rounded-md border border-border bg-background px-3 py-4"
                        style={{ aspectRatio: "16 / 9" }}
                        aria-hidden
                      >
                        <span className="truncate text-[12px] font-medium text-neutral-700">
                          {title}
                        </span>
                        <span className="truncate text-[11px] text-neutral-400">
                          Slide {i + 1}
                        </span>
                      </div>
                    )}
                    <span
                      className={cn(
                        "absolute top-1.5 left-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums shadow-sm",
                        isActive
                          ? "bg-blue-100 text-blue-700"
                          : "bg-black/55 text-white",
                      )}
                    >
                      {i + 1}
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
