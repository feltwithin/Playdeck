"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { useMutation, useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import {
  Alert,
  AlertDescription,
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
  Textarea,
} from "@/design-system"
import { toErrorMessage } from "@/features/live/mutation-errors"

import { DraftsLink } from "./drafts"
import { XpLeaderboard } from "./leaderboard"
import { courseStatusTone, Pill, StudioHeader } from "./studio-ui"
import { SketchLoader } from "../sketch-loader"

/** /studio/dojo: every course (docs/dojo/studio.md §2.1). */
export function DojoCoursesPage() {
  const courses = useQuery(api.dojo.studio.courses.list)
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <StudioHeader title="Dojo Studio" subtitle="Courses, content and publishing." actions={
          <>
            <Link href="/studio/dojo/preview" className={buttonVariants({ variant: "outline" })}>
              Exercise types
            </Link>
            <DraftsLink />
            <NewCourseDialog />
          </>
        }
      />
      {courses === undefined ? (
        <SketchLoader className="h-40" />
      ) : courses.length === 0 ? (
        <EmptyState title="No courses yet" description="Create a course, then add its topics." />
      ) : (
        <div className="overflow-x-auto rounded-sm border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Course</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2 font-medium">Version</th>
                <th className="px-3 py-2 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course._id} className="border-t border-border">
                  <td className="px-3 py-2">
                    <Link href={`/studio/dojo/${course.slug}`} className="font-medium hover:underline">
                      {course.title}
                    </Link>
                    <div className="text-xs text-muted-foreground">{course.slug}</div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex gap-1.5">
                      <Pill tone={courseStatusTone(course.status)}>{course.status}</Pill>
                      {course.isPublic ? <Pill>public</Pill> : null}
                    </div>
                  </td>
                  <td className="px-3 py-2 tabular-nums">{course.publishedVersion || "—"}</td>
                  <td className="px-3 py-2 text-muted-foreground">{new Date(course.updatedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {courses && courses.length > 0 ? <XpLeaderboard courses={courses} /> : null}
    </div>
  )
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
}

function NewCourseDialog() {
  const router = useRouter()
  const create = useMutation(api.dojo.studio.courses.create)
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [slug, setSlug] = useState("")
  const [slugEdited, setSlugEdited] = useState(false)
  const [description, setDescription] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      try {
        const result = await create({ title, slug, description })
        setOpen(false)
        router.push(`/studio/dojo/${result.slug}`)
      } catch (err) {
        setError(toErrorMessage(err) ?? "Could not create the course.")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button type="button">New course</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New course</DialogTitle>
          <DialogDescription>The slug is the course&apos;s URL and can&apos;t change later.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm">
            Title
            <Input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (!slugEdited) setSlug(slugify(e.target.value))
              }}
              placeholder="Statistics"
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Slug
            <Input
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value)
                setSlugEdited(true)
              }}
              placeholder="statistics"
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Description
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
          </label>
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
          <Button type="submit" disabled={pending || !title.trim() || !slug.trim()}>
            {pending ? "Creating…" : "Create course"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
