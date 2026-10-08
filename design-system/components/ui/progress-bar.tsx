import * as React from "react"

import { cn } from "../../lib/utils"

type ProgressBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Steps completed or reached so far (e.g. current slide number). */
  value: number
  max: number
  /** Accessible name, e.g. "Slide 3 of 10". */
  label: string
}

/**
 * Rounded lesson progress bar: grey track, green fill with a highlight
 * stripe along its top. The fill eases forward when `value` changes.
 */
function ProgressBar({
  value,
  max,
  label,
  className,
  ...props
}: ProgressBarProps) {
  const safeMax = Math.max(1, max)
  const clamped = Math.min(Math.max(0, value), safeMax)
  const pct = (clamped / safeMax) * 100

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      data-slot="progress-bar"
      className={cn(
        "relative h-3.5 w-full overflow-hidden rounded-full bg-muted shadow-[inset_0_2px_0_oklch(0_0_0/5%)]",
        className
      )}
      {...props}
    >
      <div
        data-slot="progress-bar-fill"
        className="absolute inset-y-0 left-0 rounded-full bg-success transition-[width] duration-700 ease-(--ease-out) motion-reduce:transition-none"
        // Never fully empty: a stub of green shows the bar is a progress bar.
        style={{ width: `max(0.875rem, ${pct}%)` }}
      >
        <span
          aria-hidden
          className="absolute inset-x-2 top-[3px] h-[3px] rounded-full bg-white/35"
        />
      </div>
    </div>
  )
}

export { ProgressBar, type ProgressBarProps }
