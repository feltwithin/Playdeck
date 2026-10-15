import { useState } from "react"
import { useQuery } from "convex/react"
import type { FunctionReference, FunctionReturnType } from "convex/server"

/**
 * `useQuery` that holds its last result while new args load. Plain `useQuery`
 * returns `undefined` on every args change, so a ticking `nowMs` would blank
 * the screen (and remount everything under the loader) once a minute.
 * Uncached on purpose: the cache keeps each old `nowMs` subscription alive
 * for 5 minutes, re-running the whole query on every answer meanwhile.
 */
export function useStableQuery<Query extends FunctionReference<"query">>(
  query: Query,
  args: Query["_args"] | "skip"
): FunctionReturnType<Query> | undefined {
  const result = useQuery(query, args)
  const [last, setLast] = useState(result)
  if (result !== undefined && result !== last) setLast(result)
  return result ?? last
}
