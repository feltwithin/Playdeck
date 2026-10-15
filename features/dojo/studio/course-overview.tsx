"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { useMutation, useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Doc, Id } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  buttonVariants,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  EmptyState,
  Input,
  toast,
} from "@/design-system"
import type { CourseSettings } from "@/features/dojo/content/settings"
import { ExamsPanel } from "@/features/dojo/teacher/exams-panel"
import { toErrorMessage } from "@/features/live/mutation-errors"

import {
  AddToParentTopicDialog,
  ForkBanner,
  ForkDialog,
  ForksSection,
  InheritedEditor,
} from "./fork-panels"
import { FocusGroupsPanel } from "./focus-groups-panel"
import { courseStatusTone, Pill, StudioHeader, useCourseBySlug } from "./studio-ui"
import { SketchLoader } from "../sketch-loader"

/** /studio/dojo/[slug] (docs/dojo/studio.md §2.2). */
export function DojoCourseOverview({ slug }: { slug: string }) {
  const course = useCourseBySlug(slug)

  if (course === undefined) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-8 sm:px-6">
        <SketchLoader className="h-48" />
      </div>
    )
  }
  if (course === null) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <Alert variant="error">
          <AlertTitle>Course not found</AlertTitle>
          <AlertDescription>No course has the slug “{slug}”.</AlertDescription>
        </Alert>
      </div>
    )
  }
  return <Overview course={course} />
}

function Overview({ course }: { course: Doc<"dojoCourses"> }) {
  const topics = useQuery(api.dojo.studio.content.listTopicSources, { courseId: course._id })
  const setPublic = useMutation(api.dojo.studio.courses.setPublic)
  const setArchived = useMutation(api.dojo.studio.courses.setArchived)
  const openReports = useQuery(api.dojo.studio.reports.openCount, { courseId: course._id })
  const [pending, startTransition] = useTransition()

  const run = (fn: () => Promise<unknown>, done: string) =>
    startTransition(async () => {
      try {
        await fn()
        toast.success(done)
      } catch (err) {
        toast.error(toErrorMessage(err) ?? "Something went wrong.")
      }
    })

  const archived = course.status === "archived"
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <StudioHeader
        back={{ href: "/studio/dojo", label: "Courses" }}
        title={course.title}
        subtitle={
          <span className="flex flex-wrap items-center gap-1.5">
            <span>{course.slug}</span>
            <Pill tone={courseStatusTone(course.status)}>{course.status}</Pill>
            {course.isPublic ? <Pill>public</Pill> : null}
            {course.publishedVersion > 0 ? <Pill>v{course.publishedVersion}</Pill> : null}
          </span>
        }
        actions={
          <>
            {course.status === "published" ? (
              <Button
                type="button"
                variant="outline"
                disabled={pending}
                onClick={() =>
                  run(
                    () => setPublic({ courseId: course._id, isPublic: !course.isPublic }),
                    course.isPublic ? "Course is no longer public" : "Course is public"
                  )
                }
              >
                {course.isPublic ? "Make private" : "Make public"}
              </Button>
            ) : null}
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() =>
                run(
                  () => setArchived({ courseId: course._id, archived: !archived }),
                  archived ? "Course restored" : "Course archived"
                )
              }
            >
              {archived ? "Unarchive" : "Archive"}
            </Button>
            {!course.fork && !archived ? <ForkDialog course={course} /> : null}
            <Link
              href={`/studio/dojo/${course.slug}/reports`}
              className={buttonVariants({ variant: "outline" })}
            >
              Reports{openReports ? ` (${openReports}${openReports >= 500 ? "+" : ""})` : ""}
            </Link>
            <Link href={`/studio/dojo/${course.slug}/publish`} className={buttonVariants()}>
              Review &amp; publish
            </Link>
          </>
        }
      />
      {course.description ? <p className="max-w-2xl text-sm">{course.description}</p> : null}
      {course.fork ? <ForkBanner courseId={course._id} /> : null}

      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-medium">
            {course.fork ? "This fork's topics" : "Topics"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {course.fork ? (
              <AddToParentTopicDialog
                courseId={course._id}
                slug={course.slug}
                taken={new Set(topics?.map((t) => t.topicKey) ?? [])}
              />
            ) : null}
            <NewTopicDialog courseId={course._id} slug={course.slug} />
          </div>
        </div>
        {topics === undefined ? (
          <SketchLoader className="h-32" />
        ) : topics.length === 0 ? (
          course.fork ? (
            <p className="text-sm text-muted-foreground">
              Nothing added yet. Add a new topic, or extra items and lessons to a parent topic.
            </p>
          ) : (
            <EmptyState title="No topics yet" description="Add a topic, then write its lessons and practice items." />
          )
        ) : (
          <ul className="divide-y divide-border rounded-sm border border-border">
            {topics.map((topic) => (
              <TopicRow key={topic._id} topic={topic} slug={course.slug} />
            ))}
          </ul>
        )}
      </section>

      {course.fork ? <InheritedEditor courseId={course._id} /> : <ForksSection courseId={course._id} />}

      {course.status === "published" ? <ClassLinksSection courseId={course._id} /> : null}

      {course.publishedVersion > 0 ? <ExamsPanel courseId={course._id} /> : null}

      <FocusGroupsPanel courseId={course._id} />

      <SettingsSummary settings={course.settings} />
    </div>
  )
}

/** Which classes can practise this course (teacher overlays arrive in M5). */
function ClassLinksSection({ courseId }: { courseId: Id<"dojoCourses"> }) {
  const links = useQuery(api.dojo.studio.classLinks.listLinks, { courseId })
  const link = useMutation(api.dojo.studio.classLinks.linkClass)
  const unlink = useMutation(api.dojo.studio.classLinks.unlinkClass)
  const [code, setCode] = useState("")
  const [pending, startTransition] = useTransition()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(async () => {
      try {
        const result = await link({ courseId, joinCode: code })
        setCode("")
        toast.success(`Linked to ${result.className}`)
      } catch (err) {
        toast.error(toErrorMessage(err) ?? "Could not link the class.")
      }
    })
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-lg font-medium">Classes</h2>
      {links === undefined ? (
        <SketchLoader className="h-16" />
      ) : links.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No class is linked yet. Students reach a course through a linked class, or once it is public.
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-sm border border-border">
          {links.map((l) => (
            <li key={l.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
              <span className="font-medium">{l.className}</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={pending}
                onClick={() =>
                  startTransition(async () => {
                    try {
                      await unlink({ linkId: l.id })
                    } catch (err) {
                      toast.error(toErrorMessage(err) ?? "Could not unlink the class.")
                    }
                  })
                }
              >
                Unlink
              </Button>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={submit} className="flex max-w-sm items-end gap-2">
        <label className="flex flex-1 flex-col gap-1 text-sm">
          Class join code
          <Input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="123456"
            inputMode="text"
            autoComplete="off"
          />
        </label>
        <Button type="submit" variant="outline" disabled={pending || !code.trim()}>
          Link class
        </Button>
      </form>
    </section>
  )
}

type TopicListRow = {
  _id: Id<"dojoTopicSources">
  topicKey: string
  /** A fork's additions to a parent topic. */
  extends: boolean
  updatedAt: string
  published: boolean
  unpublishedChanges: boolean
}

function TopicRow({ topic, slug }: { topic: TopicListRow; slug: string }) {
  const remove = useMutation(api.dojo.studio.content.deleteTopicSource)
  const [pending, startTransition] = useTransition()
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <Link href={`/studio/dojo/${slug}/content/${topic.topicKey}`} className="font-medium hover:underline">
          {topic.topicKey}
        </Link>
        {topic.extends ? <Pill>adds to parent topic</Pill> : null}
        {!topic.published ? (
          <Pill tone="warn">never published</Pill>
        ) : topic.unpublishedChanges ? (
          <Pill tone="warn">unpublished changes</Pill>
        ) : (
          <Pill tone="good">published</Pill>
        )}
      </div>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span>Edited {new Date(topic.updatedAt).toLocaleString()}</span>
        {!topic.published ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={pending}
            onClick={() => {
              if (!window.confirm(`Delete the draft topic “${topic.topicKey}”?`)) return
              startTransition(async () => {
                try {
                  await remove({ sourceId: topic._id })
                } catch (err) {
                  toast.error(toErrorMessage(err) ?? "Could not delete the topic.")
                }
              })
            }}
          >
            Delete
          </Button>
        ) : null}
      </div>
    </li>
  )
}

function NewTopicDialog({ courseId, slug }: { courseId: Id<"dojoCourses">; slug: string }) {
  const router = useRouter()
  const create = useMutation(api.dojo.studio.content.createTopic)
  const [open, setOpen] = useState(false)
  const [topicKey, setTopicKey] = useState("")
  const [title, setTitle] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      try {
        const result = await create({ courseId, topicKey, title })
        setOpen(false)
        router.push(`/studio/dojo/${slug}/content/${result.topicKey}`)
      } catch (err) {
        setError(toErrorMessage(err) ?? "Could not create the topic.")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button type="button" variant="outline" size="sm">New topic</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New topic</DialogTitle>
          <DialogDescription>
            The key is permanent. It must match <code>topic:</code> in the topic&apos;s front matter.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm">
            Key
            <Input value={topicKey} onChange={(e) => setTopicKey(e.target.value)} placeholder="binomial" required />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Title
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="The Binomial Distribution"
              required
            />
          </label>
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
          <Button type="submit" disabled={pending || !topicKey.trim() || !title.trim()}>
            {pending ? "Creating…" : "Create topic"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

const SETTING_LABELS: [string, (s: CourseSettings) => number][] = [
  ["Target success", (s) => s.targetSuccess],
  ["Post-lesson target success", (s) => s.postLessonTargetSuccess],
  ["Post-lesson easy items", (s) => s.postLessonEasyCount],
  ["Pass probability", (s) => s.passProbability],
  ["Pass min attempts", (s) => s.passMinAttempts],
  ["Trigger C min attempts", (s) => s.triggerC.minAttempts],
  ["Trigger C P(below)", (s) => s.triggerC.pBelow],
  ["Recall threshold", (s) => s.recallThreshold],
  ["FSRS retention", (s) => s.fsrsRequestRetention],
  ["Lesson repeat window (days)", (s) => s.lessonRepeatWindowDays],
  ["Report auto-pause count", (s) => s.reportAutoPauseCount],
]

function SettingsSummary({ settings }: { settings: CourseSettings }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-display text-lg font-medium">Settings</h2>
      <p className="text-xs text-muted-foreground">
        Defaults from the spec. Editing them needs a simulation run, so it arrives with the tuning page.
      </p>
      <dl className="grid grid-cols-1 gap-x-6 gap-y-1 rounded-sm border border-border p-3 text-sm sm:grid-cols-2">
        {SETTING_LABELS.map(([label, get]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="tabular-nums">{get(settings)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
