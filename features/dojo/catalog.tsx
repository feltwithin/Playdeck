"use client"

import { useMutation } from "convex/react"
import { useQuery } from "convex-helpers/react/cache/hooks"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Ellipsis, LogOut } from "@react-zero-ui/icon-sprite"

import {
  Alert,
  AlertDescription,
  Button,
  CourseBanner,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  toast,
} from "@/design-system"
import { StudentTakeawayShell } from "@/features/takeaway/components/student-takeaway-shell"

import { localDay, localDayEndMs } from "./day"
import { ReadinessGauge } from "./readiness-gauge"
import { SketchLoader } from "./sketch-loader"
import { examForQuest, examHref, TodayPanel } from "./today-panel"
import { TotalXp } from "./total-xp"
import { useDojoClock } from "./use-dojo-clock"
import { useStableQuery } from "./use-stable-query"

const GRID =
  "grid items-start gap-5 grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]"
const SECTION_HEADING =
  "font-display text-2xl font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]"
const CARD =
  "glass-panel flex flex-col overflow-hidden rounded-3xl text-[#1c2740]"

/** `/dojo`: exam status, your courses and the public ones you can start. */
export function DojoCatalog() {
  const { nowMs, queryNowMs } = useDojoClock()

  const day = localDay(nowMs)
  const catalog = useQuery(api.dojo.student.catalog.listCourses, {})
  const status = useStableQuery(api.dojo.student.status.getStatus, {
    nowMs: queryNowMs,
    dayEndMs: localDayEndMs(queryNowMs),
  })
  const daily = useStableQuery(api.dojo.student.today.getDaily, { day })

  // The first visit of the day fixes its goal, so it can't shrink as
  // fading topics get refreshed, and what finishes its quests.
  const lockGoal = useMutation(api.dojo.student.today.lockGoal)
  const lockedFor = useRef<string | null>(null)
  useEffect(() => {
    if (!daily || !status || (daily.goalLocked && daily.quests)) return
    if (lockedFor.current === day) return
    lockedFor.current = day
    const exam = examForQuest(status)
    void lockGoal({
      day,
      goalXp: status.today.suggestedGoalXp,
      quests: {
        dueToday: status.today.dueToday,
        exam: exam
          ? { courseId: exam.progressCourseId, minutesPerDay: exam.minutesPerDay }
          : undefined,
      },
    }).catch(() => {
      lockedFor.current = null
    })
  }, [daily, day, status, lockGoal])

  return (
    <StudentTakeawayShell className="space-y-8">
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-display text-[2.5rem] leading-[1.05] font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-5xl">
          Dojo
        </h1>
        {daily && daily.totalXp > 0 ? <TotalXp xp={daily.totalXp} /> : null}
      </div>

      {catalog === undefined ? (
        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>Your courses</h2>
          <SketchLoader className="h-40" />
        </section>
      ) : (
        <CourseSections
          catalog={catalog}
          status={status}
          daily={daily ?? undefined}
          nowMs={nowMs}
        />
      )}
    </StudentTakeawayShell>
  )
}

type Status = typeof api.dojo.student.status.getStatus._returnType
type Catalog = typeof api.dojo.student.catalog.listCourses._returnType
type Daily = NonNullable<typeof api.dojo.student.today.getDaily._returnType>

function daysPhrase(days: number): string {
  if (days <= 0) return "today"
  if (days === 1) return "tomorrow"
  return `in ${days} days`
}

type Exam = Status["exams"][number]

const MAX_EXAMS = 3

/**
 * Upcoming exams as one frosted list: each row says what's coming, how ready
 * you are, and links straight into the next thing to practise.
 */
function ExamList({ exams, nowMs }: { exams: Exam[]; nowMs: number }) {
  return (
    <section
      aria-labelledby="exams-heading"
      className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl text-[#1c2740]"
    >
      <h2
        id="exams-heading"
        className="px-5 py-4 font-display text-2xl font-medium tracking-[-0.02em] sm:px-6"
      >
        Upcoming
      </h2>
      <ul className="flex flex-col divide-y divide-[#1c2740]/8 border-t border-[#1c2740]/10">
        {exams.slice(0, MAX_EXAMS).map((exam) => {
          const days = Math.max(0, Math.ceil((exam.dateMs - nowMs) / 86_400_000))
          return (
            <li key={`${exam.courseSlug}|${exam.examTitle}|${exam.dateMs}`}>
              <Link
                href={examHref(exam)}
                className="flex items-center gap-4 px-5 py-3.5 outline-none transition-colors duration-150 ease-(--ease-out) focus-visible:bg-white/40 focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:ring-inset active:bg-white/30 sm:px-6"
              >
                <ReadinessGauge
                  value={exam.readiness}
                  compact
                  prep={exam.prep}
                  className="w-14 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold tracking-[-0.01em]">{exam.examTitle}</p>
                  <p className="truncate text-sm text-[#1c2740]/60">{exam.courseTitle}</p>
                </div>
                <span
                  className={`shrink-0 text-xs font-semibold tabular-nums ${
                    days <= 1
                      ? "rounded-full bg-[#fbe6cf] px-2.5 py-1 text-[#a85a12]"
                      : "text-[#1c2740]/60"
                  }`}
                >
                  {daysPhrase(days)}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function CourseSections({
  catalog,
  status,
  daily,
  nowMs,
}: {
  catalog: Catalog
  status: Status | undefined
  daily: Daily | undefined
  nowMs: number
}) {
  // Soonest exam first; courses without one keep their order after.
  const examsBySlug = new Map<string, Exam[]>()
  for (const exam of status?.exams ?? []) {
    examsBySlug.set(exam.courseSlug, [...(examsBySlug.get(exam.courseSlug) ?? []), exam])
  }
  const nextExam = (slug: string) => examsBySlug.get(slug)?.[0]
  const nextExamMs = (slug: string) => nextExam(slug)?.dateMs ?? Infinity
  const mine = [...catalog.mine].sort((a, b) => nextExamMs(a.slug) - nextExamMs(b.slug))
  const exams = status?.exams ?? []
  const today = status && daily && mine.length > 0 ? { status, daily } : null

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

      {today || exams.length > 0 ? (
        <div className="grid items-stretch gap-5 lg:grid-cols-12">
          {today ? (
            <div className={exams.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
              <TodayPanel
                status={today.status}
                daily={today.daily}
                newHref={mine[0] ? `/dojo/${mine[0].slug}` : null}
                nowMs={nowMs}
              />
            </div>
          ) : null}
          {exams.length > 0 ? (
            <div className={today ? "lg:col-span-5" : "lg:col-span-12"}>
              <ExamList exams={exams} nowMs={nowMs} />
            </div>
          ) : null}
        </div>
      ) : null}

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
          <div className={GRID}>
            {mine.map((course) => {
              const exam = nextExam(course.slug)
              return (
                <MyCourseCard
                  key={course.id}
                  course={course}
                  href={exam ? examHref(exam) : `/dojo/${course.slug}`}
                  onError={setError}
                />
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
                <div className="flex flex-col gap-3 p-4">
                  <div className="space-y-1">
                    <h3 className="line-clamp-2 text-lg leading-snug font-bold tracking-[-0.01em]">
                      {course.title}
                    </h3>
                    {course.description ? (
                      <p className="line-clamp-2 text-sm text-[#1c2740]/65">{course.description}</p>
                    ) : null}
                  </div>
                  {course.passed > 0 ? (
                    <CourseProgress passed={course.passed} total={course.total} />
                  ) : null}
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
                      {course.passed > 0 ? "Rejoin" : "Start"}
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

function CourseProgress({ passed, total }: { passed: number; total: number }) {
  const percent = Math.round((total > 0 ? passed / total : 0) * 100)
  return (
    <div className="space-y-2">
      <div
        className="h-1.5 overflow-hidden rounded-full bg-[#1c2740]/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={passed}
        aria-label="Topics passed"
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-[#8db4ee] to-[#4a7fd4]"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="flex justify-between gap-2 text-sm text-[#1c2740]/65 tabular-nums">
        <span>
          <span className="font-semibold text-[#1c2740]">{percent}%</span> complete
        </span>
        <span>
          {passed} / {total} topics
        </span>
      </p>
    </div>
  )
}

/**
 * A course under "Your courses". One joined from Available courses gets a
 * menu, shown on hover, to leave it; progress is kept for rejoining.
 */
function MyCourseCard({
  course,
  href,
  onError,
}: {
  course: Catalog["mine"][number]
  href: string
  onError: (message: string | null) => void
}) {
  const leave = useMutation(api.dojo.student.catalog.leave)
  const enroll = useMutation(api.dojo.student.catalog.enroll)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const meta = [
    course.basedOn ? `Based on ${course.basedOn}` : null,
    ...course.classNames,
  ].filter(Boolean)

  async function onLeave() {
    onError(null)
    setLeaving(true)
    try {
      await leave({ courseId: course.id })
      setConfirmOpen(false)
      toast.success(`Left ${course.title}`, {
        description: "Your progress is saved.",
        action: {
          label: "Undo",
          onClick: () => void enroll({ courseId: course.id }),
        },
      })
    } catch {
      onError("Could not leave the course. Try again.")
      setLeaving(false)
    }
  }

  return (
    <article
      className={`${CARD} group relative transition-transform duration-150 ease-(--ease-out) has-[>a:active]:scale-[0.99] has-[>a:focus-visible]:ring-4 has-[>a:focus-visible]:ring-white/60`}
    >
      <Link href={href} className="flex flex-col outline-none">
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
          <CourseProgress passed={course.passed} total={course.total} />
        </div>
      </Link>

      {course.canLeave ? (
        <>
          <Menu open={menuOpen} onOpenChange={setMenuOpen}>
            <MenuTrigger
              aria-label={`Options for ${course.title}`}
              className={`absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/75 text-[#1c2740] shadow-[0_2px_10px_rgb(28_39_64/0.15)] ring-1 ring-white/70 backdrop-blur-md transition-[opacity,background-color,scale] duration-150 ease-(--ease-out) outline-none hover:bg-white/90 focus-visible:ring-4 focus-visible:ring-white/70 active:scale-95 md:group-focus-within:opacity-100 md:group-hover:opacity-100 ${
                menuOpen ? "bg-white/90" : "md:opacity-0"
              }`}
            >
              <Ellipsis className="size-4.5" />
            </MenuTrigger>
            <MenuContent className="min-w-48">
              <MenuItem variant="destructive" onClick={() => setConfirmOpen(true)}>
                <LogOut className="size-4" />
                Leave course
              </MenuItem>
            </MenuContent>
          </Menu>

          <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Leave {course.title}?</DialogTitle>
                <DialogDescription>
                  Your progress is saved. The course moves back to Available
                  courses, and you can rejoin anytime to pick up where you left
                  off.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  disabled={leaving}
                  onClick={() => setConfirmOpen(false)}
                >
                  Stay
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  pending={leaving}
                  onClick={() => void onLeave()}
                >
                  Leave course
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </>
      ) : null}
    </article>
  )
}
