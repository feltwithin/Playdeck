"use client"

import { useConvex } from "convex/react"
import type { FunctionReturnType } from "convex/server"
import { useCallback, useEffect, useState } from "react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"

type HeatmapRow = FunctionReturnType<
  typeof api.dojo.teacher.progress.classHeatmap
>["page"][number]

export type PolledHeatmapStatus =
  | "LoadingFirstPage"
  | "LoadingMore"
  | "CanLoadMore"
  | "Exhausted"

const PAGE_SIZE = 25
/** How often an open heatmap re-reads the class while the tab is visible. */
export const HEATMAP_REFRESH_MS = 30_000

/**
 * The class heatmap, re-read every 30 seconds instead of subscribed. A live
 * subscription re-ran the whole page (every student's KP states) each time
 * any student on it answered, which during class is several times a second.
 */
export function usePolledHeatmap(
  classId: Id<"classes">,
  courseId: Id<"dojoCourses">
) {
  const convex = useConvex()
  const [pages, setPages] = useState(1)
  const [data, setData] = useState<{
    key: string
    rows: HeatmapRow[]
    isDone: boolean
  } | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const key = `${classId}:${courseId}:${pages}`

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const rows: HeatmapRow[] = []
        let cursor: string | null = null
        let isDone = false
        for (let i = 0; i < pages && !isDone; i++) {
          const page: FunctionReturnType<
            typeof api.dojo.teacher.progress.classHeatmap
          > = await convex.query(api.dojo.teacher.progress.classHeatmap, {
            classId,
            courseId,
            paginationOpts: { numItems: PAGE_SIZE, cursor },
          })
          rows.push(...page.page)
          cursor = page.continueCursor
          isDone = page.isDone
        }
        if (cancelled) return
        setData({ key, rows, isDone })
        setError(null)
      } catch (err) {
        if (cancelled) return
        setError(err instanceof Error ? err : new Error(String(err)))
      }
    }
    void load()
    const refresh = () => {
      if (document.visibilityState === "visible") void load()
    }
    const timer = window.setInterval(refresh, HEATMAP_REFRESH_MS)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      cancelled = true
      window.clearInterval(timer)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [convex, classId, courseId, pages, key])

  const loadMore = useCallback(() => setPages((n) => n + 1), [])

  const status: PolledHeatmapStatus =
    data === null
      ? "LoadingFirstPage"
      : data.key !== key
        ? "LoadingMore"
        : data.isDone
          ? "Exhausted"
          : "CanLoadMore"

  return { results: data?.rows ?? [], status, loadMore, error }
}
