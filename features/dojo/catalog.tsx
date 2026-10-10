"use client"

import { useMutation, useQuery } from "convex/react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ChevronRight, Target } from "@react-zero-ui/icon-sprite"

import { api } from "@/convex/_generated/api"
import {
  Alert,
  AlertDescription,
  Button,
  EmptyState,
  GlassLoaderInline,
} from "@/design-system"
import {
  STUDENT_ROW_CLASS,
  StudentTakeawayShell,
} from "@/features/takeaway/components/student-takeaway-shell"

const SECTION_HEADING =
  "font-display text-2xl font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]"

/** `/dojo`: your courses (class links + enrolled public ones) and Explore. */
export function DojoCatalog() {
  const catalog = useQuery(api.dojo.student.catalog.listCourses, {})
  const unseen = useQuery(api.dojo.student.reports.unseenCount, {})
  const enroll = useMutation(api.dojo.student.catalog.enroll)
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [starting, setStarting] = useState<string | null>(null)

  return (
    <StudentTakeawayShell className="max-w-3xl space-y-10">
      <h1 className="font-display text-[2.25rem] leading-[1.05] font-medium tracking-[-0.02em] text-balance text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-5xl">
        Dojo
      </h1>

      {catalog === undefined ? (
        <GlassLoaderInline label="Loading courses…" />
      ) : (
        <>
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <div>
            <Link
              href="/dojo/reports"
              className="inline-flex h-9 items-center rounded-full bg-white/70 px-4 text-sm font-bold text-[#1c2740] outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:scale-95"
            >
              My reports{unseen ? ` · ${unseen} new` : ""}
            </Link>
          </div>

          <section className="space-y-3">
            <h2 className={SECTION_HEADING}>Your courses</h2>
            {catalog.mine.length === 0 ? (
              <EmptyState
                title="No courses yet"
                description="A course appears here when your teacher links one to your class. You can also start a public course below."
              />
            ) : (
              <ul className="space-y-3">
                {catalog.mine.map((course) => (
                  <li key={course.id}>
                    <Link href={`/dojo/${course.slug}`} className={STUDENT_ROW_CLASS}>
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/70 text-[#1c2740]">
                        <Target className="size-5" strokeWidth={2.5} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-bold">{course.title}</span>
                        <span className="text-sm text-[#1c2740]/65 tabular-nums">
                          {course.passed} of {course.total} topics passed
                          {course.classNames.length > 0
                            ? ` · ${course.classNames.join(", ")}`
                            : ""}
                        </span>
                      </span>
                      <ChevronRight className="size-5 shrink-0 text-[#1c2740]/50" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {catalog.explore.length > 0 ? (
            <section className="space-y-3">
              <h2 className={SECTION_HEADING}>Explore</h2>
              <ul className="space-y-3">
                {catalog.explore.map((course) => (
                  <li
                    key={course.id}
                    className="glass-panel flex items-center gap-4 rounded-2xl p-3 pr-4 text-[#1c2740] sm:p-4"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{course.title}</span>
                      {course.description ? (
                        <span className="line-clamp-2 text-sm text-[#1c2740]/65">
                          {course.description}
                        </span>
                      ) : null}
                    </span>
                    <Button
                      type="button"
                      pending={starting === course.id}
                      disabled={starting !== null}
                      onClick={async () => {
                        setError(null)
                        setStarting(course.id)
                        try {
                          const slug = await enroll({ courseId: course.id })
                          router.push(`/dojo/${slug}`)
                        } catch {
                          setError("Could not start the course. Try again.")
                          setStarting(null)
                        }
                      }}
                    >
                      Start
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      )}
    </StudentTakeawayShell>
  )
}
