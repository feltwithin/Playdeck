"use client"

import { useState } from "react"
import { useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import { EmptyState, Input } from "@/design-system"

import { localDay } from "../day"
import { SketchLoader } from "../sketch-loader"

const DAY_MS = 24 * 60 * 60 * 1000
const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/

/** Students ranked by one course's XP between two local days (inclusive). */
export function XpLeaderboard({ courses }: { courses: Doc<"dojoCourses">[] }) {
  const live = courses.filter((c) => c.status !== "archived")
  const [courseId, setCourseId] = useState<Id<"dojoCourses"> | "">(live[0]?._id ?? "")
  const [from, setFrom] = useState(() => localDay(Date.now() - 6 * DAY_MS))
  const [till, setTill] = useState(() => localDay(Date.now()))
  const valid = courseId !== "" && DAY_KEY.test(from) && DAY_KEY.test(till) && from <= till
  const board = useQuery(
    api.dojo.studio.leaderboard.xpLeaderboard,
    valid ? { courseId, from, till } : "skip"
  )

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-xl font-medium tracking-tight">Leaderboard</h2>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-col gap-1 text-sm sm:min-w-56">
          Course
          <select
            className="block h-9 w-full rounded-sm border border-border bg-background px-2 text-sm"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value as Id<"dojoCourses">)}
          >
            {live.map((c) => (
              <option key={c._id} value={c._id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          From
          <Input type="date" value={from} max={till} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Till
          <Input type="date" value={till} min={from} onChange={(e) => setTill(e.target.value)} />
        </label>
      </div>
      {!valid ? (
        <p className="text-sm text-muted-foreground">Pick a course and a From on or before Till.</p>
      ) : board === undefined ? (
        <SketchLoader className="h-40" />
      ) : board.rows.length === 0 ? (
        <EmptyState title="No XP in this range" description="No student earned XP in this course on these days." />
      ) : (
        <>
          <div className="overflow-x-auto rounded-sm border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
                <tr>
                  <th className="w-14 px-3 py-2 font-medium">Rank</th>
                  <th className="px-3 py-2 font-medium">Student</th>
                  <th className="px-3 py-2 text-right font-medium">XP</th>
                  <th className="px-3 py-2 text-right font-medium">Active days</th>
                </tr>
              </thead>
              <tbody>
                {board.rows.map((row) => (
                  <tr key={row.uid} className="border-t border-border">
                    <td className="px-3 py-2 tabular-nums">{row.rank}</td>
                    <td className="px-3 py-2 font-medium">{row.name}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{row.xp}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">{row.activeDays}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {board.truncated ? (
            <p className="text-xs text-muted-foreground">Too much activity to read it all: pick a shorter range.</p>
          ) : null}
        </>
      )}
    </section>
  )
}
