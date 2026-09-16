import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { RevealSlideModel } from "@/features/decks/slide-timeline";
import type { DeckLiveControls } from "@/features/slides/deck-reveal-presenter";
import { PresenterViewShell } from "./presenter-view-shell";

const baseSlide: RevealSlideModel = {
  title: "",
  html: "",
  importedImage: null,
  poll: null,
  question: null,
  code: null,
  interactiveError: null,
  notes: null,
};

function makeSlides(): RevealSlideModel[] {
  return [
    { ...baseSlide, title: "One", html: "<h1>One</h1>", notes: "Secret one" },
    { ...baseSlide, title: "Two", html: "<h1>Two</h1>", notes: "Secret two" },
    { ...baseSlide, title: "Three", html: "<h1>Three</h1>", notes: null },
    { ...baseSlide, title: "Four", html: "<h1>Four</h1>", notes: "Secret four" },
    { ...baseSlide, title: "Five", html: "<h1>Five</h1>", notes: null },
  ];
}

function renderShell(overrides?: Partial<Parameters<typeof PresenterViewShell>[0]>) {
  const onGoToSlide = vi.fn();
  const onPrev = vi.fn();
  const onNext = vi.fn();
  const props = {
    deckTitle: "Demo deck",
    slides: makeSlides(),
    activeIndex: 0,
    onGoToSlide,
    onPrev,
    onNext,
    ...overrides,
  };
  const utils = render(<PresenterViewShell {...props} />);
  return { ...utils, onGoToSlide, onPrev, onNext };
}

describe("PresenterViewShell", () => {
  it("renders current slide, slide count, timer, and notes", () => {
    renderShell();
    expect(screen.getByText("Demo deck")).toBeInTheDocument();
    expect(screen.getByText("Slide 1 / 5")).toBeInTheDocument();
    // Current slide preview
    expect(screen.getByRole("heading", { level: 1, name: "One" })).toBeInTheDocument();
    // Notes tab content
    expect(screen.getByText("Secret one")).toBeInTheDocument();
    // Timer elapsed starts at 00:00
    expect(screen.getByText("00:00")).toBeInTheDocument();
    // End Live exists but disabled until Phase 5
    const endLive = screen.getByRole("button", { name: /end live/i });
    expect(endLive).toBeDisabled();
  });

  it("filmstrip click calls onGoToSlide with correct index", () => {
    const { onGoToSlide } = renderShell();
    // Upcoming strip shows next slides; click slide 3 (index 2)
    const btn = screen.getByRole("button", { name: /go to slide 3/i });
    fireEvent.click(btn);
    expect(onGoToSlide).toHaveBeenCalledTimes(1);
    expect(onGoToSlide).toHaveBeenCalledWith(2);
  });

  it("notes font-size controls adjust size", () => {
    renderShell();
    const notes = screen.getByText("Secret one");
    expect(notes).toHaveStyle({ fontSize: "18px" });

    fireEvent.click(screen.getByRole("button", { name: /increase notes font size/i }));
    expect(notes).toHaveStyle({ fontSize: "20px" });

    fireEvent.click(screen.getByRole("button", { name: /decrease notes font size/i }));
    expect(notes).toHaveStyle({ fontSize: "18px" });
  });

  it("pause button toggles to resume", () => {
    renderShell();
    fireEvent.click(screen.getByRole("button", { name: /pause timer/i }));
    expect(
      screen.getByRole("button", { name: /resume timer/i }),
    ).toBeInTheDocument();
  });

  it("clamps out-of-bounds activeIndex", () => {
    renderShell({ activeIndex: 99 });
    expect(screen.getByText("Slide 5 / 5")).toBeInTheDocument();
  });

  it("empty deck shows empty state without filmstrip copy", () => {
    renderShell({ slides: [], activeIndex: 0 });
    expect(screen.getByText("Slide 0 / 0")).toBeInTheDocument();
    expect(screen.getByText(/no slides yet/i)).toBeInTheDocument();
    expect(screen.queryByText(/last slide/i)).not.toBeInTheDocument();
  });

  it("Live tab panel is labelled by the active tab", () => {
    renderShell();
    fireEvent.click(screen.getByRole("tab", { name: /playdeck live/i }));
    expect(screen.getByRole("tabpanel")).toHaveAttribute(
      "aria-labelledby",
      "presenter-tab-live",
    );
  });

  it("shows empty notes state with ::: notes hint", () => {
    renderShell({ activeIndex: 2 });
    expect(screen.getByText(/no speaker notes/i)).toBeInTheDocument();
    expect(screen.getAllByText(/::: notes/i).length).toBeGreaterThan(0);
  });

  it("Live tab shows Phase 5 placeholder", () => {
    renderShell();
    fireEvent.click(screen.getByRole("tab", { name: /playdeck live/i }));
    expect(screen.getByText(/live controls/i)).toBeInTheDocument();
  });

  it("header End Live enabled + wired when live is active", () => {
    const onEndLive = vi.fn();
    const live: DeckLiveControls = {
      isActive: true,
      joinCode: "ABCD",
      onGoLive: vi.fn(),
      onEndLive,
      liveSession: null,
    };
    renderShell({ live });
    const endLive = screen.getByRole("button", { name: /^end live$/i });
    expect(endLive).toBeEnabled();
    fireEvent.click(endLive);
    expect(onEndLive).toHaveBeenCalledTimes(1);
  });

  it("Live tab renders LiveTab when live provided", () => {
    const live: DeckLiveControls = {
      isActive: false,
      joinCode: null,
      onGoLive: vi.fn(),
      onEndLive: vi.fn(),
      liveSession: null,
    };
    renderShell({ live });
    fireEvent.click(screen.getByRole("tab", { name: /playdeck live/i }));
    expect(
      screen.getByRole("button", { name: /go live/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/live controls arrive/i)).not.toBeInTheDocument();
  });

  it("keyboard ArrowRight/Space calls onNext, ArrowLeft calls onPrev", () => {
    const { onNext, onPrev } = renderShell();
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(onNext).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(window, { key: " " });
    expect(onNext).toHaveBeenCalledTimes(2);
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(onPrev).toHaveBeenCalledTimes(1);
  });

  it("Space on a focused button activates it instead of advancing", () => {
    const { onNext } = renderShell();
    const pauseBtn = screen.getByRole("button", { name: /pause timer/i });

    fireEvent.keyDown(pauseBtn, { key: " " });
    expect(onNext).not.toHaveBeenCalled();

    // Arrows still navigate with a button focused.
    fireEvent.keyDown(pauseBtn, { key: "ArrowRight" });
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
