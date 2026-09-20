"use client"

import { useEffect, useRef } from "react"

import { useVirtualizer } from "@tanstack/react-virtual"

import { cn } from "@/design-system"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { GridSlideThumbnail } from "@/features/slides/grid-slide-thumbnail"

type Props = {
  slides: RevealSlideModel[]
  activeIndex: number
  onSelect: (index: number) => void
  className?: string
}

// Only the visible rows (plus a small overscan) mount, so long decks render
// real scaled slides — never click-to-load text placeholders. Items are
// measured after paint, so the estimate only needs to be close.
const OVERSCAN = 4
const ROW_GAP = 8
const ROW_HEIGHT_ESTIMATE = 155

export function DeckSlideOutlinePanel({
  slides,
  activeIndex,
  onSelect,
  className,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const rowVirtualizer = useVirtualizer({
    count: slides.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_HEIGHT_ESTIMATE,
    overscan: OVERSCAN,
    gap: ROW_GAP,
  })

  // Google Slides behavior: the outline follows the active slide, whether it
  // moved from an editor cursor change, preview navigation, or a click.
  useEffect(() => {
    if (slides.length === 0) return
    rowVirtualizer.scrollToIndex(Math.min(activeIndex, slides.length - 1), {
      align: "auto",
    })
  }, [activeIndex, rowVirtualizer, slides.length])

  const virtualRows = rowVirtualizer.getVirtualItems()

  return (
    <div className={cn("flex min-h-0 flex-col bg-[#ececea]/60", className)}>
      <div className="flex shrink-0 items-center justify-between px-3 pt-3 pb-2">
        <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
          Slides
        </p>
      </div>
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {slides.length === 0 ? (
          <div className="rounded-lg border border-dashed border-black/10 bg-white/60 p-3 text-[12px] text-neutral-500">
            No slides yet. Type `# Title` to start.
          </div>
        ) : (
          <div
            role="list"
            aria-label="Slides"
            className="relative w-full"
            style={{ height: rowVirtualizer.getTotalSize() }}
          >
            {virtualRows.map((virtualRow) => {
              const i = virtualRow.index
              const slide = slides[i]
              if (!slide) return null
              const isActive = i === activeIndex
              const label =
                slide.label.trim() !== "" ? slide.label : `Slide ${i + 1}`
              return (
                <div
                  key={virtualRow.key}
                  ref={rowVirtualizer.measureElement}
                  data-index={virtualRow.index}
                  role="listitem"
                  aria-setsize={slides.length}
                  aria-posinset={i + 1}
                  className="absolute top-0 left-0 w-full"
                  style={{
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(i)}
                    aria-current={isActive ? "true" : undefined}
                    aria-label={`Slide ${i + 1}: ${label}`}
                    className={cn(
                      "group relative w-full overflow-hidden rounded-lg border text-left transition-colors",
                      isActive
                        ? "border-blue-200 shadow-sm ring-2 ring-blue-100"
                        : "border-black/6 hover:border-black/10"
                    )}
                  >
                    <GridSlideThumbnail slide={slide} index={i} />
                    <span
                      className={cn(
                        "absolute top-1.5 left-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums shadow-sm",
                        isActive
                          ? "bg-blue-100 text-blue-700"
                          : "bg-black/55 text-white"
                      )}
                    >
                      {i + 1}
                    </span>
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
