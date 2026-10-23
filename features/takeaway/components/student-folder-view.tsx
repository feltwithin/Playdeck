"use client"

import Link from "next/link"
import { useMemo } from "react"
import { ChevronRight } from "@react-zero-ui/icon-sprite"

import { useAuthUser } from "@/features/live/auth-provider"
import {
  STUDENT_ROW_CLASS,
  StudentTakeawayShell,
} from "@/features/takeaway/components/student-takeaway-shell"
import { buildClassTree } from "@/features/takeaway/folder-structure"
import {
  useClass,
  useTakeawayFolders,
  useTakeaways,
} from "@/features/takeaway/use-takeaway"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Banner,
  EmptyState,
  GlassLoaderInline,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Props = {
  classId: string
  folderId: string
}

const HEADING_SHADOW = "[text-shadow:0_1px_12px_rgb(60_80_140/0.3)]"

/**
 * One folder of a class, read top to bottom: the lessons above the first
 * section, then each section with its lessons, numbered in reading order.
 */
export function StudentFolderView({ classId, folderId }: Props) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)
  const takeawaysState = useTakeaways(user?.uid, classId)
  const foldersState = useTakeawayFolders(classId)

  const folder = useMemo(
    () =>
      buildClassTree(foldersState.data, takeawaysState.data).folders.find(
        (f) => f.folder.id === folderId
      ) ?? null,
    [foldersState.data, takeawaysState.data, folderId]
  )

  const backHref = `/takeaway/${classId}`
  const backLabel = classState.data?.name ?? "Class"

  if (classState.loading || takeawaysState.loading || foldersState.loading) {
    return (
      <StudentTakeawayShell
        backHref={backHref}
        backLabel={backLabel}
        className="max-w-3xl space-y-4"
      >
        <GlassLoaderInline label="Loading folder…" />
      </StudentTakeawayShell>
    )
  }

  if (!folder) {
    return (
      <StudentTakeawayShell
        backHref={backHref}
        backLabel={backLabel}
        className="max-w-3xl space-y-4"
      >
        <Alert variant="error">
          <AlertTitle>Folder not found</AlertTitle>
          <AlertDescription>
            It may have been removed. Go back to the class to see its lessons.
          </AlertDescription>
        </Alert>
      </StudentTakeawayShell>
    )
  }

  const groups = folder.groups.filter((g) => g.lessons.length > 0)
  const sectionCount = groups.filter((g) => g.title).length
  const total = folder.lessons.length
  const numbers = new Map(folder.lessons.map((l, i) => [l.id, i + 1]))

  return (
    <StudentTakeawayShell
      backHref={backHref}
      backLabel={backLabel}
      className="max-w-3xl space-y-10"
    >
      <div className="flex items-center gap-4">
        <Banner
          seed={folder.folder.id}
          kind="class"
          className="size-16 shrink-0 rounded-2xl border border-white/70 shadow-[0_6px_18px_rgb(28_39_64/0.2)] sm:size-20"
        />
        <div className="min-w-0 space-y-1">
          <h1
            className={`font-display text-[2rem] leading-[1.05] font-medium tracking-[-0.02em] text-balance text-white sm:text-[2.75rem] ${HEADING_SHADOW}`}
          >
            {folder.folder.name}
          </h1>
          <p className={`text-sm font-medium text-white/90 ${HEADING_SHADOW}`}>
            {total} {total === 1 ? "lesson" : "lessons"}
            {sectionCount > 0
              ? ` · ${sectionCount} ${sectionCount === 1 ? "section" : "sections"}`
              : ""}
          </p>
        </div>
      </div>

      {groups.length === 0 ? (
        <EmptyState
          title="No lessons yet"
          description="Your teacher hasn't added lessons to this folder."
        />
      ) : (
        groups.map((group) => (
          <section key={group.sectionId ?? "top"} className="space-y-3">
            {group.title ? (
              <h2
                className={`font-display text-2xl font-medium tracking-[-0.02em] text-white ${HEADING_SHADOW}`}
              >
                {group.title}
              </h2>
            ) : null}
            <ol className="space-y-3">
              {group.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link
                      href={`/takeaway/${classId}/${lesson.id}`}
                      className={STUDENT_ROW_CLASS}
                    >
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/70 font-display text-lg font-semibold text-[#1c2740] tabular-nums">
                        {numbers.get(lesson.id)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-bold">
                          {lesson.title}
                        </span>
                        <span className="text-sm text-[#1c2740]/65 tabular-nums">
                          Updated {formatRelativeTimeShort(lesson.updatedAt)}
                        </span>
                      </span>
                      <ChevronRight
                        className="size-5 shrink-0 text-[#1c2740]/50"
                        aria-hidden
                      />
                    </Link>
                  </li>
              ))}
            </ol>
          </section>
        ))
      )}
    </StudentTakeawayShell>
  )
}
