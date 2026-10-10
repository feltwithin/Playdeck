"use client"

import Link from "next/link"
import { useQuery } from "convex/react"
import { useState } from "react"
import { ArrowLeft } from "@react-zero-ui/icon-sprite"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { cn, EmptyState, GlassLoader } from "@/design-system"

import { ExamsPanel } from "./exams-panel"
import { InboxPanel } from "./inbox-panel"
import { LinkedCourses } from "./linked-courses"
import { OverlayEditor } from "./overlay-editor"
import { ProgressHeatmap } from "./progress-heatmap"
import { ReportsPanel } from "./reports-panel"
import { SketchLoader } from "../sketch-loader"

type Tab = "courses" | "progress" | "inbox" | "reports"

const TABS: { id: Tab; label: string }[] = [
  { id: "courses", label: "Courses" },
  { id: "progress", label: "Progress" },
  { id: "inbox", label: "Inbox" },
  { id: "reports", label: "Reports" },
]

/** The class's Dojo tab (docs/dojo/studio.md §3), a sub-page of the class. */
export function DojoClassTab({ classId }: { classId: Id<"classes"> }) {
  const me = useQuery(api.dojo.access.whoAmI, {})
  const links = useQuery(api.dojo.teacher.links.listLinks, me?.dojoEnabled ? { classId } : "skip")
  const [tab, setTab] = useState<Tab>("courses")
  const [picked, setPicked] = useState<Id<"dojoCourses"> | null>(null)

  if (me === undefined) return <GlassLoader />
  if (!me.dojoEnabled) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-8 md:px-8">
        <EmptyState title="Dojo isn't available yet" description="It will show up here when it launches." />
      </div>
    )
  }

  const courseId = links?.find((l) => l.courseId === picked)?.courseId ?? links?.[0]?.courseId ?? null

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-5 py-6 md:px-8 md:py-8">
      <div className="space-y-2">
        <Link
          href={`/presenter/takeaway/${classId}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Class
        </Link>
        <h1 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">Dojo</h1>
      </div>

      <div role="tablist" aria-label="Dojo" className="flex gap-1 border-b border-border">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "-mb-px border-b-2 px-3 py-2 text-sm font-medium",
              tab === t.id
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {links === undefined ? (
        <SketchLoader className="h-40" />
      ) : tab === "inbox" ? (
        <InboxPanel classId={classId} />
      ) : tab === "courses" ? (
        <div className="space-y-8">
          <LinkedCourses classId={classId} links={links} selected={courseId} onSelect={setPicked} />
          {courseId ? (
            <>
              <OverlayEditor classId={classId} courseId={courseId} />
              <ExamsPanel classId={classId} courseId={courseId} />
            </>
          ) : null}
        </div>
      ) : links.length === 0 ? (
        <EmptyState title="No course linked" description="Link a course on the Courses tab first." />
      ) : (
        <div className="space-y-4">
          {links.length > 1 ? (
            <label className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Course</span>
              <select
                className="rounded-sm border border-border bg-background px-2 py-1"
                value={courseId ?? ""}
                onChange={(e) => setPicked(e.target.value as Id<"dojoCourses">)}
              >
                {links.map((l) => (
                  <option key={l.courseId} value={l.courseId}>
                    {l.title}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          {courseId ? (
            tab === "reports" ? (
              <ReportsPanel classId={classId} courseId={courseId} />
            ) : (
              <ProgressHeatmap classId={classId} courseId={courseId} />
            )
          ) : null}
        </div>
      )}
    </div>
  )
}
