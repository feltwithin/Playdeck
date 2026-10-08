import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@/design-system"

/**
 * Full-screen backdrop for student entry screens (join code, username,
 * full-name gate): graph paper with the wordmark on top and the content
 * centred below.
 */
export function StudentStage({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className="pattern-graph flex min-h-svh flex-col items-center px-4 pt-6 pb-10 sm:pt-8">
      <Link
        href="/"
        className="rounded-full px-3 py-1 text-lg font-extrabold tracking-[-0.03em] text-foreground outline-none focus-visible:ring-4 focus-visible:ring-ring/30"
      >
        PlayDeck
      </Link>
      <main
        className={cn(
          "flex w-full max-w-md flex-1 flex-col justify-center gap-4 py-8",
          className
        )}
      >
        {children}
      </main>
    </div>
  )
}

/** The main white panel on a student stage. */
export function StagePanel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <section
      className={cn("feedback-frame flex flex-col gap-5 p-6 sm:p-8", className)}
    >
      {children}
    </section>
  )
}
