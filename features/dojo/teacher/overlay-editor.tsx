"use client"

import { useMutation, useQuery } from "convex/react"
import type { FunctionReturnType } from "convex/server"
import { useMemo, useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Button } from "@/design-system"

import { useRun } from "./use-run"
import { SketchLoader } from "../sketch-loader"

type Props = { classId: Id<"classes">; courseId: Id<"dojoCourses"> }

/** Wrapper keyed by the saved overlay so local edits reset after a save elsewhere. */
export function OverlayEditor({ classId, courseId }: Props) {
  const overlay = useQuery(api.dojo.teacher.links.getOverlay, { classId, courseId })
  if (overlay === undefined) return <SketchLoader className="h-48" />
  if (overlay === null) return null
  const key = JSON.stringify([
    overlay.disabledTopicIds,
    overlay.disabledKpIds,
    overlay.disabledLessonIds,
    overlay.override,
  ])
  return <Editor key={`${courseId}:${key}`} classId={classId} courseId={courseId} overlay={overlay} />
}

type Overlay = NonNullable<FunctionReturnType<typeof api.dojo.teacher.links.getOverlay>>

function toggle<T>(set: Set<T>, id: T): Set<T> {
  const next = new Set(set)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}

function Editor({ classId, courseId, overlay }: Props & { overlay: Overlay }) {
  const save = useMutation(api.dojo.teacher.links.updateOverlay)
  const { run, pending } = useRun()
  const [topics, setTopics] = useState(() => new Set<string>(overlay.disabledTopicIds))
  const [kps, setKps] = useState(() => new Set<string>(overlay.disabledKpIds))
  const [lessons, setLessons] = useState(() => new Set<string>(overlay.disabledLessonIds))
  const [target, setTarget] = useState<number | undefined>(overlay.override.targetSuccess)
  const [retention, setRetention] = useState<number | undefined>(
    overlay.override.fsrsRequestRetention
  )

  /** KPs that are off, directly or because their topic is, with enabled dependents. */
  const warnings = useMemo(() => {
    const off = new Set<string>()
    for (const t of overlay.topics) {
      for (const k of t.kps) if (topics.has(t.id) || kps.has(k.id)) off.add(k.id)
    }
    const all = overlay.topics.flatMap((t) => t.kps)
    return all
      .filter((k) => off.has(k.id))
      .map((k) => ({
        title: k.title,
        count: all.filter((o) => !off.has(o.id) && o.prerequisiteKpIds.includes(k.id)).length,
      }))
      .filter((w) => w.count > 0)
  }, [overlay.topics, topics, kps])

  const { targetSuccess: tRange, fsrsRequestRetention: rRange } = overlay.ranges

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-sm font-semibold">Tune {overlay.courseTitle} for this class</h2>
        <p className="text-xs text-muted-foreground">
          Turned-off items are hidden from your students. They can still be routed to a
          prerequisite if they need it.
        </p>
      </div>

      <div className="space-y-3 rounded-sm border border-border p-3">
        {overlay.topics.map((t) => (
          <div key={t.id} className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={!topics.has(t.id)}
                onChange={() => setTopics((s) => toggle(s, t.id))}
              />
              {t.title}
            </label>
            <ul className="ml-6 space-y-1">
              {t.kps.map((k) => (
                <li key={k.id}>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      disabled={topics.has(t.id)}
                      checked={!topics.has(t.id) && !kps.has(k.id)}
                      onChange={() => setKps((s) => toggle(s, k.id))}
                    />
                    {k.title}
                  </label>
                </li>
              ))}
              {t.lessons.map((l) => (
                <li key={l.id}>
                  <label className="flex items-center gap-2 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      disabled={topics.has(t.id)}
                      checked={!topics.has(t.id) && !lessons.has(l.id)}
                      onChange={() => setLessons((s) => toggle(s, l.id))}
                    />
                    Lesson: {l.title}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {warnings.length > 0 ? (
        <ul className="space-y-1 rounded-sm border border-amber-500/50 p-3 text-sm">
          {warnings.map((w) => (
            <li key={w.title}>
              {w.count} enabled {w.count === 1 ? "skill builds" : "skills build"} on “{w.title}”.
              Students will still be routed here if they need it.
            </li>
          ))}
        </ul>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Slider
          label="Practice difficulty"
          low="Tougher"
          high="Gentler"
          range={tRange}
          value={target}
          fallback={overlay.defaults.targetSuccess}
          onChange={setTarget}
        />
        <Slider
          label="Review frequency"
          low="Lighter"
          high="Stronger memory"
          range={rRange}
          value={retention}
          fallback={overlay.defaults.fsrsRequestRetention}
          onChange={setRetention}
        />
      </div>

      <Button
        type="button"
        disabled={pending}
        onClick={() =>
          run(
            () =>
              save({
                classId,
                courseId,
                disabledTopicIds: [...topics] as Id<"dojoTopics">[],
                disabledKpIds: [...kps] as Id<"dojoKps">[],
                disabledLessonIds: [...lessons] as Id<"dojoLessons">[],
                targetSuccess: target,
                fsrsRequestRetention: retention,
              }),
            "Saved"
          )
        }
      >
        {pending ? "Saving…" : "Save changes"}
      </Button>
    </section>
  )
}

function Slider({
  label,
  low,
  high,
  range,
  value,
  fallback,
  onChange,
}: {
  label: string
  low: string
  high: string
  range: { min: number; max: number }
  value: number | undefined
  fallback: number
  onChange: (v: number | undefined) => void
}) {
  const id = `slider-${label.replace(/\s+/g, "-").toLowerCase()}`
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        {value != null ? (
          <button
            type="button"
            className="text-xs text-muted-foreground underline"
            onClick={() => onChange(undefined)}
          >
            Use course default
          </button>
        ) : (
          <span className="text-xs text-muted-foreground">Course default</span>
        )}
      </div>
      <input
        id={id}
        type="range"
        className="w-full"
        min={range.min}
        max={range.max}
        step={0.01}
        value={value ?? Math.min(Math.max(fallback, range.min), range.max)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{low}</span>
        <span>{high}</span>
      </div>
      <p className="text-xs text-muted-foreground">
        Applies when it is below the course default ({Math.round(fallback * 100)}%).
      </p>
    </div>
  )
}
