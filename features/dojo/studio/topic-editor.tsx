"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useMutation, useQuery } from "convex/react"
import type { OnMount } from "@monaco-editor/react"
import type * as monaco from "monaco-editor"

import { api } from "@/convex/_generated/api"
import type { Doc } from "@/convex/_generated/dataModel"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  buttonVariants,
  cn,
} from "@/design-system"
import {
  parseTopic,
  type DojoIssue,
  type ParsedItem,
  type ParsedTopic,
} from "@/features/dojo/content/parse-topic"
import { handleEditorWillMount, PLAYDECK_PAPER_THEME } from "@/features/decks/monaco-paper-theme"
import { useDebouncedValue } from "@/features/decks/use-debounced-value"
import { toErrorMessage } from "@/features/live/mutation-errors"
import { LessonBlockRunner } from "@/features/takeaway/components/lesson-block-runner"

import { SolutionSteps } from "../solution-steps"
import { itemToLessonBlock } from "./preview-blocks"
import { Pill, StudioHeader, useCourseBySlug } from "./studio-ui"
import { SketchLoader } from "../sketch-loader"

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <SketchLoader className="h-full min-h-64" />,
})

const AUTOSAVE_MS = 800

/** /studio/dojo/[slug]/content/[topic] (docs/dojo/studio.md §2.4). */
export function DojoTopicEditor({
  slug,
  topicKey,
  initialLine,
}: {
  slug: string
  topicKey: string
  initialLine?: number
}) {
  const course = useCourseBySlug(slug)
  const source = useQuery(
    api.dojo.studio.content.getTopicSource,
    course ? { courseId: course._id, topicKey } : "skip"
  )
  if (course === undefined || (course && source === undefined)) {
    return (
      <div className="mx-auto w-full max-w-7xl space-y-4 px-4 py-6">
        <SketchLoader className="h-[70vh]" />
      </div>
    )
  }
  if (!course || !source) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-6">
        <Alert variant="error">
          <AlertTitle>Topic not found</AlertTitle>
          <AlertDescription>
            {course ? `“${topicKey}” is not a topic of ${course.title}.` : `No course has the slug “${slug}”.`}
          </AlertDescription>
        </Alert>
      </div>
    )
  }
  return <SourceEditor key={source._id} slug={slug} courseTitle={course.title} source={source} initialLine={initialLine} />
}

function SourceEditor({
  slug,
  courseTitle,
  source,
  initialLine,
}: {
  slug: string
  courseTitle: string
  source: Doc<"dojoTopicSources">
  initialLine?: number
}) {
  const saveSource = useMutation(api.dojo.studio.content.saveTopicSource)
  const draftFromTopic = useMutation(api.dojo.studio.drafts.draftFromTopic)
  const router = useRouter()
  const [drafting, setDrafting] = useState(false)
  const [draftError, setDraftError] = useState<string | null>(null)
  const save = useCallback(
    (markdown: string) => saveSource({ sourceId: source._id, markdown }),
    [saveSource, source._id]
  )
  return (
    <TopicWorkbench
      initialMarkdown={source.markdown}
      save={save}
      initialLine={initialLine}
      back={{ href: `/studio/dojo/${slug}`, label: courseTitle }}
      title={source.topicKey}
      actions={
        <>
          {draftError ? <span className="text-xs text-destructive">{draftError}</span> : null}
          <Button
            variant="outline"
            pending={drafting}
            onClick={async () => {
              setDrafting(true)
              setDraftError(null)
              try {
                const draftId = await draftFromTopic({
                  courseId: source.courseId,
                  topicKey: source.topicKey,
                })
                router.push(`/studio/dojo/drafts/${draftId}`)
              } catch (err) {
                setDraftError(toErrorMessage(err) ?? "Could not open a draft.")
                setDrafting(false)
              }
            }}
          >
            Draft changes
          </Button>
          <Link href={`/studio/dojo/${slug}/publish`} className={buttonVariants({ variant: "outline" })}>
            Review &amp; publish
          </Link>
        </>
      }
    />
  )
}

type SaveState = "idle" | "saving" | "error"

/**
 * The Markdown editor with autosave, live parse markers and the lesson /
 * practice preview. Shared by the topic editor and the drafts review.
 * Key it by the document so a different one starts fresh.
 */
export function TopicWorkbench({
  initialMarkdown,
  save,
  initialLine,
  back,
  title,
  actions,
  aside,
  onSaved,
}: {
  initialMarkdown: string
  save: (markdown: string) => Promise<unknown>
  initialLine?: number
  back: { href: string; label: string }
  title: ReactNode
  actions?: ReactNode
  /** Extra panel under the header (the drafts page's commit panel). */
  aside?: ReactNode
  /** After each successful autosave, with the saved text. */
  onSaved?: (markdown: string) => void
}) {
  // Local edits own the text after the first load; later remote snapshots
  // must not clobber typing.
  const [markdown, setMarkdown] = useState(initialMarkdown)
  const [savedMarkdown, setSavedMarkdown] = useState(initialMarkdown)
  const [saveState, setSaveState] = useState<SaveState>("idle")
  const [saveError, setSaveError] = useState<string | null>(null)
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null)
  const monacoRef = useRef<typeof monaco | null>(null)

  const debounced = useDebouncedValue(markdown, AUTOSAVE_MS)
  useEffect(() => {
    if (debounced === savedMarkdown) return
    let cancelled = false
    // eslint-disable-next-line react-hooks/set-state-in-effect -- autosave status mirrors an async save
    setSaveState("saving")
    save(debounced)
      .then(() => {
        setSavedMarkdown(debounced)
        onSaved?.(debounced)
        if (!cancelled) {
          setSaveState("idle")
          setSaveError(null)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setSaveState("error")
          setSaveError(toErrorMessage(err) ?? "Could not save.")
        }
      })
    return () => {
      cancelled = true
    }
  }, [debounced, savedMarkdown, save, onSaved])

  // Warn before leaving with unsaved text.
  const dirty = markdown !== savedMarkdown
  useEffect(() => {
    if (!dirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", onBeforeUnload)
    return () => window.removeEventListener("beforeunload", onBeforeUnload)
  }, [dirty])

  const previewMarkdown = useDebouncedValue(markdown, 250)
  const parsed = useMemo(() => parseTopic(previewMarkdown), [previewMarkdown])

  // Parser issues as Monaco markers.
  useEffect(() => {
    const editor = editorRef.current
    const m = monacoRef.current
    const model = editor?.getModel()
    if (!m || !model) return
    const toMarker = (issue: DojoIssue, severity: monaco.MarkerSeverity): monaco.editor.IMarkerData => {
      const line = Math.min(Math.max(issue.line, 1), model.getLineCount())
      return {
        severity,
        message: issue.message,
        startLineNumber: line,
        endLineNumber: line,
        startColumn: 1,
        endColumn: model.getLineMaxColumn(line),
      }
    }
    m.editor.setModelMarkers(model, "dojo", [
      ...parsed.errors.map((e) => toMarker(e, m.MarkerSeverity.Error)),
      ...parsed.warnings.map((w) => toMarker(w, m.MarkerSeverity.Warning)),
    ])
  }, [parsed])

  const revealLine = useCallback((line: number) => {
    const editor = editorRef.current
    if (!editor) return
    editor.revealLineInCenter(line)
    editor.setPosition({ lineNumber: line, column: 1 })
    editor.focus()
  }, [])

  const onMount: OnMount = (editor, m) => {
    editorRef.current = editor
    monacoRef.current = m
    if (initialLine) revealLine(initialLine)
  }

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-7xl flex-col gap-4 px-4 py-6 md:px-6">
      <StudioHeader
        back={back}
        title={title}
        subtitle={<SaveStatus state={saveState} dirty={dirty} error={saveError} />}
        actions={actions}
      />
      {aside}
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-2">
        <div className="h-[55vh] overflow-hidden rounded-sm border border-border lg:h-[78vh]">
          <MonacoEditor
            height="100%"
            defaultLanguage="markdown"
            theme={PLAYDECK_PAPER_THEME}
            beforeMount={handleEditorWillMount}
            onMount={onMount}
            value={markdown}
            onChange={(v) => setMarkdown(v ?? "")}
            options={{
              minimap: { enabled: false },
              wordWrap: "on",
              fontSize: 13,
              lineNumbers: "on",
              scrollBeyondLastLine: false,
              automaticLayout: true,
              glyphMargin: true,
            }}
          />
        </div>
        <Preview errors={parsed.errors} warnings={parsed.warnings} topic={parsed.topic} onLine={revealLine} />
      </div>
    </div>
  )
}

function SaveStatus({ state, dirty, error }: { state: SaveState; dirty: boolean; error: string | null }) {
  if (state === "error") return <span className="text-destructive">Not saved: {error}</span>
  if (state === "saving") return <span>Saving…</span>
  if (dirty) return <span>Unsaved changes</span>
  return <span>All changes saved</span>
}

// ---------------------------------------------------------------------------
// Preview
// ---------------------------------------------------------------------------

type Tab = "issues" | "lessons" | "practice"

function Preview({
  topic,
  errors,
  warnings,
  onLine,
}: {
  topic: ParsedTopic | null
  errors: DojoIssue[]
  warnings: DojoIssue[]
  onLine: (line: number) => void
}) {
  const [tab, setTab] = useState<Tab>("issues")
  const [scrollRoot, setScrollRoot] = useState<HTMLDivElement | null>(null)
  const tabs: [Tab, string][] = [
    ["issues", `Overview${errors.length ? ` · ${errors.length} errors` : ""}`],
    ["lessons", `Lessons${topic ? ` · ${topic.lessons.length}` : ""}`],
    ["practice", `Practice${topic ? ` · ${topic.items.length}` : ""}`],
  ]
  return (
    <div className="flex h-[78vh] min-h-0 flex-col overflow-hidden rounded-sm border border-border">
      <div role="tablist" className="flex gap-1 border-b border-border bg-muted/40 p-1">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "rounded-sm px-3 py-1.5 text-sm",
              tab === id ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div ref={setScrollRoot} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
        {tab === "issues" ? (
          <IssuesPanel topic={topic} errors={errors} warnings={warnings} onLine={onLine} />
        ) : !topic ? (
          <p className="text-sm text-muted-foreground">Fix the front matter to see the preview.</p>
        ) : tab === "lessons" ? (
          <LessonsPanel topic={topic} scrollRoot={scrollRoot} onLine={onLine} />
        ) : (
          <PracticePanel topic={topic} scrollRoot={scrollRoot} onLine={onLine} />
        )}
      </div>
    </div>
  )
}

function IssueList({
  issues,
  tone,
  onLine,
}: {
  issues: DojoIssue[]
  tone: "bad" | "warn"
  onLine: (line: number) => void
}) {
  return (
    <ul className="space-y-1 text-sm">
      {issues.map((issue, i) => (
        <li key={i}>
          <button
            type="button"
            onClick={() => onLine(issue.line)}
            className="flex w-full gap-2 rounded-sm px-1 py-0.5 text-left hover:bg-muted"
          >
            <Pill tone={tone}>line {issue.line}</Pill>
            <span>{issue.message}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function IssuesPanel({
  topic,
  errors,
  warnings,
  onLine,
}: {
  topic: ParsedTopic | null
  errors: DojoIssue[]
  warnings: DojoIssue[]
  onLine: (line: number) => void
}) {
  return (
    <div className="space-y-5">
      {errors.length === 0 && warnings.length === 0 ? (
        <Alert variant="success">
          <AlertDescription>No errors or warnings in this topic.</AlertDescription>
        </Alert>
      ) : null}
      {errors.length > 0 ? (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold">Errors (block publishing)</h3>
          <IssueList issues={errors} tone="bad" onLine={onLine} />
        </section>
      ) : null}
      {warnings.length > 0 ? (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold">Warnings</h3>
          <IssueList issues={warnings} tone="warn" onLine={onLine} />
        </section>
      ) : null}
      {topic ? (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold">
            {topic.extends ? (
              <>Adds to the parent topic “{topic.key}”</>
            ) : (
              <>
                {topic.title} <span className="font-normal text-muted-foreground">· order {topic.order}</span>
              </>
            )}
          </h3>
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-muted-foreground">
              <tr>
                <th className="py-1 pr-2 font-medium">KP</th>
                <th className="py-1 pr-2 font-medium">Prerequisites</th>
                <th className="py-1 pr-2 font-medium">Items</th>
                <th className="py-1 font-medium">d 1–5</th>
              </tr>
            </thead>
            <tbody>
              {outlineKps(topic).map((kp) => {
                const items = topic.items.filter((i) => i.kp === kp.key && i.status === "active")
                const byD = [1, 2, 3, 4, 5].map((d) => items.filter((i) => i.difficulty === d).length)
                return (
                  <tr key={kp.key} className="border-t border-border align-top">
                    <td className="py-1.5 pr-2">
                      <button type="button" className="text-left hover:underline" onClick={() => onLine(kp.line)}>
                        <div className="font-medium">{kp.key}</div>
                        <div className="text-xs text-muted-foreground">{kp.title}</div>
                      </button>
                    </td>
                    <td className="py-1.5 pr-2 text-xs">{kp.prerequisites.join(", ") || "—"}</td>
                    <td className="py-1.5 pr-2 tabular-nums">{items.length}</td>
                    <td className="py-1.5 font-mono text-xs tabular-nums">{byD.join(" · ")}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      ) : null}
    </div>
  )
}

/** The topic's KPs, or for an extension the parent KPs its items use. */
function outlineKps(topic: ParsedTopic): ParsedTopic["kps"] {
  if (!topic.extends) return topic.kps
  const lines = new Map<string, number>()
  for (const item of topic.items) if (!lines.has(item.kp)) lines.set(item.kp, item.line)
  return [...lines].map(([key, line]) => ({ key, title: "Parent KP", prerequisites: [], from: [], line }))
}

function KpFilter({
  topic,
  value,
  onChange,
  allLabel,
}: {
  topic: ParsedTopic
  value: string
  onChange: (v: string) => void
  allLabel: string
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-8 rounded-sm border border-border bg-background px-2 text-sm"
      aria-label="Filter by KP"
    >
      <option value="">{allLabel}</option>
      {outlineKps(topic).map((kp) => (
        <option key={kp.key} value={kp.key}>
          {kp.key}
        </option>
      ))}
    </select>
  )
}

function LessonsPanel({
  topic,
  scrollRoot,
  onLine,
}: {
  topic: ParsedTopic
  scrollRoot: HTMLDivElement | null
  onLine: (line: number) => void
}) {
  const [lessonId, setLessonId] = useState(topic.lessons[0]?.id ?? "")
  const [kp, setKp] = useState("")
  const lesson = topic.lessons.find((l) => l.id === lessonId) ?? topic.lessons[0]
  if (!lesson) return <p className="text-sm text-muted-foreground">No lessons yet.</p>
  // With a KP chosen: general tutorials plus that KP's tutorials, examples and checks.
  const blocks = lesson.blocks.filter((b) => !kp || !b.kp || b.kp === kp)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={lesson.id}
          onChange={(e) => setLessonId(e.target.value)}
          className="h-8 rounded-sm border border-border bg-background px-2 text-sm"
          aria-label="Lesson"
        >
          {topic.lessons.map((l) => (
            <option key={l.id} value={l.id}>
              {l.kind} · {l.id}
            </option>
          ))}
        </select>
        <KpFilter topic={topic} value={kp} onChange={setKp} allLabel="All blocks" />
        <span className="text-xs text-muted-foreground">
          {lesson.title} · {lesson.minutes} min
        </span>
      </div>
      <ol className="flex flex-wrap gap-1 text-xs">
        {blocks.map((b, i) => (
          <li key={i}>
            <button type="button" onClick={() => onLine(b.line)}>
              <Pill tone={b.role === "check" ? "warn" : b.role === "example" ? "good" : "neutral"}>
                {i + 1}. {b.role}
                {b.kp ? ` · ${b.kp}` : ""}
                {b.checkId ? ` · ${b.checkId}` : ""}
              </Pill>
            </button>
          </li>
        ))}
      </ol>
      <LessonBlockRunner
        key={`${lesson.id}:${kp}`}
        blocks={blocks.map((b) => b.block)}
        lessonId={`dojo-preview:${lesson.id}:${kp}`}
        scrollRoot={scrollRoot}
        answered
      />
    </div>
  )
}

function PracticePanel({
  topic,
  scrollRoot,
  onLine,
}: {
  topic: ParsedTopic
  scrollRoot: HTMLDivElement | null
  onLine: (line: number) => void
}) {
  const [kp, setKp] = useState(topic.kps[0]?.key ?? "")
  const items = topic.items.filter((i) => !kp || i.kp === kp).sort((a, b) => a.difficulty - b.difficulty)
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <KpFilter topic={topic} value={kp} onChange={setKp} allLabel="All KPs" />
        <span className="text-xs text-muted-foreground">{items.length} items, easiest first</span>
      </div>
      {items.map((item) => (
        <ItemPreview key={item.id} item={item} scrollRoot={scrollRoot} onLine={onLine} />
      ))}
    </div>
  )
}

function ItemPreview({
  item,
  scrollRoot,
  onLine,
}: {
  item: ParsedItem
  scrollRoot: HTMLDivElement | null
  onLine: (line: number) => void
}) {
  const block = useMemo(() => itemToLessonBlock(item), [item])
  return (
    <div className="space-y-2 border-t border-border pt-3">
      <button type="button" onClick={() => onLine(item.line)} className="flex flex-wrap items-center gap-1.5">
        <Pill>{item.id}</Pill>
        <Pill>d={item.difficulty}</Pill>
        <Pill>{item.format}</Pill>
        {item.status === "paused" ? <Pill tone="warn">paused</Pill> : null}
        {item.solutionSteps ? <Pill tone="good">{item.solutionSteps.length} solution steps</Pill> : null}
      </button>
      <LessonBlockRunner blocks={[block]} lessonId={`dojo-preview:${item.id}`} scrollRoot={scrollRoot} answered />
      {item.solutionSteps ? <SolutionSteps steps={item.solutionSteps} /> : null}
    </div>
  )
}
