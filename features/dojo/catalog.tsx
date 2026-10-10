"use client"

import { useMutation, useQuery } from "convex/react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Target } from "@react-zero-ui/icon-sprite"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  Button,
  CourseBanner,
  EmptyState,
} from "@/design-system"
import { StudentTakeawayShell } from "@/features/takeaway/components/student-takeaway-shell"

import { ReadinessGauge } from "./readiness-gauge"

const GRID = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
const SECTION_HEADING =
  "font-display text-2xl font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]"
const CARD =
  "glass-panel flex h-full flex-col overflow-hidden rounded-3xl text-[#1c2740]"
const MINUTE_MS = 60_000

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
  const status = useQuery(api.dojo.student.status.getStatus, { nowMs })

  return (
    <StudentTakeawayShell className="space-y-12">
      <div className="space-y-2">
        <h1 className="font-display text-[2.5rem] leading-[1.05] font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-5xl">
          Dojo
        </h1>
        <p className="max-w-prose text-white/85 [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]">
          Practice that adapts to you, one question at a time.
        </p>
      </div>

      <StatusSection status={status} nowMs={nowMs} />

      {catalog === undefined ? (
        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>Your courses</h2>
          <div className={GRID}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="glass-skeleton aspect-[5/4] rounded-3xl" />
            ))}
          </div>
        </section>
      ) : (
        <CourseSections catalog={catalog} />
      )}
    </StudentTakeawayShell>
  )
}

type Status = typeof api.dojo.student.status.getStatus._returnType
type Catalog = typeof api.dojo.student.catalog.listCourses._returnType

const DATE_FORMAT = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  day: "numeric",
  month: "short",
})

function daysPhrase(days: number): string {
  if (days <= 0) return "today"
  if (days === 1) return "tomorrow"
  return `in ${days} days`
}

function StatusSection({
  status,
  nowMs,
}: {
  status: Status | undefined
  nowMs: number
}) {
  return (
    <section className="space-y-4">
      <h2 className={SECTION_HEADING}>Status</h2>
      {status === undefined ? (
        <div className={GRID}>
          <div className="glass-skeleton h-[168px] rounded-3xl" />
        </div>
      ) : status.exams.length === 0 ? (
        <p className="glass-panel rounded-3xl px-5 py-4 text-sm text-[#1c2740]/70">
          No exams scheduled. When one is set, you&apos;ll see how ready you are here.
        </p>
      ) : (
        <div className={GRID}>
          {status.exams.map((exam) => {
            const days = Math.max(0, Math.ceil((exam.dateMs - nowMs) / 86_400_000))
            return (
              <Link
                key={`${exam.courseSlug}-${exam.examTitle}-${exam.dateMs}`}
                href={`/dojo/${exam.courseSlug}`}
                className="glass-panel flex items-center gap-4 rounded-3xl p-4 pr-5 text-[#1c2740] transition-transform duration-150 ease-(--ease-out) outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.99]"
              >
                <ReadinessGauge value={exam.readiness} className="w-[128px] shrink-0" />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="truncate text-lg leading-snug font-bold tracking-[-0.01em]">
                    {exam.examTitle}
                  </p>
                  <p className="truncate text-sm text-[#1c2740]/65">{exam.courseTitle}</p>
                  <p className="text-sm font-semibold tabular-nums">
                    {DATE_FORMAT.format(exam.dateMs)}
                    <span className="font-normal text-[#1c2740]/65"> · {daysPhrase(days)}</span>
                  </p>
                  <p className="text-xs text-[#1c2740]/60">
                    {exam.readiness == null
                      ? "Practise a little more for a reading."
                      : exam.minutesPerDay >= 1
                        ? `≈ ${Math.round(exam.minutesPerDay)} min a day`
                        : "You're on top of it."}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}

function CourseSections({ catalog }: { catalog: Catalog }) {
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

      <section className="space-y-4">
        <h2 className={SECTION_HEADING}>Your courses</h2>
        {catalog.mine.length === 0 ? (
          <EmptyState
            icon={<Target className="size-8" aria-hidden />}
            title="No courses yet"
            description={
              catalog.explore.length > 0
                ? "Start one below, or wait for your teacher to link one to your class."
                : "A course appears here when your teacher links one to your class."
            }
          />
        ) : (
          <div className={GRID}>
            {catalog.mine.map((course) => {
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
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold tracking-[-0.01em]">
                      {course.title}
                    </h3>
                    <div className="mt-auto space-y-2">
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
                      <p className="flex flex-wrap gap-x-2 text-sm text-[#1c2740]/65 tabular-nums">
                        <span>
                          <span className="font-semibold text-[#1c2740]">{course.passed}</span> of{" "}
                          {course.total} topics passed
                        </span>
                        {meta.length > 0 ? <span className="truncate">· {meta.join(" · ")}</span> : null}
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
          <div className={GRID}>
            {catalog.explore.map((course) => (
              <article key={course.id} className={CARD}>
                <CourseBanner seed={course.id} title={course.title} className="aspect-[5/2] w-full" />
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="space-y-1">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold tracking-[-0.01em]">
                      {course.title}
                    </h3>
                    {course.description ? (
                      <p className="line-clamp-2 text-sm text-[#1c2740]/65">{course.description}</p>
                    ) : null}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3">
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
