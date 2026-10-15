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

import { SketchLoader } from "../sketch-loader"
import { useRun } from "../teacher/use-run"

type Data = FunctionReturnType<typeof api.dojo.studio.focusGroups.get>
type Group = Data["groups"][number]

/**
 * studio.md §2.4: the course's "Change focus" groups, such as textbook
 * chapters or lectures. Students pick a whole group, never a single topic.
 */
export function FocusGroupsPanel({ courseId }: { courseId: Id<"dojoCourses"> }) {
  const data = useQuery(api.dojo.studio.focusGroups.get, { courseId })
  const setEnabled = useMutation(api.dojo.studio.focusGroups.setEnabled)
  const saveGroups = useMutation(api.dojo.studio.focusGroups.saveGroups)
  const { run, pending } = useRun()
  const [editing, setEditing] = useState<{ index: number | null } | null>(null)

  if (data === undefined) return <SketchLoader className="h-16" />

  const titleOf = new Map(data.topics.map((t) => [t.key, t.title]))
  const covered = new Set(data.groups.flatMap((g) => g.topicKeys))
  const uncovered = data.topics.filter((t) => !covered.has(t.key))

  function saveList(groups: Group[], done: string) {
    run(() => saveGroups({ courseId, groups }), done)
  }

  function move(index: number, by: -1 | 1) {
    const next = [...data!.groups]
    const [g] = next.splice(index, 1)
    next.splice(index + by, 0, g)
    saveList(next, "Order saved")
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">Focus groups</h2>
        <Button type="button" size="sm" onClick={() => setEditing({ index: null })}>
          Add group
        </Button>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={data.enabled}
          disabled={pending}
          onChange={(e) =>
            run(
              () => setEnabled({ courseId, enabled: e.target.checked }),
              e.target.checked ? "Students can choose a focus" : "Focus groups turned off"
            )
          }
        />
        Let students choose one of these groups in &ldquo;Change focus&rdquo;
      </label>
      {data.inherited ? (
        <p className="text-xs text-muted-foreground">
          Using the parent course&apos;s groups. Saving a change gives this fork its own.
        </p>
      ) : null}
      {data.groups.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No groups yet. Group topics by textbook chapter or lecture; students pick a
          whole group, never a single topic.
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-sm border border-border">
          {data.groups.map((g, i) => (
            <li key={g.key} className="flex flex-wrap items-center gap-3 px-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{g.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {g.topicKeys.map((k) => titleOf.get(k) ?? `${k} (not published)`).join(" · ")}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label={`Move ${g.title} up`}
                disabled={pending || i === 0}
                onClick={() => move(i, -1)}
              >
                ↑
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label={`Move ${g.title} down`}
                disabled={pending || i === data.groups.length - 1}
                onClick={() => move(i, 1)}
              >
                ↓
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditing({ index: i })}
              >
                Edit
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={pending}
                onClick={() =>
                  saveList(
                    data.groups.filter((_, j) => j !== i),
                    "Group deleted"
                  )
                }
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}
      {data.groups.length > 0 && uncovered.length > 0 ? (
        <p className="text-xs text-muted-foreground">
          Not in any group: {uncovered.map((t) => t.title).join(", ")}
        </p>
      ) : null}
      <GroupDialog
        key={editing ? String(editing.index) : "closed"}
        data={data}
        group={editing?.index != null ? data.groups[editing.index] : null}
        open={editing != null}
        onClose={() => setEditing(null)}
        onSave={(group) => {
          const groups =
            editing?.index != null
              ? data.groups.map((g, j) => (j === editing.index ? group : g))
              : [...data.groups, group]
          run(
            () => saveGroups({ courseId, groups }),
            editing?.index != null ? "Group updated" : "Group added",
            () => setEditing(null)
          )
        }}
        pending={pending}
      />
    </section>
  )
}

function GroupDialog({
  data,
  group,
  open,
  onClose,
  onSave,
  pending,
}: {
  data: Data
  group: Group | null
  open: boolean
  onClose: () => void
  onSave: (group: Group) => void
  pending: boolean
}) {
  const [title, setTitle] = useState(group?.title ?? "")
  const [chosen, setChosen] = useState<Set<string>>(() => new Set(group?.topicKeys))
  const options = [
    ...data.topics,
    ...data.unpublishedTopicKeys.map((key) => ({ key, title: `${key} (not published)` })),
  ]

  function toggle(key: string) {
    setChosen((s) => {
      const next = new Set(s)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85svh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{group ? "Edit group" : "Add group"}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Title
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Chapter 4: Continuous random variables"
            />
          </label>
          <fieldset className="space-y-1.5">
            <legend className="text-sm font-medium">Topics</legend>
            {options.map((t) => (
              <label key={t.key} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={chosen.has(t.key)}
                  onChange={() => toggle(t.key)}
                />
                <span className="min-w-0 truncate">{t.title}</span>
              </label>
            ))}
          </fieldset>
          <Button
            type="button"
            disabled={pending || !title.trim() || chosen.size === 0}
            onClick={() =>
              onSave({
                key: group?.key ?? "",
                title,
                // Course order, not click order.
                topicKeys: options.map((t) => t.key).filter((k) => chosen.has(k)),
              })
            }
          >
            {pending ? "Saving…" : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
