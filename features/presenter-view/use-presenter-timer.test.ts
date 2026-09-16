import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  formatElapsed,
  formatWallClock,
  usePresenterTimer,
} from "./use-presenter-timer";

describe("formatElapsed", () => {
  it("formats seconds as MM:SS", () => {
    expect(formatElapsed(0)).toBe("00:00");
    expect(formatElapsed(8)).toBe("00:08");
    expect(formatElapsed(65)).toBe("01:05");
  });

  it("formats hours as H:MM:SS", () => {
    expect(formatElapsed(3600)).toBe("1:00:00");
    expect(formatElapsed(3723)).toBe("1:02:03");
  });
});

describe("formatWallClock", () => {
  it("formats like 10:09am", () => {
    // Month/day irrelevant — only hours/minutes/meridiem matter.
    expect(formatWallClock(new Date(2026, 8, 16, 10, 9))).toBe("10:09am");
    expect(formatWallClock(new Date(2026, 8, 16, 0, 5))).toBe("12:05am");
    expect(formatWallClock(new Date(2026, 8, 16, 13, 30))).toBe("1:30pm");
  });
});

describe("usePresenterTimer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 16, 10, 0, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts at 0 and ticks while running", () => {
    const { result } = renderHook(() => usePresenterTimer());
    expect(result.current.elapsedSec).toBe(0);
    expect(result.current.isRunning).toBe(true);

    act(() => {
      vi.advanceTimersByTime(8000);
    });

    expect(result.current.elapsedSec).toBe(8);
    expect(result.current.wallClock).toBe("10:00am");
  });

  it("pause freezes elapsed, resume continues", () => {
    const { result } = renderHook(() => usePresenterTimer());

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.elapsedSec).toBe(5);

    act(() => {
      result.current.pause();
    });
    expect(result.current.isRunning).toBe(false);

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.elapsedSec).toBe(5);

    act(() => {
      result.current.resume();
    });
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.elapsedSec).toBe(7);
  });

  it("restart resets to 0 and resumes", () => {
    const { result } = renderHook(() => usePresenterTimer());

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    act(() => {
      result.current.pause();
    });

    act(() => {
      result.current.restart();
    });

    expect(result.current.elapsedSec).toBe(0);
    expect(result.current.isRunning).toBe(true);

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(result.current.elapsedSec).toBe(3);
  });

  it("wall clock keeps ticking while elapsed is paused", () => {
    vi.setSystemTime(new Date(2026, 8, 16, 10, 0, 50));
    const { result } = renderHook(() => usePresenterTimer());

    act(() => {
      result.current.pause();
    });
    act(() => {
      vi.advanceTimersByTime(20000);
    });

    // Elapsed frozen, wall clock crossed into the next minute.
    expect(result.current.elapsedSec).toBe(0);
    expect(result.current.wallClock).toBe("10:01am");
  });

  it("toggle flips running state", () => {
    const { result } = renderHook(() => usePresenterTimer());

    act(() => {
      result.current.toggle();
    });
    expect(result.current.isRunning).toBe(false);

    act(() => {
      result.current.toggle();
    });
    expect(result.current.isRunning).toBe(true);
  });
});
