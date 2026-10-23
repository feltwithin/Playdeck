"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useMemo, useState, useTransition } from "react"
import {
  ArrowDown,
  ArrowUp,
  FilePlus,
  FolderInput,
  FolderPlus,
  ListPlus,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "@react-zero-ui/icon-sprite"

import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import {
  buildClassTree,
  moveItem,
  type FolderTree,
} from "@/features/takeaway/folder-structure"
import {
  createFolder,
  createTakeawayFromTitle,
  deleteFolder,
  deleteTakeawayById,
  newSectionId,
  placeTakeaway,
  reorderFolders,
  reorderTakeaways,
  updateFolder,
} from "@/features/takeaway/takeaway-mutations"
import type {
  TakeawayFolder,
  TakeawaySummary,
} from "@/features/takeaway/types"
import {
  Alert,
  AlertDescription,
  Banner,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  Input,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  toast,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Result = { ok: true } | { ok: false; error: string }

type NamePrompt = {
  title: string
  description?: string
  label: string
  initial: string
  submitLabel: string
  onSubmit: (value: string) => Promise<Result>
}

type ConfirmPrompt = {
  title: string
  description: string
  actionLabel: string
  onConfirm: () => Promise<Result>
}

type Props = {
  classId: string
  folders: TakeawayFolder[]
  takeaways: TakeawaySummary[]
}

/**
 * The teacher's view of a class's TakeAways: folders with sections, in the
 * order students see them, and the tools to arrange them.
 */
export function ClassLessonOrganizer({ classId, folders, takeaways }: Props) {
  const { user } = useAuthUser()
  const router = useRouter()
  const tree = useMemo(
    () => buildClassTree(folders, takeaways),
    [folders, takeaways]
  )
  const [prompt, setPrompt] = useState<NamePrompt | null>(null)
  const [confirm, setConfirm] = useState<ConfirmPrompt | null>(null)
  const [moving, setMoving] = useState<TakeawaySummary | null>(null)

  async function act(work: () => Promise<Result>, failTitle: string) {
    const r = await work()
    if (!r.ok) toast.error(failTitle, { description: r.error })
    return r
  }

  function newLessonPrompt(folder: TakeawayFolder, sectionId: string | null) {
    setPrompt({
      title: "New TakeAway",
      description: `It goes at the end of ${
        sectionId
          ? `"${folder.sections.find((s) => s.id === sectionId)?.title ?? ""}"`
          : `"${folder.name}"`
      }.`,
      label: "Title",
      initial: "",
      submitLabel: "Create",
      onSubmit: async (title) => {
        if (!user) return { ok: false, error: "Not signed in." }
        const r = await createTakeawayFromTitle(
          getConvexDb(),
          user.uid,
          classId,
          title,
          { folderId: folder.id, sectionId }
        )
        if (r.ok) router.push(`/presenter/takeaway/${classId}/${r.takeawayId}`)
        return r
      },
    })
  }

  function moveFolder(index: number, delta: -1 | 1) {
    const order = moveItem(
      tree.folders.map((f) => f.folder.id),
      index,
      delta
    )
    if (!order) return
    void act(
      () => reorderFolders(getConvexDb(), classId, order),
      "Could not move folder"
    )
  }

  function moveLesson(group: TakeawaySummary[], index: number, delta: -1 | 1) {
    const order = moveItem(
      group.map((l) => l.id),
      index,
      delta
    )
    if (!order) return
    void act(
      () => reorderTakeaways(getConvexDb(), classId, order),
      "Could not move TakeAway"
    )
  }

  function moveSection(folder: TakeawayFolder, index: number, delta: -1 | 1) {
    const sections = moveItem(folder.sections, index, delta)
    if (!sections) return
    void act(
      () => updateFolder(getConvexDb(), folder.id, { sections }),
      "Could not move section"
    )
  }

  function lessonRows(group: TakeawaySummary[]) {
    return (
      <ul className="divide-y divide-border">
        {group.map((lesson, index) => (
          <li key={lesson.id} className="flex items-center gap-2 py-2 pr-1 pl-3">
            <Link
              href={`/presenter/takeaway/${classId}/${lesson.id}`}
              className="min-w-0 flex-1 hover:underline"
            >
              <span className="block truncate text-sm font-medium">
                {lesson.title}
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {formatRelativeTimeShort(lesson.updatedAt)}
              </span>
            </Link>
            <Menu>
              <MenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Options for ${lesson.title}`}
                  >
                    <MoreHorizontal className="size-4" />
                  </Button>
                }
              />
              <MenuContent>
                <MenuItem
                  disabled={index === 0}
                  onClick={() => moveLesson(group, index, -1)}
                >
                  <ArrowUp className="size-4" />
                  Move up
                </MenuItem>
                <MenuItem
                  disabled={index === group.length - 1}
                  onClick={() => moveLesson(group, index, 1)}
                >
                  <ArrowDown className="size-4" />
                  Move down
                </MenuItem>
                <MenuItem onClick={() => setMoving(lesson)}>
                  <FolderInput className="size-4" />
                  Move to…
                </MenuItem>
                <MenuSeparator />
                <MenuItem
                  variant="destructive"
                  onClick={() =>
                    setConfirm({
                      title: "Delete this TakeAway?",
                      description: `"${lesson.title}" will be deleted. This cannot be undone.`,
                      actionLabel: "Delete",
                      onConfirm: () =>
                        deleteTakeawayById(
                          getConvexDb(),
                          user?.uid ?? "",
                          lesson.id
                        ),
                    })
                  }
                >
                  <Trash2 className="size-4" />
                  Delete
                </MenuItem>
              </MenuContent>
            </Menu>
          </li>
        ))}
      </ul>
    )
  }

  function folderBlock(entry: FolderTree, index: number) {
    const { folder } = entry
    return (
      <li
        key={folder.id}
        className="overflow-hidden rounded-sm border border-border bg-card"
      >
        <div className="flex items-center gap-3 border-b border-border px-3 py-2.5">
          <Banner
            seed={folder.id}
            kind="class"
            className="size-9 shrink-0 rounded-md"
          />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold">{folder.name}</h3>
            <p className="text-xs text-muted-foreground">
              {entry.lessons.length}{" "}
              {entry.lessons.length === 1 ? "lesson" : "lessons"}
              {folder.sections.length > 0
                ? ` · ${folder.sections.length} ${
                    folder.sections.length === 1 ? "section" : "sections"
                  }`
                : ""}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => newLessonPrompt(folder, null)}
          >
            <FilePlus className="size-3.5" />
            Lesson
          </Button>
          <Menu>
            <MenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Options for ${folder.name}`}
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              }
            />
            <MenuContent>
              <MenuItem
                onClick={() =>
                  setPrompt({
                    title: "Rename folder",
                    label: "Name",
                    initial: folder.name,
                    submitLabel: "Save",
                    onSubmit: (name) =>
                      updateFolder(getConvexDb(), folder.id, { name }),
                  })
                }
              >
                <Pencil className="size-4" />
                Rename
              </MenuItem>
              <MenuItem
                onClick={() =>
                  setPrompt({
                    title: "Add a section",
                    description: `Sections split "${folder.name}" into parts, shown top to bottom.`,
                    label: "Section title",
                    initial: "",
                    submitLabel: "Add",
                    onSubmit: (title) =>
                      updateFolder(getConvexDb(), folder.id, {
                        sections: [
                          ...folder.sections,
                          { id: newSectionId(), title: title.trim() },
                        ],
                      }),
                  })
                }
              >
                <ListPlus className="size-4" />
                Add section
              </MenuItem>
              <MenuItem
                disabled={index === 0}
                onClick={() => moveFolder(index, -1)}
              >
                <ArrowUp className="size-4" />
                Move up
              </MenuItem>
              <MenuItem
                disabled={index === tree.folders.length - 1}
                onClick={() => moveFolder(index, 1)}
              >
                <ArrowDown className="size-4" />
                Move down
              </MenuItem>
              <MenuSeparator />
              <MenuItem
                variant="destructive"
                onClick={() =>
                  setConfirm({
                    title: "Delete this folder?",
                    description: `Its ${entry.lessons.length} ${
                      entry.lessons.length === 1 ? "lesson moves" : "lessons move"
                    } out to the top level; no lesson is deleted.`,
                    actionLabel: "Delete folder",
                    onConfirm: () => deleteFolder(getConvexDb(), folder.id),
                  })
                }
              >
                <Trash2 className="size-4" />
                Delete folder
              </MenuItem>
            </MenuContent>
          </Menu>
        </div>

        {entry.lessons.length === 0 && folder.sections.length === 0 ? (
          <p className="px-3 py-3 text-sm text-muted-foreground">
            Empty. Students don&apos;t see a folder until it holds a lesson.
          </p>
        ) : null}

        {entry.groups.map((group) => {
          if (group.sectionId === null) return (
            <div key="top">{lessonRows(group.lessons)}</div>
          )
          const sectionIndex = folder.sections.findIndex(
            (s) => s.id === group.sectionId
          )
          const section = folder.sections[sectionIndex]
          if (!section) return null
          return (
            <div key={section.id} className="border-t border-border">
              <div className="flex items-center gap-2 bg-muted/40 py-1.5 pr-1 pl-3">
                <h4 className="min-w-0 flex-1 truncate text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {section.title}
                </h4>
                <Menu>
                  <MenuTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Options for section ${section.title}`}
                      >
                        <MoreHorizontal className="size-4" />
                      </Button>
                    }
                  />
                  <MenuContent>
                    <MenuItem onClick={() => newLessonPrompt(folder, section.id)}>
                      <FilePlus className="size-4" />
                      New lesson here
                    </MenuItem>
                    <MenuItem
                      onClick={() =>
                        setPrompt({
                          title: "Rename section",
                          label: "Section title",
                          initial: section.title,
                          submitLabel: "Save",
                          onSubmit: (title) =>
                            updateFolder(getConvexDb(), folder.id, {
                              sections: folder.sections.map((s) =>
                                s.id === section.id
                                  ? { ...s, title: title.trim() }
                                  : s
                              ),
                            }),
                        })
                      }
                    >
                      <Pencil className="size-4" />
                      Rename
                    </MenuItem>
                    <MenuItem
                      disabled={sectionIndex === 0}
                      onClick={() => moveSection(folder, sectionIndex, -1)}
                    >
                      <ArrowUp className="size-4" />
                      Move up
                    </MenuItem>
                    <MenuItem
                      disabled={sectionIndex === folder.sections.length - 1}
                      onClick={() => moveSection(folder, sectionIndex, 1)}
                    >
                      <ArrowDown className="size-4" />
                      Move down
                    </MenuItem>
                    <MenuSeparator />
                    <MenuItem
                      variant="destructive"
                      onClick={() =>
                        setConfirm({
                          title: "Delete this section?",
                          description: `Its lessons stay in "${folder.name}", above the sections.`,
                          actionLabel: "Delete section",
                          onConfirm: () =>
                            updateFolder(getConvexDb(), folder.id, {
                              sections: folder.sections.filter(
                                (s) => s.id !== section.id
                              ),
                            }),
                        })
                      }
                    >
                      <Trash2 className="size-4" />
                      Delete section
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </div>
              {group.lessons.length === 0 ? (
                <p className="px-3 py-2.5 text-sm text-muted-foreground">
                  No lessons yet.
                </p>
              ) : (
                lessonRows(group.lessons)
              )}
            </div>
          )
        })}
      </li>
    )
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">
          TakeAways ({takeaways.length})
        </h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            setPrompt({
              title: "New folder",
              description:
                "Group lessons into a folder, such as a unit or a lecture series. Students open it from the class page.",
              label: "Name",
              initial: "",
              submitLabel: "Create",
              onSubmit: (name) => createFolder(getConvexDb(), classId, name),
            })
          }
        >
          <FolderPlus className="size-3.5" />
          New folder
        </Button>
      </div>

      {takeaways.length === 0 && folders.length === 0 ? (
        <EmptyState
          title="No TakeAways yet"
          description="Create a Markdown lesson for this class, or a folder to hold a series."
        />
      ) : null}

      {tree.folders.length > 0 ? (
        <ul className="space-y-3">
          {tree.folders.map((entry, index) => folderBlock(entry, index))}
        </ul>
      ) : null}

      {tree.loose.length > 0 ? (
        <div className="space-y-2">
          {tree.folders.length > 0 ? (
            <h3 className="pt-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Not in a folder
            </h3>
          ) : null}
          <div className="rounded-sm border border-border">
            {lessonRows(tree.loose)}
          </div>
        </div>
      ) : null}

      <NameDialog prompt={prompt} onClose={() => setPrompt(null)} />
      <ConfirmDialog prompt={confirm} onClose={() => setConfirm(null)} />
      <MoveDialog
        lesson={moving}
        folders={tree.folders.map((f) => f.folder)}
        onClose={() => setMoving(null)}
      />
    </section>
  )
}

function NameDialog({
  prompt,
  onClose,
}: {
  prompt: NamePrompt | null
  onClose: () => void
}) {
  const [error, setError] = useState<string | undefined>()
  const [pending, startTransition] = useTransition()

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!prompt) return
    const value = String(new FormData(e.currentTarget).get("value") ?? "")
    if (!value.trim()) {
      setError(`${prompt.label} is required.`)
      return
    }
    startTransition(async () => {
      const r = await prompt.onSubmit(value)
      if (!r.ok) {
        setError(r.error)
        return
      }
      setError(undefined)
      onClose()
    })
  }

  return (
    <Dialog
      open={prompt != null}
      onOpenChange={(open) => {
        if (!open) {
          setError(undefined)
          onClose()
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{prompt?.title}</DialogTitle>
          {prompt?.description ? (
            <DialogDescription>{prompt.description}</DialogDescription>
          ) : null}
        </DialogHeader>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {error ? (
            <Alert variant="error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="organizerName" className="text-sm font-medium">
              {prompt?.label}
            </label>
            <Input
              key={prompt?.title}
              id="organizerName"
              name="value"
              required
              autoFocus
              defaultValue={prompt?.initial}
            />
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : prompt?.submitLabel}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function ConfirmDialog({
  prompt,
  onClose,
}: {
  prompt: ConfirmPrompt | null
  onClose: () => void
}) {
  const [pending, startTransition] = useTransition()

  function onConfirm() {
    if (!prompt) return
    startTransition(async () => {
      const r = await prompt.onConfirm()
      if (!r.ok) toast.error("Something went wrong", { description: r.error })
      onClose()
    })
  }

  return (
    <Dialog
      open={prompt != null}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{prompt?.title}</DialogTitle>
          <DialogDescription>{prompt?.description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={pending}
            onClick={onConfirm}
          >
            {pending ? "Working…" : prompt?.actionLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const SELECT_CLASS =
  "h-9 w-full rounded-sm border border-border bg-background px-2 text-sm"

function MoveDialog({
  lesson,
  folders,
  onClose,
}: {
  lesson: TakeawaySummary | null
  folders: TakeawayFolder[]
  onClose: () => void
}) {
  return (
    <Dialog
      open={lesson != null}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent>
        {lesson ? (
          <MoveForm
            key={lesson.id}
            lesson={lesson}
            folders={folders}
            onClose={onClose}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function MoveForm({
  lesson,
  folders,
  onClose,
}: {
  lesson: TakeawaySummary
  folders: TakeawayFolder[]
  onClose: () => void
}) {
  const [folderId, setFolderId] = useState(lesson.folderId ?? "")
  const [sectionId, setSectionId] = useState(lesson.sectionId ?? "")
  const [pending, startTransition] = useTransition()
  const folder = folders.find((f) => f.id === folderId)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    startTransition(async () => {
      const r = await placeTakeaway(getConvexDb(), lesson.id, {
        folderId: folderId || null,
        sectionId: sectionId || null,
      })
      if (!r.ok) {
        toast.error("Could not move TakeAway", { description: r.error })
        return
      }
      onClose()
    })
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Move &ldquo;{lesson.title}&rdquo;</DialogTitle>
        <DialogDescription>
          It goes at the end of the place you pick. Reorder it from its menu
          afterwards.
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="moveFolder" className="text-sm font-medium">
            Folder
          </label>
          <select
            id="moveFolder"
            value={folderId}
            onChange={(e) => {
              setFolderId(e.target.value)
              setSectionId("")
            }}
            className={SELECT_CLASS}
          >
            <option value="">Top level (no folder)</option>
            {folders.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
        {folder && folder.sections.length > 0 ? (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="moveSection" className="text-sm font-medium">
              Section
            </label>
            <select
              id="moveSection"
              value={sectionId}
              onChange={(e) => setSectionId(e.target.value)}
              className={SELECT_CLASS}
            >
              <option value="">Above the sections</option>
              {folder.sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
        ) : null}
        <Button type="submit" disabled={pending}>
          {pending ? "Moving…" : "Move"}
        </Button>
      </form>
    </>
  )
}
