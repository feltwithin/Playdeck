import { cn } from "../../lib/utils"

/**
 * Frosted placeholder block. Pass `role={undefined}` / `aria-hidden` on each
 * bar and put one `role="status"` on the wrapper when rendering a grid.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={cn("glass-skeleton rounded-xl", className)}
      {...props}
    />
  )
}

export { Skeleton }
