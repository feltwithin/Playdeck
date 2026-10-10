"use client"

import { useConvex, useMutation, useQuery } from "convex/react"
import { useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import { Alert, AlertDescription, AlertTitle, Button, toast } from "@/design-system"
import { gradeServedItem } from "@/features/dojo/grade"
import { toErrorMessage } from "@/features/live/mutation-errors"

import { Pill } from "./studio-ui"

const PAGE = 50

/**
 * The answer-key fix, step two (engine.md §10): grade the stale attempts here
 * with the students' own grader, send them in batches, then start the replay.
 * State lives in `dojoRegrades`, so closing the tab only pauses it.
 */
export function RegradePanel({ courseId }: { courseId: Id<"dojoCourses"> }) {
  const jobs = useQuery(api.dojo.studio.regrade.listJobs, { courseId })
  if (!jobs || jobs.length === 0) return null
  return (
    <section className="space-y-3" aria-label="Re-grade">
      <h2 className="font-display text-lg font-medium">Re-grade after an answer-key fix</h2>
      <ul className="space-y-2">
        {jobs.map((job) => (
          <Job key={job.id} job={job} />
        ))}
      </ul>
    </section>
  )
}

type JobRow = NonNullable<
  ReturnType<typeof useQuery<typeof api.dojo.studio.regrade.listJobs>>
>[number]

function Job({ job }: { job: JobRow }) {
  const convex = useConvex()
  const regradeBatch = useMutation(api.dojo.studio.regrade.regradeItemBatch)
  const startReplay = useMutation(api.dojo.studio.regrade.startReplay)
  const [running, setRunning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const jobId = job.id as Id<"dojoRegrades">

  async function run() {
    setRunning(true)
    setError(null)
    try {
      let cursor: string | null = null
      for (;;) {
        const page: {
          page: { attemptId: Id<"dojoAttempts">; response: Doc<"dojoAttempts">["response"] }[]
          isDone: boolean
          continueCursor: string
        } = await convex.query(api.dojo.studio.regrade.listAttemptsForRegrade, {
          jobId,
          paginationOpts: { numItems: PAGE, cursor },
        })
        const results: { attemptId: Id<"dojoAttempts">; correct: boolean }[] = []
        for (const a of page.page) {
          if (!a.response) continue
          const grade = await gradeServedItem(job.item, a.response)
          results.push({ attemptId: a.attemptId, correct: grade.correct })
        }
        if (results.length > 0) await regradeBatch({ jobId, results })
        if (page.isDone) break
        cursor = page.continueCursor
      }
      await startReplay({ jobId })
      toast.success("Re-graded. Replaying the affected students.")
    } catch (err) {
      setError(toErrorMessage(err) ?? "Re-grade failed. Try again; it picks up where it stopped.")
    } finally {
      setRunning(false)
    }
  }

  return (
    <li className="space-y-2 rounded-sm border border-border p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{job.item.title}</span>
          <Pill tone={job.status === "pending" ? "warn" : "neutral"}>
            {job.status === "pending" ? "needs re-grade" : "replaying students"}
          </Pill>
        </div>
        {job.status === "pending" ? (
          <Button type="button" size="sm" disabled={running} onClick={() => void run()}>
            {running ? "Re-grading…" : "Re-grade now"}
          </Button>
        ) : null}
      </div>
      <p className="text-xs text-muted-foreground">
        {job.regraded} attempts re-graded, {job.flipped} now correct
        {job.status === "replaying" ? `, ${job.replayed} students replayed` : ""}.
      </p>
      {error ? (
        <Alert variant="error">
          <AlertTitle>Stopped</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
    </li>
  )
}
