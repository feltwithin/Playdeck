"use client"

import { useMutation } from "convex/react"
import { useQuery } from "convex-helpers/react/cache/hooks"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  Button,
  CourseBanner,
} from "@/design-system"
import { StudentTakeawayShell } from "@/features/takeaway/components/student-takeaway-shell"

import { ReadinessGauge } from "./readiness-gauge"
import { SketchLoader } from "./sketch-loader"
import { useStableQuery } from "./use-stable-query"

const GRID =
  "grid items-start gap-5 grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))]"
const SECTION_HEADING =
  "font-display text-2xl font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]"
const CARD =
  "glass-panel flex flex-col overflow-hidden rounded-3xl text-[#1c2740]"
const MINUTE_MS = 60_000

/**
 * Cards stretch to fill their row, but a short row would stretch them too far:
 * cap the grid so each of `count` cards stays at most `cardRem` wide.
 */
function capWidth(count: number, cardRem: number, gapRem = 1.25) {
  return { maxWidth: `${count * cardRem + (count - 1) * gapRem}rem` }
}

/** `/dojo`: exam status, your courses and the public ones you can start. */
export function DojoCatalog() {
  // Queries can't read the clock, so the client supplies it, a minute at a time.
  const [nowMs, setNowMs] = useState(
    () => Math.floor(Date.now() / MINUTE_MS) * MINUTE_MS
  )
  useEffect(() => {
    const id = window.setInterval(
      () => setNowMs(Math.floor(Date.now() / MINUTE_MS) * MINUTE_MS),
      MINUTE_MS
    )
    return () => window.clearInterval(id)
  }, [])

  const catalog = useQuery(api.dojo.student.catalog.listCourses, {})
  const status = useStableQuery(api.dojo.student.status.getStatus, { nowMs })

  return (
    <StudentTakeawayShell className="space-y-8">
      <h1 className="font-display text-[2.5rem] leading-[1.05] font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-5xl">
        Dojo
      </h1>

      {catalog === undefined ? (
        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>Your courses</h2>
          <SketchLoader className="h-40" />
        </section>
      ) : (
        <CourseSections catalog={catalog} status={status} nowMs={nowMs} />
      )}
    </StudentTakeawayShell>
  )
}

type Status = typeof api.dojo.student.status.getStatus._returnType
type Catalog = typeof api.dojo.student.catalog.listCourses._returnType

function daysPhrase(days: number): string {
  if (days <= 0) return "today"
  if (days === 1) return "tomorrow"
  return `in ${days} days`
}

type Exam = Status["exams"][number]

const MAX_QUESTS = 3

/**
 * Upcoming exams as action items: each says what to practise next and links
 * straight into it. They sit above "Your courses" without a heading.
 */
function Quests({ exams, nowMs }: { exams: Exam[]; nowMs: number }) {
  if (exams.length === 0) return null
  return (
    <ul
      className="grid gap-x-5 gap-y-7 pt-3 grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))]"
      style={capWidth(Math.min(exams.length, MAX_QUESTS), 16)}
      aria-label="Quests"
    >
      {exams.slice(0, MAX_QUESTS).map((exam) => {
        const days = Math.max(0, Math.ceil((exam.dateMs - nowMs) / 86_400_000))
        const href = exam.focus
          ? `/dojo/${exam.courseSlug}?kp=${exam.focus.kpId}`
          : `/dojo/${exam.courseSlug}`
        return (
          <li key={`${exam.courseSlug}|${exam.examTitle}|${exam.dateMs}`} className="h-full">
            <Link
              href={href}
              className="glass-panel relative flex h-full flex-col items-center gap-5 rounded-3xl p-5 text-[#1c2740] transition-transform duration-150 ease-(--ease-out) outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.99]"
            >
              <div className="min-w-0 self-stretch pr-6">
                <p className="truncate text-xs font-semibold tracking-[0.06em] text-[#1c2740]/55 uppercase">
                  {exam.courseTitle}
                </p>
                <p className="truncate font-bold tracking-[-0.01em]">
                  {exam.examTitle}
                </p>
              </div>
              <span
                className={`absolute -top-3 -right-3 shrink-0 rounded-full border border-white/70 px-2.5 py-1 text-xs font-semibold tabular-nums shadow-[0_4px_12px_-2px_rgb(40_60_120/0.3)] backdrop-blur-xl ${
                  days <= 1 ? "bg-[#fbe6cf] text-[#a85a12]" : "bg-[#dfe7f5] text-[#1c2740]/75"
                }`}
              >
                {daysPhrase(days)}
              </span>
              <ReadinessGauge value={exam.readiness} className="w-32 shrink-0" />
              {exam.prep ? (
                <p
                  className="-mt-2 text-sm font-semibold text-[#2c55a0] tabular-nums"
                  title="Exam-prep problems solved"
                >
                  {exam.prep.done >= exam.prep.total
                    ? "Prep done"
                    : `Prep ${exam.prep.done}/${exam.prep.total}`}
                </p>
              ) : null}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function CourseSections({
  catalog,
  status,
  nowMs,
}: {
  catalog: Catalog
  status: Status | undefined
  nowMs: number
}) {
  // Soonest exam first; courses without one keep their order after.
  const examsBySlug = new Map<string, Exam[]>()
  for (const exam of status?.exams ?? []) {
    examsBySlug.set(exam.courseSlug, [...(examsBySlug.get(exam.courseSlug) ?? []), exam])
  }
  const nextExamMs = (slug: string) => examsBySlug.get(slug)?.[0]?.dateMs ?? Infinity
  const mine = [...catalog.mine].sort((a, b) => nextExamMs(a.slug) - nextExamMs(b.slug))

  const enroll = useMutation(api.dojo.student.catalog.enroll)
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [starting, setStarting] = useState<string | null>(null)

  async function start(courseId: Id<"dojoCourses">) {
    setError(null)
    setStarting(courseId)
    try {
      const slug = await enroll({ courseId })
      router.push(`/dojo/${slug}`)
    } catch {
      setError("Could not start the course. Try again.")
      setStarting(null)
    }
  }

  return (
    <>
      {error ? (
        <Alert variant="error">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <Quests exams={status?.exams ?? []} nowMs={nowMs} />

      <section className="space-y-4">
        <h2 className={SECTION_HEADING}>Your courses</h2>
        {mine.length === 0 ? (
          <div
            role="status"
            className="glass-panel flex flex-col items-center gap-1 rounded-3xl px-6 py-14 text-center font-display text-xl tracking-[-0.01em] text-[#1c2740]"
          >
            <p>When the student is ready, the teacher will appear.</p>
            <p className="text-[#1c2740]/60">
              When the student is truly ready, the teacher will disappear.
            </p>
          </div>
        ) : (
          <div className={GRID} style={capWidth(mine.length, 28)}>
            {mine.map((course) => {
              const share = course.total > 0 ? course.passed / course.total : 0
              const meta = [
                course.basedOn ? `Based on ${course.basedOn}` : null,
                ...course.classNames,
              ].filter(Boolean)
              return (
                <Link
                  key={course.id}
                  href={`/dojo/${course.slug}`}
                  className={`${CARD} transition-transform duration-150 ease-(--ease-out) outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.99]`}
                >
                  <CourseBanner seed={course.id} title={course.title} className="aspect-[5/2] w-full" />
                  <div className="flex flex-col gap-3 p-4">
                    <div className="space-y-0.5">
                      <h3 className="line-clamp-2 text-lg leading-snug font-bold tracking-[-0.01em]">
                        {course.title}
                      </h3>
                      {meta.length > 0 ? (
                        <p className="truncate text-sm text-[#1c2740]/60">{meta.join(" · ")}</p>
                      ) : null}
                    </div>
                    <div className="space-y-2">
                      <div
                        className="h-1.5 overflow-hidden rounded-full bg-[#1c2740]/10"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={course.total}
                        aria-valuenow={course.passed}
                        aria-label="Topics passed"
                      >
                        <div
                          className="h-full rounded-full bg-linear-to-r from-[#8db4ee] to-[#4a7fd4]"
                          style={{ width: `${Math.round(share * 100)}%` }}
                        />
                      </div>
                      <p className="flex justify-between gap-2 text-sm text-[#1c2740]/65 tabular-nums">
                        <span>
                          <span className="font-semibold text-[#1c2740]">
                            {Math.round(share * 100)}%
                          </span>{" "}
                          complete
                        </span>
                        <span>
                          {course.passed} / {course.total} topics
                        </span>
                      </p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      {catalog.explore.length > 0 ? (
        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>Available courses</h2>
          <div className={GRID} style={capWidth(catalog.explore.length, 28)}>
            {catalog.explore.map((course) => (
              <article key={course.id} className={CARD}>
                <CourseBanner seed={course.id} title={course.title} className="aspect-[5/2] w-full" />
                <div className="flex flex-col gap-3 p-4">
                  <div className="space-y-1">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold tracking-[-0.01em]">
                      {course.title}
                    </h3>
                    {course.description ? (
                      <p className="line-clamp-2 text-sm text-[#1c2740]/65">{course.description}</p>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-[#1c2740]/65 tabular-nums">
                      {course.total} topics
                      {course.basedOn ? ` · Based on ${course.basedOn}` : ""}
                    </p>
                    <Button
                      type="button"
                      size="sm"
                      pending={starting === course.id}
                      disabled={starting !== null}
                      onClick={() => start(course.id)}
                    >
                      Start
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
