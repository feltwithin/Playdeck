import { ClearSkyBackground } from "../clear-sky-background"
import { cn } from "../../lib/utils"
import { Spinner } from "./spinner"

function GlassLoaderPill({
  label,
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label ?? "Loading"}
      className={cn(
        "glass-panel inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium",
        className
      )}
    >
      <Spinner />
      <span>{label ?? "Loading…"}</span>
    </div>
  )
}

/** Full-page loader: clear sky with a frosted pill. Replaces bare spinners. */
function GlassLoader({
  label,
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-h-svh items-center justify-center px-6",
        className
      )}
    >
      <ClearSkyBackground />
      <GlassLoaderPill label={label} />
    </div>
  )
}

/** In-place loader for panels that sit on an existing background. */
function GlassLoaderInline({
  label,
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <div className={cn("flex justify-center py-10", className)}>
      <GlassLoaderPill label={label} />
    </div>
  )
}

export { GlassLoader, GlassLoaderInline }
