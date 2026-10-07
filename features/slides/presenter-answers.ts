import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import type { QuestionSubmissionDoc } from "@/features/live/types"

export type AnswerStatus = "correct" | "incorrect" | "waiting"

export type AnswerRow = {
  uid: string
  /** Full name when known, else the username. */
  name: string
  /** Shown under the name when it differs from it. */
  username: string | null
  /** False for a submission from a student who has since left. */
  inRoom: boolean
  status: AnswerStatus
  /** 1-based option number, matching the slide's numbering (MCQ only). */
  optionNumber: number | null
  optionText: string | null
  /** Typed-answer questions: what the student entered. */
  answerLatex: string | null
  /** Seconds from question open to submit. */
  seconds: number | null
}

export type AnswerSortKey = "result" | "name" | "time"

export type RosterEntry = {
  uid: string
  username: string
  fullName: string | null
}

const STATUS_ORDER: Record<AnswerStatus, number> = {
  incorrect: 0,
  correct: 1,
  waiting: 2,
}

const byName = (a: AnswerRow, b: AnswerRow) =>
  a.name.localeCompare(b.name, undefined, { sensitivity: "base" })

/**
 * One row per student in the room (unanswered → "waiting"), plus any
 * submission from a student who has since left.
 */
export function buildAnswerRows(args: {
  block: QuestionBlock
  submissions: readonly QuestionSubmissionDoc[]
  roster: readonly RosterEntry[]
  openedAtMs: number | null | undefined
}): AnswerRow[] {
  const { block, roster, openedAtMs } = args
  const byUid = new Map<string, QuestionSubmissionDoc>()
  for (const s of args.submissions) {
    if (s.questionKey === block.questionKey) byUid.set(s.uid, s)
  }

  const toRow = (
    uid: string,
    name: string,
    username: string | null,
    inRoom = true
  ): AnswerRow => {
    const sub = byUid.get(uid)
    if (!sub) {
      return {
        uid,
        name,
        username,
        inRoom,
        status: "waiting",
        optionNumber: null,
        optionText: null,
        answerLatex: null,
        seconds: null,
      }
    }
    const typed = Boolean(block.input)
    return {
      uid,
      name,
      username,
      inRoom,
      status:
        sub.optionIndex === block.correctOptionIndex ? "correct" : "incorrect",
      optionNumber: typed ? null : sub.optionIndex + 1,
      optionText: typed ? null : (block.options[sub.optionIndex]?.text ?? null),
      answerLatex: sub.answerLatex ?? null,
      seconds:
        openedAtMs != null && sub.submittedAtMs != null
          ? Math.max(0, (sub.submittedAtMs - openedAtMs) / 1000)
          : null,
    }
  }

  const rows: AnswerRow[] = []
  const seen = new Set<string>()
  for (const p of roster) {
    seen.add(p.uid)
    rows.push(
      p.fullName
        ? toRow(p.uid, p.fullName, `@${p.username}`)
        : toRow(p.uid, p.username, null)
    )
  }
  for (const uid of byUid.keys()) {
    if (!seen.has(uid)) rows.push(toRow(uid, "(left the session)", null, false))
  }
  return sortAnswerRows(rows, "result")
}

/** Result: wrong first, then right, then waiting. Ties break by name. */
export function sortAnswerRows(
  rows: readonly AnswerRow[],
  key: AnswerSortKey
): AnswerRow[] {
  const next = [...rows]
  if (key === "name") return next.sort(byName)
  if (key === "time") {
    return next.sort((a, b) => {
      if (a.seconds == null && b.seconds == null) return byName(a, b)
      if (a.seconds == null) return 1
      if (b.seconds == null) return -1
      return a.seconds - b.seconds || byName(a, b)
    })
  }
  return next.sort(
    (a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || byName(a, b)
  )
}

export function summarizeAnswerRows(rows: readonly AnswerRow[]) {
  let correct = 0
  let incorrect = 0
  for (const r of rows) {
    if (r.status === "correct") correct++
    else if (r.status === "incorrect") incorrect++
  }
  return {
    total: rows.length,
    correct,
    incorrect,
    waiting: rows.length - correct - incorrect,
  }
}

/**
 * A random student still in the room with the given result. Skips
 * `excludeUid` when anyone else qualifies, so re-rolling changes the name.
 */
export function pickRandomAnswerRow(
  rows: readonly AnswerRow[],
  status: "correct" | "incorrect",
  excludeUid: string | null,
  random: () => number = Math.random
): AnswerRow | null {
  const pool = rows.filter((r) => r.inRoom && r.status === status)
  const fresh =
    pool.length > 1 ? pool.filter((r) => r.uid !== excludeUid) : pool
  if (fresh.length === 0) return null
  return fresh[Math.floor(random() * fresh.length)] ?? null
}
