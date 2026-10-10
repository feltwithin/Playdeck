"use client"

import { useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { EmptyState } from "@/design-system"

import { agoFromMs } from "./use-run"
import { SketchLoader } from "../sketch-loader"

const STATUS: Record<string, string> = {
  open: "Waiting for the course admin",
  accepted: "Accepted",
  rejected: "Not changed",
  duplicate: "Already reported",
}

/** studio.md §3.6: reports this class's students filed, read-only. */
export function ReportsPanel({
  classId,
  courseId,
}: {
  classId: Id<"classes">
  courseId: Id<"dojoCourses">
}) {
  const reports = useQuery(api.dojo.teacher.reports.listClassReports, {
    classId,
    courseId,
  })
  if (reports === undefined) return <SketchLoader className="h-40" />
  if (reports.length === 0) {
    return (
      <EmptyState
        title="No reports"
        description="Students can report a broken question or lesson step. Their reports show up here."
      />
    )
  }
  return (
    <ul className="divide-y divide-border rounded-sm border border-border">
      {reports.map((r) => (
        <li key={r.id} className="space-y-1 px-3 py-2.5 text-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-medium">{r.subject}</span>
            <span className="text-xs text-muted-foreground">
              {r.studentName} · {agoFromMs(r.createdAtMs)}
            </span>
          </div>
          {r.message ? <p className="text-muted-foreground">“{r.message}”</p> : null}
          <p className="text-xs">
            {r.fixed ? "Fixed" : (STATUS[r.status] ?? r.status)}
            {r.adminNote ? ` · ${r.adminNote}` : ""}
          </p>
        </li>
      ))}
    </ul>
  )
}
