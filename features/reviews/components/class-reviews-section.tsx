"use client"

import Link from "next/link"
import { useRef, useState, useTransition } from "react"
import {
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  FileUp,
  Merge,
  Pencil,
  Trash2,
} from "@react-zero-ui/icon-sprite"

import { getConvexDb } from "@/features/live/convex-provider"
import { ChangeStudentIdDialog } from "@/features/reviews/components/change-student-id-dialog"
import {
  deleteReviewSet,
  importGradrrZip,
  mergeReviewSets,
  renameReviewSet,
  setReviewSetPublished,
  type ImportProgress,
} from "@/features/reviews/reviews-mutations"
import {
  useMergePreview,
  useReviewSets,
  useReviewSetSummary,
} from "@/features/reviews/use-reviews"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  Input,
  Skeleton,
  cn,
  toast,
} from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

function formatPoints(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)))
}

/** Teacher view: import Gradrr exports and see who each result reaches. */
export function ClassReviewsSection({ classId }: { classId: string }) {
  const setsState = useReviewSets(classId)
  const fileRef = useRef<HTMLInputElement>(null)
  const [progress, setProgress] = useState<ImportProgress | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deletePending, startDeleteTransition] = useTransition()
  const [renameId, setRenameId] = useState<string | null>(null)
  const [mergeId, setMergeId] = useState<string | null>(null)

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return
    setProgress({ uploaded: 0, total: 0 })
    const r = await importGradrrZip(getConvexDb(), classId, file, setProgress)
    setProgress(null)
    if (!r.ok) {
      toast.error("Import failed", { description: r.error })
      return
    }
    toast.success(r.replaced ? "Reviews updated" : "Reviews imported", {
      description: `${r.title}: ${r.count} students`,
    })
  }

  function onDelete() {
    if (!deleteId) return
    startDeleteTransition(async () => {
      const r = await deleteReviewSet(getConvexDb(), deleteId)
      if (!r.ok) toast.error("Could not delete", { description: r.error })
      else toast.success("Reviews deleted")
      setDeleteId(null)
    })
  }

  async function onTogglePublished(id: string, published: boolean) {
    const r = await setReviewSetPublished(getConvexDb(), id, published)
    if (!r.ok) toast.error("Could not update", { description: r.error })
    else
      toast.success(published ? "Visible to students" : "Hidden from students")
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">
          Reviews ({setsState.data.length})
        </h2>
        <input
          ref={fileRef}
          type="file"
          accept=".zip,application/zip"
          className="hidden"
          onChange={onFile}
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={progress != null}
          onClick={() => fileRef.current?.click()}
        >
          <FileUp className="size-3.5" />
          {progress
            ? progress.total
              ? `Uploading ${progress.uploaded}/${progress.total}…`
              : "Reading…"
            : "Import from Gradrr"}
        </Button>
      </div>

      {setsState.loading ? (
        <Skeleton className="h-20 w-full" />
      ) : setsState.data.length === 0 ? (
        <EmptyState
          title="No reviews yet"
          description="In Gradrr, open an assignment and click “Export for TakeAway”, then import the zip here. Students see only their own result."
        />
      ) : (
        <ul className="divide-y divide-border rounded-sm border border-border">
          {setsState.data.map((set) => {
            const open = expanded === set._id
            return (
              <li key={set._id}>
                <div className="group flex items-center gap-2 px-3 py-2.5">
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 items-center gap-2 text-left"
                    aria-expanded={open}
                    onClick={() => setExpanded(open ? null : set._id)}
                  >
                    {open ? (
                      <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                    )}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {set.title}
                      </span>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        Imported {formatRelativeTimeShort(set.updatedAt)}
                        {set.published === false
                          ? " · Hidden from students"
                          : ""}
                      </span>
                    </span>
                  </button>
                  <div className="flex items-center opacity-100 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={
                        set.published === false
                          ? `Show ${set.title} to students`
                          : `Hide ${set.title} from students`
                      }
                      onClick={() =>
                        onTogglePublished(set._id, set.published === false)
                      }
                    >
                      {set.published === false ? (
                        <Eye className="size-3.5" />
                      ) : (
                        <EyeOff className="size-3.5" />
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Rename ${set.title}`}
                      onClick={() => setRenameId(set._id)}
                    >
                      <Pencil className="size-3.5" />
                    </Button>
                    {setsState.data.length > 1 ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Merge another set into ${set.title}`}
                        onClick={() => setMergeId(set._id)}
                      >
                        <Merge className="size-3.5" />
                      </Button>
                    ) : null}
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Delete ${set.title}`}
                      onClick={() => setDeleteId(set._id)}
                    >
                      <Trash2 className="size-3.5 text-destructive" />
                    </Button>
                  </div>
                </div>
                {open ? (
                  <ReviewSetRows classId={classId} reviewSetId={set._id} />
                ) : null}
              </li>
            )
          })}
        </ul>
      )}

      <Dialog
        open={deleteId != null}
        onOpenChange={(o) => {
          if (!o) setDeleteId(null)
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete these reviews?</DialogTitle>
            <DialogDescription>
              Students will no longer see these reviews. You can import them
              again from Gradrr.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={deletePending}
              onClick={() => setDeleteId(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={deletePending}
              onClick={onDelete}
            >
              {deletePending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <RenameDialog
        set={setsState.data.find((x) => x._id === renameId) ?? null}
        onClose={() => setRenameId(null)}
      />
      <MergeDialog
        target={setsState.data.find((x) => x._id === mergeId) ?? null}
        others={setsState.data.filter((x) => x._id !== mergeId)}
        onClose={() => setMergeId(null)}
      />
    </section>
  )
}

type SetDoc = ReturnType<typeof useReviewSets>["data"][number]

function RenameDialog({
  set,
  onClose,
}: {
  set: SetDoc | null
  onClose: () => void
}) {
  return (
    <Dialog
      open={set != null}
      onOpenChange={(o) => {
        if (!o) onClose()
      }}
    >
      <DialogContent>
        {set ? <RenameForm key={set._id} set={set} onClose={onClose} /> : null}
      </DialogContent>
    </Dialog>
  )
}

function RenameForm({ set, onClose }: { set: SetDoc; onClose: () => void }) {
  const [title, setTitle] = useState(set.title)
  const [pending, startTransition] = useTransition()

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    startTransition(async () => {
      const r = await renameReviewSet(getConvexDb(), set._id, title)
      if (!r.ok) {
        toast.error("Could not rename", { description: r.error })
        return
      }
      onClose()
    })
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <DialogHeader>
        <DialogTitle>Rename reviews</DialogTitle>
        <DialogDescription>
          Students see this title. Re-importing from Gradrr keeps your name.
        </DialogDescription>
      </DialogHeader>
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Title"
        autoFocus
      />
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={pending || !title.trim()}>
          {pending ? "Saving…" : "Save"}
        </Button>
      </DialogFooter>
    </form>
  )
}

function MergeDialog({
  target,
  others,
  onClose,
}: {
  target: SetDoc | null
  others: SetDoc[]
  onClose: () => void
}) {
  return (
    <Dialog
      open={target != null}
      onOpenChange={(o) => {
        if (!o) onClose()
      }}
    >
      <DialogContent>
        {target ? (
          <MergeForm
            key={target._id}
            target={target}
            others={others}
            onClose={onClose}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function MergeForm({
  target,
  others,
  onClose,
}: {
  target: SetDoc
  others: SetDoc[]
  onClose: () => void
}) {
  const [sourceId, setSourceId] = useState<string | null>(null)
  const [keep, setKeep] = useState<"keep_target" | "keep_source">("keep_target")
  const [pending, startTransition] = useTransition()
  const preview = useMergePreview(target._id, sourceId)
  const conflicts = preview.data?.conflicts ?? 0

  function onMerge() {
    if (!sourceId) return
    startTransition(async () => {
      const r = await mergeReviewSets(getConvexDb(), target._id, sourceId, keep)
      if (!r.ok) {
        toast.error("Could not merge", { description: r.error })
        return
      }
      toast.success("Sets merged", {
        description: `${r.moved} added${r.conflicts ? `, ${r.conflicts} duplicate${r.conflicts === 1 ? "" : "s"} resolved` : ""}`,
      })
      onClose()
    })
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Merge into “{target.title}”</DialogTitle>
        <DialogDescription>
          Pick a set to fold in. Its results move here and it is removed.
          Re-importing either Gradrr assignment later updates this set.
        </DialogDescription>
      </DialogHeader>
      <fieldset className="space-y-1">
        <legend className="sr-only">Set to merge in</legend>
        {others.map((o) => (
          <label
            key={o._id}
            className="flex cursor-pointer items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm has-[:checked]:bg-muted/60"
          >
            <input
              type="radio"
              name="merge-source"
              checked={sourceId === o._id}
              onChange={() => setSourceId(o._id)}
            />
            <span className="truncate">{o.title}</span>
          </label>
        ))}
      </fieldset>
      {sourceId && preview.data ? (
        <div className="space-y-2 text-sm">
          <p className="text-muted-foreground tabular-nums">
            {preview.data.total} students after merging
            {conflicts > 0
              ? `; ${conflicts} appear in both sets.`
              : "; no overlap."}
          </p>
          {conflicts > 0 ? (
            <fieldset className="space-y-1">
              <legend className="sr-only">Duplicates</legend>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="merge-keep"
                  checked={keep === "keep_target"}
                  onChange={() => setKeep("keep_target")}
                />
                Keep the result in “{target.title}”
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="merge-keep"
                  checked={keep === "keep_source"}
                  onChange={() => setKeep("keep_source")}
                />
                Keep the result from the set being merged in
              </label>
            </fieldset>
          ) : null}
        </div>
      ) : null}
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button type="button" disabled={pending || !sourceId} onClick={onMerge}>
          {pending ? "Merging…" : "Merge"}
        </Button>
      </DialogFooter>
    </>
  )
}

type SortKey = "id" | "score" | "unlinked"

function ReviewSetRows({
  classId,
  reviewSetId,
}: {
  classId: string
  reviewSetId: string
}) {
  const state = useReviewSetSummary(reviewSetId)
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<SortKey>("id")
  const [fixing, setFixing] = useState<{
    reviewId: string
    studentId: string
    memberName: string | null
  } | null>(null)
  if (state.loading) return <Skeleton className="mx-3 mb-3 h-16" />
  const rows = state.data?.rows ?? []
  const unlinked = rows.filter((r) => r.memberName == null).length

  const needle = query.trim().toLowerCase()
  const shown = rows
    .filter(
      (r) =>
        !needle ||
        r.studentId.includes(needle) ||
        (r.memberName ?? "").toLowerCase().includes(needle)
    )
    .sort((a, b) => {
      if (sort === "score") return b.score - a.score
      if (sort === "unlinked") {
        const d = Number(a.memberName != null) - Number(b.memberName != null)
        if (d !== 0) return d
      }
      return a.studentId.localeCompare(b.studentId)
    })

  return (
    <div className="space-y-2 px-3 pb-3">
      {unlinked > 0 ? (
        <p className="text-xs text-muted-foreground">
          {unlinked} of {rows.length} not linked to a class member yet. They
          appear once the student joins and their student ID is set. If an ID
          looks mistyped, use Fix ID. Change ID reassigns any result.
        </p>
      ) : null}
      {rows.length > 1 ? (
        <div className="flex items-center gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID or name"
            aria-label="Search results"
            className="h-8 text-sm"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort results"
            className="h-8 rounded-sm border border-border bg-background px-2 text-sm"
          >
            <option value="id">By ID</option>
            <option value="score">Highest score</option>
            <option value="unlinked">Not linked first</option>
          </select>
        </div>
      ) : null}
      <ul className="divide-y divide-border rounded-sm border border-border text-sm">
        {shown.map((r) => (
          <li key={r.reviewId} className="flex items-center hover:bg-muted/40">
            <Link
              href={`/presenter/takeaway/${classId}/reviews/${r.reviewId}`}
              className="flex min-w-0 flex-1 items-center justify-between gap-3 px-3 py-2"
            >
              <span className="min-w-0 truncate">
                <span className="font-mono tabular-nums">{r.studentId}</span>
                <span
                  className={cn(
                    "ml-2",
                    r.memberName ? "" : "text-muted-foreground italic"
                  )}
                >
                  {r.memberName ?? "not linked"}
                </span>
              </span>
              <span className="shrink-0 tabular-nums">
                {formatPoints(r.score)}
                {r.maxScore != null ? ` / ${formatPoints(r.maxScore)}` : ""}
              </span>
            </Link>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="mr-2 shrink-0"
              onClick={() =>
                setFixing({
                  reviewId: r.reviewId,
                  studentId: r.studentId,
                  memberName: r.memberName,
                })
              }
            >
              {r.memberName == null ? "Fix ID" : "Change ID"}
            </Button>
          </li>
        ))}
        {shown.length === 0 ? (
          <li className="px-3 py-2 text-muted-foreground">No matches.</li>
        ) : null}
      </ul>

      {fixing ? (
        <ChangeStudentIdDialog
          key={fixing.reviewId}
          open
          reviewId={fixing.reviewId}
          currentId={fixing.studentId}
          memberName={fixing.memberName}
          onOpenChange={(o) => {
            if (!o) setFixing(null)
          }}
        />
      ) : null}
    </div>
  )
}
