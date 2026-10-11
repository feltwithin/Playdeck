"use client"

import { Check, ChevronRight } from "@react-zero-ui/icon-sprite"
import Link from "next/link"
import { useEffect, useId, useState } from "react"

import type { api } from "@/convex/_generated/api"
import { examQuestTarget, PASS_XP, QUEST_XP } from "@/convex/dojo/engine/xp"

import { comeBackPhrase } from "./day"
import { GoalPopover } from "./goal-popover"

type Status = typeof api.dojo.student.status.getStatus._returnType
type Daily = NonNullable<typeof api.dojo.student.today.getDaily._returnType>
type Exam = Status["exams"][number]

/** An exam close enough to get its own daily quest. */
const EXAM_QUEST_DAYS = 14
const MAX_QUESTS = 3

type Quest = {
  key: "fresh" | "exam" | "new"
  title: string
  detail: string
  /** What it's worth, as a chip on the right, e.g. "+5 XP". */
  reward: string
  done: boolean
  href: string | null
}

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`
}

/** Where an exam sends you: its weakest topic, or the course when that's passed. */
export function examHref(exam: Exam): string {
  return exam.focus
    ? `/dojo/${exam.courseSlug}?kp=${exam.focus.kpId}`
    : `/dojo/${exam.courseSlug}`
}

/** The exam close enough to get today's exam quest. */
export function examForQuest(status: Status): Exam | undefined {
  return status.exams.find((e) => e.daysLeft <= EXAM_QUEST_DAYS && e.minutesPerDay >= 1)
}

/**
 * Up to three small, finishable things for today, each leading to where it's
 * done. The engine's reviews are spoken of as fading topics: the SRS stays
 * out of sight. `newHref` is where new topics are learnt.
 */
export function dailyQuests(status: Status, daily: Daily, newHref: string | null): Quest[] {
  const quests: Quest[] = []
  const { dueToday, reviewSlug } = status.today

  const paid = daily.quests?.paid ?? []

  if (dueToday > 0 || daily.reviews > 0) {
    const done = dueToday === 0 || paid.includes("fresh")
    quests.push({
      key: "fresh",
      title: !done
        ? `Refresh ${plural(dueToday, "fading topic")}`
        : `Refreshed ${plural(daily.reviews, "topic")}`,
      detail: !done ? "Before they slip away" : "All fresh again",
      reward: `+${QUEST_XP} XP`,
      done,
      href: dueToday > 0 && reviewSlug ? `/dojo/${reviewSlug}?focus=reviews` : newHref,
    })
  }

  const exam = examForQuest(status)
  if (exam) {
    // The target fixed when today's goal locked, so it can't move mid-day.
    const fixed = daily.quests?.exam
    const target =
      fixed?.courseId === exam.progressCourseId
        ? fixed.target
        : examQuestTarget(exam.minutesPerDay, daily.goalXp)
    const earned = daily.courseXp[exam.progressCourseId] ?? 0
    quests.push({
      key: "exam",
      title: `Prep for ${exam.examTitle}`,
      detail: `${Math.min(earned, target)} / ${target} XP in ${exam.courseTitle}`,
      reward: `+${QUEST_XP} XP`,
      done: earned >= target || paid.includes("exam"),
      href: examHref(exam),
    })
  }

  if (quests.length < MAX_QUESTS) {
    quests.push({
      key: "new",
      title: "Pass a new topic",
      detail: daily.passes > 0 ? `${plural(daily.passes, "topic")} passed today` : "A fresh start on something new",
      reward: `+${PASS_XP} XP`,
      done: daily.passes > 0,
      href: newHref,
    })
  }
  return quests.slice(0, MAX_QUESTS)
}

/** The exam that loses the most if the student stays away, when it's worth saying. */
function skipWarning(exams: readonly Exam[]): Exam | null {
  let worst: Exam | null = null
  let worstDrop = 0.03
  for (const e of exams) {
    if (e.readiness == null || e.skipReadiness == null) continue
    const drop = e.readiness - e.skipReadiness
    if (drop > worstDrop) {
      worst = e
      worstDrop = drop
    }
  }
  return worst
}

function XpRing({ xp, goal }: { xp: number; goal: number }) {
  const gradientId = useId()
  const target = goal > 0 ? Math.min(xp / goal, 1) : 0
  // Start empty and fill after the first paint, like the readiness gauge.
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(target))
    return () => cancelAnimationFrame(frame)
  }, [target])
  const done = xp >= goal

  return (
    <div className="relative block size-36 shrink-0">
      <svg viewBox="0 0 120 120" className="block size-full -rotate-90 overflow-visible">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor={done ? "#6fd3a3" : "#8db4ee"} />
            <stop offset="1" stopColor={done ? "#22a86a" : "#4a7fd4"} />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="50" fill="none" stroke="rgb(28 39 64 / 0.1)" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="10"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={100 - shown * 100}
          opacity={target > 0 ? 1 : 0}
          className="transition-[stroke-dashoffset] duration-700 ease-(--ease-out) motion-reduce:transition-none"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl leading-none tracking-[-0.02em] tabular-nums">
          {xp}
        </span>
        <span className="mt-1.5 text-[0.6875rem] font-semibold tracking-[0.06em] text-[#1c2740]/60 uppercase tabular-nums">
          of {goal} XP
        </span>
      </div>
    </div>
  )
}

function QuestRow({ quest }: { quest: Quest }) {
  const body = (
    <>
      <span
        aria-hidden="true"
        className={`flex size-7 shrink-0 items-center justify-center rounded-full ${
          quest.done ? "bg-[#22a86a] text-white" : "border-2 border-dashed border-[#4a7fd4]/45"
        }`}
      >
        {quest.done ? <Check className="size-4 stroke-[3]" aria-hidden /> : null}
      </span>
      <div className="min-w-0 flex-1">
        <p className={`font-bold tracking-[-0.01em] ${quest.done ? "text-[#1c2740]/55" : ""}`}>
          <span className="sr-only">{quest.done ? "Done: " : "To do: "}</span>
          {quest.title}
        </p>
        <p className="truncate text-sm text-[#1c2740]/60 tabular-nums">{quest.detail}</p>
      </div>
      {!quest.done ? (
        <span className="shrink-0 rounded-full bg-white/60 px-2.5 py-1 text-xs font-semibold text-[#2c55a0] tabular-nums ring-1 ring-white">
          {quest.reward}
        </span>
      ) : null}
    </>
  )
  return (
    <li className="flex-1">
      {quest.href ? (
        <Link
          href={quest.href}
          className="flex h-full items-center gap-3.5 px-5 py-3.5 outline-none transition-colors duration-150 ease-(--ease-out) focus-visible:bg-white/40 focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:ring-inset active:bg-white/30 sm:px-6"
        >
          {body}
          <ChevronRight className="size-4 shrink-0 text-[#1c2740]/35" aria-hidden />
        </Link>
      ) : (
        <div className="flex h-full items-center gap-3.5 px-5 py-3.5 sm:px-6">{body}</div>
      )}
    </li>
  )
}

/**
 * `/dojo`'s daily habit: XP against today's goal, up to three
 * quests, and either what skipping costs or when to come back.
 */
export function TodayPanel({
  status,
  daily,
  newHref,
  nowMs,
}: {
  status: Status
  daily: Daily
  newHref: string | null
  nowMs: number
}) {
  const quests = dailyQuests(status, daily, newHref)
  const done = daily.xp >= daily.goalXp
  const warn = done ? null : skipWarning(status.exams)
  const { nextDueMs, dueTomorrow } = status.today

  let footnote: string | null = null
  if (warn && warn.readiness != null && warn.skipReadiness != null) {
    footnote = `Skip ${status.today.skipDays} days and ${warn.examTitle} drops from ${Math.round(warn.readiness * 100)}% to ${Math.round(warn.skipReadiness * 100)}%.`
  } else if (done && nextDueMs != null) {
    footnote = `Come back ${comeBackPhrase(nextDueMs, nowMs)}${
      dueTomorrow > 0 ? `: ${plural(dueTomorrow, "topic")} will start to fade by tomorrow night.` : " to keep it all fresh."
    }`
  } else if (done) {
    footnote = "Come back tomorrow for more."
  }

  return (
    <section
      aria-labelledby="today-heading"
      className="glass-panel grid h-full overflow-hidden rounded-3xl text-[#1c2740] sm:grid-cols-[auto_1fr]"
    >
      <div className="flex items-center gap-5 border-b border-[#1c2740]/10 p-5 sm:w-56 sm:flex-col sm:justify-center sm:gap-4 sm:border-r sm:border-b-0 sm:p-6">
        <GoalPopover
          day={daily.day}
          goalXp={daily.goalXp}
          savedGoalXp={daily.savedGoalXp}
          suggestedGoalXp={status.today.suggestedGoalXp}
          label={`${daily.xp} of ${daily.goalXp} XP today. Set your daily goal`}
        >
          <XpRing xp={daily.xp} goal={daily.goalXp} />
        </GoalPopover>
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-baseline justify-between gap-3 px-5 py-4 sm:px-6">
          <h2 id="today-heading" className="font-display text-2xl font-medium tracking-[-0.02em]">
            {done ? "Done for today" : "Today's Quests"}
          </h2>
          {done ? (
            <span className="text-sm font-semibold text-[#22a86a]">Goal met</span>
          ) : null}
        </div>
        {quests.length > 0 ? (
          <ul
            className="flex flex-1 flex-col divide-y divide-[#1c2740]/8 border-t border-[#1c2740]/10"
            aria-label="Daily quests"
          >
            {quests.map((q) => (
              <QuestRow key={q.key} quest={q} />
            ))}
          </ul>
        ) : null}
        <div className="border-t border-[#1c2740]/10 bg-white/25 px-5 py-4 sm:px-6">
          <p className="text-sm text-pretty text-[#1c2740]/70">
            {footnote ?? `${daily.goalXp - daily.xp} XP to reach today's goal.`}
          </p>
        </div>
      </div>
    </section>
  )
}
