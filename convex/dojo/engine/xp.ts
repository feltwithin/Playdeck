/**
 * XP and the daily goal. Every correct answer earns 1 XP, however fast or
 * hard; lessons earn their minutes and passing a topic a bonus. Progress pays
 * once: a topic's pass bonus and a lesson's minutes are paid the first time
 * only, so missing on purpose and redoing the work never earns more. XP is
 * fixed when it's earned (stored on the attempt or lesson row), so tuning
 * these never rewrites history.
 */

const DAY_MS = 24 * 60 * 60 * 1000

/** Passing a topic. */
export const PASS_XP = 5
/** Finishing a daily quest (refresh, exam prep), once a day each. */
export const QUEST_XP = 10
/** Smallest and largest suggested (Auto) goal: always worth a visit, always finishable. */
export const MIN_GOAL_XP = 10
export const MAX_GOAL_XP = 40
/** The range a student can set their own goal in. */
export const MIN_CUSTOM_GOAL_XP = 10
export const MAX_CUSTOM_GOAL_XP = 500
/** Rough XP one review of a fading topic takes. */
export const REVIEW_XP_ESTIMATE = 2

export function clampCustomGoal(goalXp: number): number {
  return Math.min(MAX_CUSTOM_GOAL_XP, Math.max(MIN_CUSTOM_GOAL_XP, Math.round(goalXp)))
}

export function clampSuggestedGoal(goalXp: number): number {
  return Math.min(MAX_GOAL_XP, Math.max(MIN_GOAL_XP, Math.round(goalXp)))
}

/** XP for one answer: 1 if it's correct, else nothing. */
export function attemptXp(input: {
  responseType: "answer" | "skip" | "dont_know"
  correct: boolean | undefined
}): number {
  return input.responseType === "answer" && input.correct === true ? 1 : 0
}

/** The pass bonus, on a topic's first pass only (a relearned topic passing again earns nothing). */
export function passXp(passedNow: boolean, passedBefore: boolean): number {
  return passedNow && !passedBefore ? PASS_XP : 0
}

/** XP for finishing a lesson slice: its estimated minutes, the first time only. */
export function lessonXp(estMinutes: number, completedBefore = false): number {
  return completedBefore ? 0 : Math.max(1, Math.round(estMinutes))
}

/**
 * Today's goal: enough to keep fading topics fresh and to stay on pace for
 * exams, rounded to 5 and capped so it's always finishable.
 */
export function dailyGoalXp(input: {
  dueTopics: number
  examMinutesPerDay: number
}): number {
  const want = Math.max(
    MIN_GOAL_XP,
    input.dueTopics * REVIEW_XP_ESTIMATE,
    input.examMinutesPerDay
  )
  return Math.min(MAX_GOAL_XP, Math.ceil(want / 5) * 5)
}

/** XP in the exam's course that finishes its daily quest: its daily pace, within the goal. */
export function examQuestTarget(minutesPerDay: number, goalXp: number): number {
  return Math.max(5, Math.min(Math.round(minutesPerDay), goalXp))
}

/** "YYYY-MM-DD" ↔ a UTC midnight, for walking day keys. */
function dayToMs(day: string): number {
  return Date.parse(`${day}T00:00:00Z`)
}

export function shiftDay(day: string, by: number): string {
  return new Date(dayToMs(day) + by * DAY_MS).toISOString().slice(0, 10)
}

export const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/

/** The leaderboard's week runs Monday to Sunday in Vietnam time (UTC+7). */
const LEADERBOARD_OFFSET_MS = 7 * 60 * 60 * 1000

/** The leaderboard week holding `nowMs`: its Monday, Sunday and the next Monday's midnight. */
export function leaderboardWeek(nowMs: number): { from: string; till: string; endsAtMs: number } {
  const local = new Date(nowMs + LEADERBOARD_OFFSET_MS)
  const today = local.toISOString().slice(0, 10)
  const from = shiftDay(today, -((local.getUTCDay() + 6) % 7))
  return { from, till: shiftDay(from, 6), endsAtMs: dayToMs(shiftDay(from, 7)) - LEADERBOARD_OFFSET_MS }
}

/** True for a "YYYY-MM-DD" that is a Monday. */
export function isMonday(day: string): boolean {
  return DAY_KEY.test(day) && new Date(dayToMs(day)).getUTCDay() === 1
}

/**
 * The student's local day as the client named it, if it's plausible for
 * `nowMs` (time zones run UTC−12 to UTC+14); otherwise the UTC day.
 */
export function trustedDay(day: string | undefined, nowMs: number): string {
  const utc = new Date(nowMs).toISOString().slice(0, 10)
  if (!day || !DAY_KEY.test(day) || Number.isNaN(dayToMs(day))) return utc
  const offset = (dayToMs(day) - dayToMs(utc)) / DAY_MS
  return offset >= -1 && offset <= 1 ? day : utc
}
