"use client"

import { BOLT_PATH, CountUp } from "./xp-pill"

/** `/dojo`'s scoreboard: all the XP the student has ever earned. */
export function TotalXp({ xp }: { xp: number }) {
  return (
    <div
      role="img"
      aria-label={`${xp.toLocaleString()} XP earned`}
      className="flex shrink-0 flex-col items-end text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)]"
    >
      <span className="flex items-center gap-1.5">
        <svg
          viewBox="0 0 24 24"
          className="size-6 text-white drop-shadow-[0_0_10px_rgba(130,180,255,0.9)] sm:size-7"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={BOLT_PATH} />
        </svg>
        <span className="font-display text-[2rem] leading-none font-medium tracking-[-0.02em] tabular-nums sm:text-[2.5rem]">
          <CountUp to={xp} />
        </span>
      </span>
      <span className="mt-1.5 text-[0.6875rem] font-semibold tracking-[0.06em] text-white/75 uppercase">
        XP earned
      </span>
    </div>
  )
}
