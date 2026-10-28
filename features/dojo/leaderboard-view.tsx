"use client"

import { useEffect, useState } from "react"
import { useMutation, useQuery } from "convex/react"
import type { FunctionReturnType } from "convex/server"
import { Clock, Pencil, Trophy } from "@react-zero-ui/icon-sprite"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { leaderboardWeek } from "@/convex/dojo/engine/xp"
import { MAX_USERNAME_LENGTH, usernameError } from "@/convex/dojo/lib/username"
import { Button, cn, Input } from "@/design-system"
import { toErrorMessage } from "@/features/live/live-session-mutations"

import { SketchLoader } from "./sketch-loader"

type Board = FunctionReturnType<typeof api.dojo.student.leaderboard.weekly>
type Row = Board["rows"][number]

const MINUTE_MS = 60 * 1000

const chipClass =
  "frost-chip flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-bold whitespace-nowrap text-[#1c2740] outline-none [&_svg]:size-4"

/** "2d 5h", "5h 12m", "12m". */
function timeLeft(ms: number): string {
  const minutes = Math.max(0, Math.floor(ms / MINUTE_MS))
  const d = Math.floor(minutes / (24 * 60))
  const h = Math.floor((minutes % (24 * 60)) / 60)
  const m = minutes % 60
  if (d > 0) return `${d}d ${h}h`
  if (h > 0) return `${h}h ${m}m`
  return `${m}m`
}

/** "Oct 19 – 25", or "Sep 28 – Oct 4" across a month. */
function weekLabel(from: string, till: string): string {
  const fmt = (day: string, opts: Intl.DateTimeFormatOptions) =>
    new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", {
      timeZone: "UTC",
      ...opts,
    })
  const sameMonth = from.slice(0, 7) === till.slice(0, 7)
  return `${fmt(from, { month: "short", day: "numeric" })} – ${fmt(till, sameMonth ? { day: "numeric" } : { month: "short", day: "numeric" })}`
}

/**
 * The course's weekly XP leaderboard (Monday to Sunday, Vietnam time), shown
 * in place of the practice stage. The first visit asks for a public
 * username; full names are never shown.
 */
export function LeaderboardView({
  courseId,
  onClose,
}: {
  courseId: Id<"dojoCourses">
  onClose: () => void
}) {
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [renaming, setRenaming] = useState(false)
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), MINUTE_MS)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const week = leaderboardWeek(nowMs)
  const username = useQuery(api.dojo.student.leaderboard.myUsername, {})
  const board = useQuery(
    api.dojo.student.leaderboard.weekly,
    username ? { courseId, weekStart: week.from } : "skip"
  )

  if (
    username === undefined ||
    (username && !renaming && board === undefined)
  ) {
    return (
      <SketchLoader
        label="Loading leaderboard"
        className="absolute inset-0"
        tone="blue"
      />
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-auto px-4 pt-4 pb-10 sm:px-8 sm:pt-6">
      <div className="flex items-center justify-end gap-3">
        <span className={cn(chipClass, "text-[#1c2740]/75 tabular-nums")}>
          <Clock aria-hidden className="text-[#4a7fd4]" />
          Resets in {timeLeft(week.endsAtMs - nowMs)}
        </span>
      </div>

      {username === null || renaming ? (
        <UsernameForm
          current={username}
          onDone={() => setRenaming(false)}
          onCancel={username ? () => setRenaming(false) : null}
        />
      ) : board ? (
        <Standings
          board={board}
          weekRange={weekLabel(week.from, week.till)}
          username={username}
          onRename={() => setRenaming(true)}
        />
      ) : null}
    </div>
  )
}

function Standings({
  board,
  weekRange,
  username,
  onRename,
}: {
  board: Board
  weekRange: string
  username: string
  onRename: () => void
}) {
  const me = board.rows.find((r) => r.isMe) ?? board.me

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col gap-7 pt-6">
      <header className="flex shrink-0 flex-col items-center gap-2 text-center">
        <p className="text-xs font-bold tracking-[0.14em] text-[#2c55a0] uppercase">
          Weekly leaderboard
        </p>
        <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-[#1c2740] tabular-nums sm:text-4xl">
          {weekRange}
        </h2>
        <p className="text-sm text-[#1c2740]/65">
          {me ? (
            <>
              You&apos;re{" "}
              <span className="font-bold text-[#1c2740] tabular-nums">
                #{me.rank}
              </span>{" "}
              with{" "}
              <span className="font-bold text-[#1c2740] tabular-nums">
                {me.xp} XP
              </span>{" "}
              this week.
            </>
          ) : (
            "Earn XP in this course to get on the board."
          )}
        </p>
      </header>

      {board.rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-white/45 px-6 py-12 text-center ring-1 ring-white/70">
          <span className="flex size-14 items-center justify-center rounded-full bg-linear-to-br from-[#ffe08a] to-[#f2b632] text-white shadow-[0_8px_24px_-8px_rgb(242_182_50/0.7)] [&_svg]:size-7">
            <Trophy aria-hidden />
          </span>
          <p className="text-lg font-bold text-[#1c2740]">
            No XP yet this week
          </p>
          <p className="max-w-xs text-sm text-pretty text-[#1c2740]/65">
            Answer a question to claim the top spot before anyone else does.
          </p>
        </div>
      ) : (
        <ol className="min-h-0 divide-y divide-[#1c2740]/8 overflow-y-auto overscroll-contain rounded-3xl bg-white/70 shadow-[0_12px_40px_-16px_rgb(40_60_120/0.3)]">
          {board.rows.map((row) => (
            <ListRow key={`${row.rank}:${row.username}`} row={row} />
          ))}
          {board.me ? (
            <>
              <li aria-hidden className="flex justify-center gap-1.5 py-2">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-1.5 rounded-full bg-[#1c2740]/25"
                  />
                ))}
              </li>
              <ListRow row={board.me} />
            </>
          ) : null}
        </ol>
      )}

      <p className="flex shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-[#1c2740]/65">
        You appear as{" "}
        <span className="font-bold text-[#1c2740]">{username}</span>
        <button
          type="button"
          onClick={onRename}
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold text-[#2c55a0] outline-none hover:bg-white/60 focus-visible:ring-4 focus-visible:ring-white/50 [&_svg]:size-3.5"
        >
          <Pencil aria-hidden />
          Change
        </button>
      </p>
    </div>
  )
}

/** Gold, silver and bronze rank badges; ties share the medal. */
const MEDALS: Record<number, string> = {
  1: "from-[#ffe08a] to-[#e9a90f] shadow-[0_4px_12px_-4px_rgb(233_169_15/0.7)]",
  2: "from-[#eef2f8] to-[#9aa8bd] shadow-[0_4px_12px_-4px_rgb(120_138_168/0.7)]",
  3: "from-[#f6caa4] to-[#c27a48] shadow-[0_4px_12px_-4px_rgb(194_122_72/0.7)]",
}

function ListRow({ row }: { row: Row }) {
  const medal = MEDALS[row.rank]
  return (
    <li
      className={cn(
        "flex items-center gap-3 px-4 py-3 sm:gap-4 sm:px-5",
        row.isMe
          ? "bg-linear-to-r from-[#5b8ee0] to-[#3f72c9] text-white"
          : "text-[#1c2740]"
      )}
    >
      <span className="flex w-8 shrink-0 justify-center">
        {medal ? (
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-full bg-linear-to-br text-sm font-extrabold text-white tabular-nums [text-shadow:0_1px_2px_rgb(0_0_0/0.2)]",
              medal,
              row.isMe && "ring-2 ring-white/70"
            )}
          >
            {row.rank}
          </span>
        ) : (
          <span className="text-base font-bold tabular-nums opacity-55">
            {row.rank}
          </span>
        )}
      </span>
      <p className="min-w-0 flex-1 truncate font-bold">
        {row.username}
        {row.isMe ? (
          <span className="font-semibold opacity-80"> · you</span>
        ) : null}
      </p>
      <span className="shrink-0 text-sm font-bold tabular-nums opacity-75">
        {row.xp} XP
      </span>
    </li>
  )
}

/** Pick (or change) the public username shown on the leaderboard. */
function UsernameForm({
  current,
  onDone,
  onCancel,
}: {
  current: string | null
  onDone: () => void
  onCancel: (() => void) | null
}) {
  const save = useMutation(api.dojo.student.leaderboard.setUsername)
  const [value, setValue] = useState(current ?? "")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const username = value.trim()
    const invalid = usernameError(username)
    if (invalid) return setError(invalid)
    setError(null)
    setBusy(true)
    try {
      await save({ username })
      onDone()
    } catch (err) {
      setError(toErrorMessage(err) ?? "Could not save your username.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center py-8">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col items-center gap-5 rounded-3xl bg-white/60 px-6 py-8 text-center shadow-[0_12px_40px_-12px_rgb(40_60_120/0.3)] ring-1 ring-white/80 sm:px-8"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-linear-to-br from-[#ffe08a] to-[#f2b632] text-white shadow-[0_8px_24px_-8px_rgb(242_182_50/0.7)] [&_svg]:size-7">
          <Trophy aria-hidden />
        </span>
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#1c2740]">
            {current ? "Change your username" : "Join the leaderboard"}
          </h2>
          <p className="text-sm text-pretty text-[#1c2740]/65">
            Pick a username. It shows on the weekly leaderboard instead of your
            real name.
          </p>
        </div>
        <div className="flex w-full flex-col gap-1.5 text-left">
          <Input
            aria-label="Username"
            placeholder="e.g. math_ninja"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            maxLength={MAX_USERNAME_LENGTH}
            autoComplete="off"
            autoFocus
            disabled={busy}
            aria-invalid={error ? true : undefined}
            className="h-12 bg-white/90 text-center text-lg font-bold md:text-lg"
          />
          {error ? (
            <p
              className="text-center text-sm font-medium text-destructive"
              role="alert"
            >
              {error}
            </p>
          ) : (
            <p className="text-center text-xs text-[#1c2740]/50">
              3–20 letters, digits, dots, dashes or underscores
            </p>
          )}
        </div>
        <div className="flex w-full flex-col-reverse gap-2 sm:flex-row">
          {onCancel ? (
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={onCancel}
              disabled={busy}
            >
              Cancel
            </Button>
          ) : null}
          <Button type="submit" size="lg" className="flex-1" disabled={busy}>
            {busy ? "Saving…" : current ? "Save" : "Join"}
          </Button>
        </div>
      </form>
    </div>
  )
}
