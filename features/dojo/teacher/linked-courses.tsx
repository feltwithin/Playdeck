"use client"

import { useMutation, useQuery } from "convex/react"
import { useState } from "react"

import { api } from "@/convex/_generated/api"
import type { FunctionReturnType } from "convex/server"
import type { Id } from "@/convex/_generated/dataModel"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  cn,
} from "@/design-system"
import { Pill } from "@/features/dojo/studio/studio-ui"

import { useRun } from "./use-run"

type Links = FunctionReturnType<typeof api.dojo.teacher.links.listLinks>

/** studio.md §3.1: link and unlink published courses. */
export function LinkedCourses({
  classId,
  links,
  selected,
  onSelect,
}: {
  classId: Id<"classes">
  links: Links
  selected: Id<"dojoCourses"> | null
  onSelect: (id: Id<"dojoCourses">) => void
}) {
  const linkable = useQuery(api.dojo.teacher.links.listLinkable, { classId })
  const link = useMutation(api.dojo.teacher.links.linkCourse)
  const unlink = useMutation(api.dojo.teacher.links.unlinkCourse)
  const { run, pending } = useRun()
  const [confirm, setConfirm] = useState<Links[number] | null>(null)

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold">Linked courses</h2>
      {links.length === 0 ? (
        <EmptyState
          title="No course linked yet"
          description="Link a published course so students in this class see it on their Dojo page."
        />
      ) : (
        <ul className="divide-y divide-border rounded-sm border border-border">
          {links.map((l) => (
            <li key={l.courseId} className="flex flex-wrap items-center gap-3 px-3 py-2.5">
              <button
                type="button"
                onClick={() => onSelect(l.courseId)}
                aria-pressed={selected === l.courseId}
                className={cn(
                  "min-w-0 flex-1 truncate text-left text-sm font-medium",
                  selected === l.courseId && "underline underline-offset-4"
                )}
              >
                {l.title}
              </button>
              {l.archived ? <Pill tone="warn">Archived</Pill> : null}
              {l.disabledCount > 0 ? <Pill>{l.disabledCount} turned off</Pill> : null}
              <Button type="button" variant="outline" size="sm" onClick={() => setConfirm(l)}>
                Unlink
              </Button>
            </li>
          ))}
        </ul>
      )}

      {linkable && linkable.length > 0 ? (
        <div className="space-y-2">
          <h3 className="text-xs font-medium text-muted-foreground">Available to link</h3>
          <ul className="divide-y divide-border rounded-sm border border-border">
            {linkable.map((c) => (
              <li key={c.id} className="flex items-center gap-3 px-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{c.title}</p>
                  {c.description ? (
                    <p className="truncate text-xs text-muted-foreground">{c.description}</p>
                  ) : null}
                </div>
                <Button
                  type="button"
                  size="sm"
                  disabled={pending}
                  onClick={() =>
                    run(
                      () => link({ classId, courseId: c.id }),
                      "Course linked",
                      () => onSelect(c.id)
                    )
                  }
                >
                  Link
                </Button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <Dialog open={confirm != null} onOpenChange={(o) => !o && setConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Unlink {confirm?.title}?</DialogTitle>
            <DialogDescription>
              Students keep their progress. The course disappears for them unless it is public.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
            <Button
              type="button"
              disabled={pending}
              onClick={() => {
                const target = confirm
                if (!target) return
                run(
                  () => unlink({ classId, courseId: target.courseId }),
                  "Course unlinked",
                  () => setConfirm(null)
                )
              }}
            >
              Unlink
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
