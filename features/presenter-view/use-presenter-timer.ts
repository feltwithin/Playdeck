"use client";

import { useCallback, useEffect, useState } from "react";

export function formatElapsed(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

export function formatWallClock(d: Date): string {
  const hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");
  const meridiem = hours >= 12 ? "pm" : "am";
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${h12}:${minutes}${meridiem}`;
}

export function usePresenterTimer() {
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  // Null until mounted: server/client clocks differ, so rendering a Date
  // during SSR would cause a hydration mismatch.
  const [now, setNow] = useState<Date | null>(null);

  // Wall clock always ticks, independent of pause state.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync external wall clock into state on mount (avoids SSR hydration mismatch)
    setNow(new Date());
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Elapsed only accrues while running.
  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning]);

  const pause = useCallback(() => setIsRunning(false), []);
  const resume = useCallback(() => setIsRunning(true), []);
  const toggle = useCallback(() => setIsRunning((r) => !r), []);
  const restart = useCallback(() => {
    setElapsedSec(0);
    setNow(new Date());
    setIsRunning(true);
  }, []);

  return {
    elapsedSec,
    wallClock: now ? formatWallClock(now) : "--:--",
    isRunning,
    pause,
    resume,
    toggle,
    restart,
  };
}
