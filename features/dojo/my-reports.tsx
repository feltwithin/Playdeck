"use client"

import { useMutation, useQuery } from "convex/react"
import Link from "next/link"
import { useEffect } from "react"

import { api } from "@/convex/_generated/api"
import { Alert, AlertDescription, EmptyState, GlassLoaderInline } from "@/design-system"
import { StudentTakeawayShell } from "@/features/takeaway/components/student-takeaway-shell"

const CATEGORY_LABEL = {
  wrong_answer_key: "Answer key",
  typo: "Typo",
  unclear: "Unclear",
  broken_display: "Display",
  other: "Other",
} as const

function statusLabel(r: { status: string; fixed: boolean }) {
  if (r.status === "accepted") return r.fixed ? "Fixed" : "Accepted"
  if (r.status === "rejected") return "Not changed"
  if (r.status === "duplicate") return "Already reported"
  return "Waiting"
}

/** `/dojo/reports`: the student's own reports and what happened to them. */
export function MyReports() {
  const data = useQuery(api.dojo.student.reports.listMyReports, {})
  const markAllSeen = useMutation(api.dojo.student.reports.markAllSeen)

  const hasUnseen =
    data !== undefined &&
    (data.notices.length > 0 || data.reports.some((r) => r.unseen))
  useEffect(() => {
    if (hasUnseen) void markAllSeen({}).catch(() => {})
  }, [hasUnseen, markAllSeen])

  return (
    <StudentTakeawayShell className="max-w-3xl space-y-6">
      <div className="space-y-2">
        <Link href="/dojo" className="text-sm font-semibold text-white/85 underline-offset-2 hover:underline">
          ← Dojo
        </Link>
        <h1 className="font-display text-[2.25rem] leading-[1.05] font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-5xl">
          My reports
        </h1>
      </div>

      {data === undefined ? (
        <GlassLoaderInline label="Loading…" />
      ) : (
        <>
          {data.notices.map((n) => (
            <Alert key={n.id} variant="success">
              <AlertDescription>
                <strong>You were right.</strong> The answer key for “{n.subject}”
                in {n.courseTitle} was wrong. Your progress has been updated.
              </AlertDescription>
            </Alert>
          ))}

          {data.reports.length === 0 ? (
            <EmptyState
              title="No reports yet"
              description="If a question or lesson looks wrong, use “Report a problem” on it."
            />
          ) : (
            <ul className="space-y-3">
              {data.reports.map((r) => (
                <li key={r.id} className="glass-panel flex flex-col items-start gap-1 rounded-2xl p-3 text-[#1c2740] sm:p-4">
                  <span className="flex w-full items-center justify-between gap-3">
                    <span className="min-w-0 truncate font-bold">{r.subject}</span>
                    <span className="shrink-0 rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-bold text-[#1c2740]">
                      {statusLabel(r)}
                    </span>
                  </span>
                  <span className="text-sm text-[#1c2740]/65">
                    {r.courseTitle} · {CATEGORY_LABEL[r.category]} ·{" "}
                    {new Date(r.createdAtMs).toLocaleDateString()}
                  </span>
                  {r.message ? (
                    <span className="text-sm text-[#1c2740]/80">“{r.message}”</span>
                  ) : null}
                  {r.adminNote ? (
                    <span className="text-sm text-[#1c2740]">
                      <strong>Course author:</strong> {r.adminNote}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </StudentTakeawayShell>
  )
}
