import { Loader2 } from "@react-zero-ui/icon-sprite"

import { cn } from "../../lib/utils"

const SIZES = { sm: "size-4", md: "size-6", lg: "size-8" } as const

/** The one spinner. Decorative by default; wrap it in a `role="status"` region. */
function Spinner({
  size = "sm",
  className,
}: {
  size?: keyof typeof SIZES
  className?: string
}) {
  return (
    <Loader2
      aria-hidden
      className={cn(
        "animate-spin motion-reduce:animate-none",
        SIZES[size],
        className
      )}
    />
  )
}

export { Spinner }
