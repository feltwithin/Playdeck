"use client";

import type { RevealSlideModel } from "@/features/decks/slide-timeline";
import { GridSlideThumbnail } from "@/features/slides/grid-slide-thumbnail";

type UpcomingStripProps = {
  slides: RevealSlideModel[];
  activeIndex: number;
  onGoToSlide: (index: number) => void;
};

const UPCOMING_COUNT = 4;

export function UpcomingStrip({
  slides,
  activeIndex,
  onGoToSlide,
}: UpcomingStripProps) {
  // Empty deck: the shell already renders a "no slides yet" message, so the
  // strip stays out of the way instead of claiming it's the last slide.
  if (slides.length === 0) return null;

  const upcoming: Array<{ slide: RevealSlideModel; index: number }> = [];
  for (
    let i = activeIndex + 1;
    i < slides.length && upcoming.length < UPCOMING_COUNT;
    i += 1
  ) {
    const slide = slides[i];
    if (slide) upcoming.push({ slide, index: i });
  }

  if (upcoming.length === 0) {
    return (
      <p className="text-xs text-muted-foreground">
        You&apos;re on the last slide
      </p>
    );
  }

  return (
    <div
      role="group"
      className="flex gap-3 overflow-x-auto pb-1"
      aria-label="Upcoming slides"
    >
      {upcoming.map(({ slide, index }) => (
        <button
          key={index}
          type="button"
          aria-label={`Go to slide ${index + 1}`}
          onClick={() => onGoToSlide(index)}
          className="w-40 shrink-0 rounded-lg text-left outline-none transition ring-offset-background focus-visible:ring-2 focus-visible:ring-ring/40 hover:opacity-90"
        >
          <GridSlideThumbnail slide={slide} index={index} />
          <span className="mt-1 block truncate text-xs text-muted-foreground tabular-nums">
            {index + 1} · {slide.title.trim() || "Untitled"}
          </span>
        </button>
      ))}
    </div>
  );
}
