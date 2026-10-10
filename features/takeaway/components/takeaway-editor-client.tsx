"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useCallback, useMemo, useState, useTransition } from "react"
import { ArrowLeft } from "@react-zero-ui/icon-sprite"

import { useAuthUser } from "@/features/live/auth-provider"
import { getConvexDb } from "@/features/live/convex-provider"
import { LessonBlockRunner } from "@/features/takeaway/components/lesson-block-runner"
import {
  displayBlocksFromParse,
  parseLessonMarkdownToBlocks,
} from "@/features/takeaway/parse-lesson-blocks"
import {
  handleEditorWillMount,
  PLAYDECK_PAPER_THEME,
} from "@/features/decks/monaco-paper-theme"
import { useDebouncedValue } from "@/features/decks/use-debounced-value"
import { updateTakeaway } from "@/features/takeaway/takeaway-mutations"
import { useClass, useTakeaway } from "@/features/takeaway/use-takeaway"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  buttonVariants,
  Input,
  Skeleton,
  cn,
  toast,
} from "@/design-system"

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <Skeleton className="h-full min-h-64 w-full" />,
})

type Props = {
  classId: string
  takeawayId: string
}

export function TakeawayEditorClient({ classId, takeawayId }: Props) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)
  const takeawayState = useTakeaway(takeawayId)
  const [title, setTitle] = useState("")
  const [markdown, setMarkdown] = useState("")
  const [hydrated, setHydrated] = useState(false)
  const [previewScrollRoot, setPreviewScrollRoot] =
    useState<HTMLDivElement | null>(null)
  const [pending, startTransition] = useTransition()

  // Adjust-state-during-render hydration: copy the remote lesson into the
  // editor once it loads, then let local edits own the fields (later remote
  // snapshots must not clobber typing).
  if (!hydrated && takeawayState.data) {
    setHydrated(true)
    setTitle(takeawayState.data.title)
    setMarkdown(takeawayState.data.markdown)
  }

  // Parse warning stays immediate (parse is sub-millisecond); the preview is
  // debounced so typing in Monaco never triggers a full lesson re-render.
  const parseResult = useMemo(
    () => parseLessonMarkdownToBlocks(markdown),
    [markdown]
  )
  const debouncedMarkdown = useDebouncedValue(markdown, 250)
  const previewParse = useMemo(
    () => parseLessonMarkdownToBlocks(debouncedMarkdown),
    [debouncedMarkdown]
  )
  const previewBlocks = useMemo(
    () => displayBlocksFromParse(previewParse, debouncedMarkdown),
    [previewParse, debouncedMarkdown]
  )

  const save = useCallback(() => {
    const db = getConvexDb()
    if (!db || !user) return
    startTransition(async () => {
      const r = await updateTakeaway(db, user.uid, takeawayId, {
        title,
        markdown,
      })
      if (!r.ok) {
        toast.error("Could not save", { description: r.error })
        return
      }
      toast.success("Saved")
    })
  }, [user, takeawayId, title, markdown])

  if (takeawayState.loading || classState.loading) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-5 py-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-[60vh] w-full" />
      </div>
    )
  }

  if (
    takeawayState.error ||
    !takeawayState.data ||
    (user && takeawayState.data.ownerId !== user.uid)
  ) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-6">
        <Alert variant="error">
          <AlertTitle>TakeAway not found</AlertTitle>
          <AlertDescription>
            {takeawayState.error?.message ??
              "You may not have access to this lesson."}
          </AlertDescription>
        </Alert>
        <Link
          href={`/presenter/takeaway/${classId}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-4 inline-flex"
          )}
        >
          Back
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-6xl flex-col gap-4 px-5 py-6 md:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <Link
            href={`/presenter/takeaway/${classId}`}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            {classState.data?.name ?? "Class"}
          </Link>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="max-w-md font-display text-lg font-medium md:text-lg"
            aria-label="TakeAway title"
          />
        </div>
        <Button
          type="button"
          size="lg"
          className="self-start px-4 sm:self-auto"
          onClick={save}
          disabled={pending}
        >
          {pending ? "Saving…" : "Save"}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Split cards with <code className="rounded bg-muted px-1">---</code> on
        its own line. MCQ: <code className="rounded bg-muted px-1">?</code>{" "}
        prompt, exactly five <code className="rounded bg-muted px-1">1.</code>–
        <code className="rounded bg-muted px-1">5.</code> options, then{" "}
        <code className="rounded bg-muted px-1">**Correct:**</code> and{" "}
        <code className="rounded bg-muted px-1">**Explain:**</code>. Typed
        answer: <code className="rounded bg-muted px-1">?</code> prompt, then{" "}
        <code className="rounded bg-muted px-1">**Answer:**</code> (an
        expression, or a <code className="rounded bg-muted px-1">pmatrix</code>{" "}
        for a matrix) and{" "}
        <code className="rounded bg-muted px-1">**Explain:**</code>.
      </p>

      {!parseResult.ok ? (
        <Alert variant="error">
          <AlertTitle>Parse warning</AlertTitle>
          <AlertDescription>{parseResult.error}</AlertDescription>
        </Alert>
      ) : null}

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-2">
        <div className="h-[50vh] overflow-hidden rounded-sm border border-border lg:h-[70vh]">
          <MonacoEditor
            height="100%"
            defaultLanguage="markdown"
            theme={PLAYDECK_PAPER_THEME}
            beforeMount={handleEditorWillMount}
            value={markdown}
            onChange={(v) => setMarkdown(v ?? "")}
            options={{
              minimap: { enabled: false },
              wordWrap: "on",
              fontSize: 13,
              lineNumbers: "on",
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>
        <div
          ref={setPreviewScrollRoot}
          className="max-h-[70vh] overflow-y-auto overscroll-contain rounded-sm border border-border bg-background p-4 lg:h-[70vh]"
        >
          <h2 className="mb-4 font-display text-lg font-semibold tracking-tight">
            {title || "Untitled"}
          </h2>
          <LessonBlockRunner
            blocks={previewBlocks}
            lessonId={takeawayId}
            scrollRoot={previewScrollRoot}
          />
        </div>
      </div>
    </div>
  )
}
