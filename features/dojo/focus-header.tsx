"use client"

import Link from "next/link"
import { ArrowLeft, Trophy, Volume2, VolumeX } from "@react-zero-ui/icon-sprite"

import { FrostProgress } from "@/features/slides/frost-stage"

export type FocusInfo = {
  title: string
  /** P(θ ≥ passB), 0..1. */
  pPass: number
  /** The pass threshold, so the bar can show where "passed" sits. */
  passAt: number
  passed: boolean
  /** Replaces the bar's "Progress to passing" label (a focus group's "4 of 9 skills passed"). */
  progressLabel?: string
}

/**
 * The practice header, Alcumus-style: the course and how much of it is
 * passed on the left, the current focus with its progress and "Change focus"
 * on the right. Same frosted chrome as the live follower's header.
 */
export function FocusHeader({
  courseTitle,
  passed,
  total,
  focus,
  reviewLeft = null,
  examPrep = null,
  onChangeFocus,
  leaderboardOpen,
  onToggleLeaderboard,
  soundEnabled,
  onToggleSound,
}: {
  courseTitle: string
  passed: number
  total: number
  focus: FocusInfo | null
  /** Reviews waiting (including this one) while a review is being served. */
  reviewLeft?: number | null
  /** "Midterm prep · 14/32" while an exam-prep item is being served. */
  examPrep?: { exam: string; progress: string } | null
  onChangeFocus: () => void
  /** The leaderboard is showing in place of the stage. */
  leaderboardOpen: boolean
  onToggleLeaderboard: () => void
  soundEnabled: boolean
  onToggleSound: () => void
}) {
  return (
    <header className="relative z-20 shrink-0 px-3 pt-3 pb-2 sm:px-6 sm:pt-4 sm:pb-3">
      <div className="glass-panel flex items-center gap-3 rounded-3xl p-3 sm:gap-5 sm:px-5">
        <Link
          href="/dojo"
          aria-label="Back to Dojo"
          title="Back to Dojo"
          className="frost-chip flex size-9 shrink-0 items-center justify-center rounded-full text-[#1c2740]/70 outline-none hover:text-[#1c2740] focus-visible:ring-4 focus-visible:ring-white/50 active:scale-95"
        >
          <ArrowLeft className="size-4" aria-hidden />
        </Link>

        <div className="hidden min-w-0 flex-1 md:block">
          <div className="flex min-w-0 items-center gap-2.5">
            <h1 className="truncate text-base font-bold tracking-[-0.01em] text-[#1c2740]">
              {courseTitle}
            </h1>
            <div
              className="flex shrink-0 items-center gap-1.5"
              title={`${passed} of ${total} topics passed`}
              aria-label={`${passed} of ${total} topics passed`}
            >
              <span
                aria-hidden
                className={`size-2 rounded-full ${passed >= total && total > 0 ? "bg-[#2c55a0]" : "bg-[#2c55a0]/45"}`}
              />
              <span className="text-sm font-semibold text-[#1c2740]/70 tabular-nums">
                {Math.round((passed / Math.max(total, 1)) * 100)}%
              </span>
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-[1.4]">
          <p className="truncate text-base font-bold tracking-[-0.01em] text-[#1c2740]">
            <span className="font-semibold text-[#1c2740]/60">Focus: </span>
            {focus?.title ?? courseTitle}
          </p>
          <div className="mt-1.5 flex items-center gap-3">
            <FrostProgress
              value={focus ? Math.round(focus.pPass * 100) : 0}
              max={100}
              label={
                focus?.progressLabel ??
                (focus?.passed
                  ? "Topic passed"
                  : `Progress to passing: ${Math.round((focus?.pPass ?? 0) * 100)}%`)
              }
            />
          </div>
        </div>

        {reviewLeft !== null ? (
          <span
            className="frost-chip flex h-9 shrink-0 items-center rounded-full px-3.5 text-sm font-bold whitespace-nowrap text-[#2c55a0]"
            aria-live="polite"
          >
            Review · {reviewLeft} left
          </span>
        ) : null}
        {examPrep !== null ? (
          <span
            className="frost-chip flex h-9 max-w-[16rem] min-w-0 shrink-0 items-center rounded-full px-3.5 text-sm font-bold whitespace-nowrap text-[#2c55a0] tabular-nums"
            title="Problems solved toward your exam"
            aria-live="polite"
          >
            <span className="truncate">{examPrep.exam}</span>
            &nbsp;prep · {examPrep.progress}
          </span>
        ) : null}
        <button
          type="button"
          className="frost-chip flex h-9 shrink-0 items-center rounded-full px-4 text-sm font-bold whitespace-nowrap text-[#1c2740] transition-[background-color,transform] duration-200 ease-(--ease-smooth) outline-none hover:bg-white/80 focus-visible:ring-4 focus-visible:ring-white/50 active:scale-95"
          onClick={onChangeFocus}
        >
          Change focus
        </button>
        <button
          type="button"
          aria-label="Leaderboard"
          aria-pressed={leaderboardOpen}
          title={leaderboardOpen ? "Back to practice" : "Leaderboard"}
          className={`frost-chip flex h-9 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold whitespace-nowrap transition-[background-color,color,transform] duration-200 ease-(--ease-smooth) outline-none focus-visible:ring-4 focus-visible:ring-white/50 active:scale-95 sm:px-4 [&_svg]:size-4 ${leaderboardOpen ? "bg-[#1c2740]! text-white" : "text-[#1c2740] hover:bg-white/80"}`}
          onClick={onToggleLeaderboard}
        >
          <Trophy aria-hidden />
          <span className="hidden sm:inline">Leaderboard</span>
        </button>
        <button
          type="button"
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? "Mute sounds" : "Turn on sounds"}
          title={soundEnabled ? "Mute sounds" : "Turn on sounds"}
          className="frost-chip hidden size-9 shrink-0 items-center justify-center rounded-full text-[#1c2740]/70 transition-[color,transform] duration-150 outline-none hover:text-[#1c2740] focus-visible:ring-4 focus-visible:ring-white/50 active:scale-95 sm:flex [&_svg]:size-4"
          onClick={onToggleSound}
        >
          {soundEnabled ? <Volume2 /> : <VolumeX />}
        </button>
      </div>
    </header>
  )
}
