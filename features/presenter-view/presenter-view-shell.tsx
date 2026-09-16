"use client";

import { useEffect, useRef, useState } from "react";

import type { RevealSlideModel } from "@/features/decks/slide-timeline";
import { GridSlideThumbnail } from "@/features/slides/grid-slide-thumbnail";
import type { DeckLiveControls } from "@/features/slides/deck-reveal-presenter";
import { LiveTab } from "@/features/presenter-view/live-tab";
import {
  formatElapsed,
  usePresenterTimer,
} from "@/features/presenter-view/use-presenter-timer";
import { SpeakerNotesPanel } from "@/features/presenter-view/speaker-notes-panel";
import { UpcomingStrip } from "@/features/presenter-view/upcoming-strip";

export type PresenterViewShellProps = {
  deckTitle: string;
  slides: RevealSlideModel[];
  activeIndex: number;
  onGoToSlide: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onClose?: () => void;
  live?: DeckLiveControls;
};

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable
  );
}

function isButtonTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === "BUTTON" ||
    target.tagName === "A" ||
    target.closest('[role="button"]') !== null
  );
}

export function PresenterViewShell({
  deckTitle,
  slides,
  activeIndex,
  onGoToSlide,
  onPrev,
  onNext,
  onClose,
  live,
}: PresenterViewShellProps) {
  const [tab, setTab] = useState<"notes" | "live">("notes");
  const { elapsedSec, wallClock, isRunning, toggle, restart } =
    usePresenterTimer();

  const onPrevRef = useRef(onPrev);
  const onNextRef = useRef(onNext);
  useEffect(() => {
    onPrevRef.current = onPrev;
    onNextRef.current = onNext;
  }, [onPrev, onNext]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableTarget(e.target)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrevRef.current();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNextRef.current();
      } else if (e.key === " ") {
        // Space on a focused button/link must activate that control
        // natively — otherwise the click is swallowed and the slide
        // advances instead.
        if (isButtonTarget(e.target)) return;
        e.preventDefault();
        onNextRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const numSlides = slides.length;
  const clampedIndex =
    numSlides === 0 ? 0 : Math.min(Math.max(0, activeIndex), numSlides - 1);
  const current = numSlides === 0 ? null : slides[clampedIndex] ?? null;

  const handleClose = () => {
    if (onClose) {
      onClose();
      return;
    }
    try {
      window.close();
    } catch {
      // Popup may block window.close() — no-op.
    }
  };

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="flex shrink-0 items-center justify-between gap-3 bg-neutral-950 px-4 py-2.5 text-white">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{deckTitle}</p>
          <p className="text-xs text-white/60 tabular-nums">
            Slide {numSlides === 0 ? 0 : clampedIndex + 1} / {numSlides}
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm tabular-nums">
          <span aria-label="Wall clock">{wallClock}</span>
          <span aria-label="Elapsed time">{formatElapsed(elapsedSec)}</span>
          <button
            type="button"
            aria-label={isRunning ? "Pause timer" : "Resume timer"}
            title={isRunning ? "Pause timer" : "Resume timer"}
            onClick={toggle}
            className="rounded-md px-2 py-1 text-sm hover:bg-white/10"
          >
            {isRunning ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            aria-label="Restart timer"
            title="Restart timer"
            onClick={restart}
            className="rounded-md px-2 py-1 text-sm hover:bg-white/10"
          >
            ↺
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Disabled buttons don't fire hover/focus, so the reason lives on
              the wrapping span where the title tooltip is reachable. */}
          {live?.isActive ? (
            <button
              type="button"
              aria-label="End Live"
              onClick={() => void live.onEndLive()}
              className="rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium hover:bg-white/20"
            >
              End Live
            </button>
          ) : (
            <span title="Available after live wiring">
              <button
                type="button"
                disabled
                aria-label="End Live (available after live wiring)"
                className="rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium opacity-50"
              >
                End Live
              </button>
            </span>
          )}
          <button
            type="button"
            aria-label="Close presenter view"
            title="Close presenter view"
            onClick={handleClose}
            className="rounded-md px-2 py-1 text-sm hover:bg-white/10"
          >
            ✕
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-4 p-4 lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="min-h-0 flex-1">
            {current ? (
              <GridSlideThumbnail slide={current} index={clampedIndex} />
            ) : (
              <p className="text-sm text-muted-foreground">
                This deck has no slides yet.
              </p>
            )}
          </div>
          <UpcomingStrip
            slides={slides}
            activeIndex={clampedIndex}
            onGoToSlide={onGoToSlide}
          />
        </div>

        <aside className="flex w-full shrink-0 flex-col rounded-xl border border-border bg-card p-4 lg:w-80">
          <div role="tablist" aria-label="Presenter tabs" className="flex gap-1">
            <button
              type="button"
              role="tab"
              id="presenter-tab-notes"
              aria-controls="presenter-tabpanel"
              aria-selected={tab === "notes"}
              onClick={() => setTab("notes")}
              className={
                tab === "notes"
                  ? "rounded-md bg-muted px-3 py-1.5 text-sm font-medium"
                  : "rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted/60"
              }
            >
              Notes
            </button>
            <button
              type="button"
              role="tab"
              id="presenter-tab-live"
              aria-controls="presenter-tabpanel"
              aria-selected={tab === "live"}
              onClick={() => setTab("live")}
              className={
                tab === "live"
                  ? "rounded-md bg-muted px-3 py-1.5 text-sm font-medium"
                  : "rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted/60"
              }
            >
              PlayDeck Live
            </button>
          </div>

          <div
            id="presenter-tabpanel"
            role="tabpanel"
            aria-labelledby={
              tab === "notes" ? "presenter-tab-notes" : "presenter-tab-live"
            }
            className="mt-4 min-h-0 flex-1 overflow-auto"
          >
            {tab === "notes" ? (
              <SpeakerNotesPanel notes={current?.notes ?? null} />
            ) : live ? (
              <LiveTab
                live={live}
                slides={slides}
                activeIndex={clampedIndex}
                onGoToSlide={onGoToSlide}
              />
            ) : (
              <p className="text-sm text-muted-foreground">
                Live controls arrive in Phase 5. Use the audience window for
                now.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
