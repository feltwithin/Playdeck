"use client"

import { useMutation, useQuery } from "convex/react"
import type { FunctionReturnType } from "convex/server"
import { useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Input,
} from "@/design-system"

import { useRun } from "./use-run"
import { SketchLoader } from "../sketch-loader"

type Exam = FunctionReturnType<typeof api.dojo.teacher.exams.listExams>[number]
/** A class's exams (teacher), or the course's own exams when `classId` is unset (admin). */
type Props = { classId?: Id<"classes">; courseId: Id<"dojoCourses"> }

/** `datetime-local` value (local time) from epoch ms, and back. */
function toLocalInput(ms: number): string {
  const d = new Date(ms)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** studio.md §3.3. */
export function ExamsPanel({ classId, courseId }: Props) {
  const classExams = useQuery(
    api.dojo.teacher.exams.listExams,
    classId ? { classId, courseId } : "skip"
  )
  const course = useQuery(api.dojo.studio.exams.listCourseExams, classId ? "skip" : { courseId })
  const removeClassExam = useMutation(api.dojo.teacher.exams.deleteExam)
  const removeCourseExam = useMutation(api.dojo.studio.exams.deleteCourseExam)
  const remove = classId ? removeClassExam : removeCourseExam
  const exams = classId ? classExams : course?.exams
  const { run, pending } = useRun()
  const [editing, setEditing] = useState<Exam | "new" | null>(null)

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Exams</h2>
        <Button type="button" size="sm" onClick={() => setEditing("new")}>
          Add exam
        </Button>
      </div>
      {exams === undefined ? (
        <SketchLoader className="h-16" />
      ) : exams.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No exams yet. Students&apos; daily plan leans toward topics before an exam
          {classId ? "." : ", and every student on this course sees these."}
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-sm border border-border">
          {exams.map((e) => (
            <li key={e.id} className="flex flex-wrap items-center gap-3 px-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{e.title}</p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {new Date(e.dateMs).toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={() => setEditing(e)}>
                Edit
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={pending}
                onClick={() => run(() => remove({ examId: e.id }), "Exam deleted")}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}
      <ExamDialog
        key={editing === "new" ? "new" : (editing?.id ?? "closed")}
        classId={classId}
        courseId={courseId}
        courseTopics={course?.topics}
        exam={editing === "new" ? null : editing}
        open={editing != null}
        onClose={() => setEditing(null)}
      />
    </section>
  )
}

function ExamDialog({
  classId,
  courseId,
  courseTopics,
  exam,
  open,
  onClose,
}: Props & {
  courseTopics: { id: string; title: string }[] | undefined
  exam: Exam | null
  open: boolean
  onClose: () => void
}) {
  const overlay = useQuery(
    api.dojo.teacher.links.getOverlay,
    open && classId ? { classId, courseId } : "skip"
  )
  const createClassExam = useMutation(api.dojo.teacher.exams.createExam)
  const updateClassExam = useMutation(api.dojo.teacher.exams.updateExam)
  const createCourseExam = useMutation(api.dojo.studio.exams.createCourseExam)
  const updateCourseExam = useMutation(api.dojo.studio.exams.updateCourseExam)
  const { run, pending } = useRun()
  const [title, setTitle] = useState(exam?.title ?? "")
  const [date, setDate] = useState(exam ? toLocalInput(exam.dateMs) : "")
  const [aggregation, setAggregation] = useState<"min" | "weighted">(exam?.aggregation ?? "min")
  const [weights, setWeights] = useState<Record<string, number>>(
    () => Object.fromEntries(exam?.topics.map((t) => [t.topicId, t.weight]) ?? [])
  )

  const topics = (classId ? overlay?.topics : courseTopics) ?? []
  const chosen = Object.entries(weights).filter(([, w]) => w > 0)

  function submit() {
    const payload = {
      title,
      dateMs: new Date(date).getTime(),
      aggregation,
      topics: chosen.map(([topicId, weight]) => ({
        topicId: topicId as Id<"dojoTopics">,
        weight,
      })),
    }
    run(
      () =>
        exam
          ? (classId ? updateClassExam : updateCourseExam)({ examId: exam.id, ...payload })
          : classId
            ? createClassExam({ classId, courseId, ...payload })
            : createCourseExam({ courseId, ...payload }),
      exam ? "Exam updated" : "Exam added",
      onClose
    )
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{exam ? "Edit exam" : "Add exam"}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Title
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Unit 4 test" />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Date and time
            <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <fieldset className="space-y-1.5">
            <legend className="text-sm font-medium">Topics (weight 0 leaves a topic out)</legend>
            {topics.map((t) => (
              <label key={t.id} className="flex items-center justify-between gap-3 text-sm">
                <span className="min-w-0 truncate">{t.title}</span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  className="w-20 rounded-sm border border-border bg-background px-2 py-1 tabular-nums"
                  value={weights[t.id] ?? 0}
                  onChange={(e) =>
                    setWeights((w) => ({ ...w, [t.id]: Math.max(0, Number(e.target.value)) }))
                  }
                />
              </label>
            ))}
          </fieldset>
          <fieldset className="space-y-1.5">
            <legend className="text-sm font-medium">Readiness is the…</legend>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={aggregation === "min"}
                onChange={() => setAggregation("min")}
              />
              weakest topic
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={aggregation === "weighted"}
                onChange={() => setAggregation("weighted")}
              />
              weighted average
            </label>
          </fieldset>
          <Button
            type="button"
            disabled={pending || !title.trim() || !date || chosen.length === 0}
            onClick={submit}
          >
            {pending ? "Saving…" : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
