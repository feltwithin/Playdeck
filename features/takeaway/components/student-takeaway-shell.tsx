import Link from "next/link"
import type { ReactNode } from "react"

import { buttonVariants, cn } from "@/design-system"

/** Chunky list row for lessons and reviews on the student class page. */
export const STUDENT_ROW_CLASS =
  "flex items-center gap-4 rounded-2xl border-2 border-border bg-card p-3 pr-4 shadow-chunky-sm transition-[border-color,transform,box-shadow] duration-150 ease-(--ease-out) outline-none hover:border-brand/40 focus-visible:ring-4 focus-visible:ring-ring/35 active:translate-y-0.5 active:shadow-none sm:p-4"

/**
 * Page frame for the student TakeAway screens: dotted background, the
 * wordmark, and a way back to joining a live session.
 */
export function StudentTakeawayShell({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className="pattern-dots min-h-svh">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 pt-5 md:px-8">
        <Link
          href="/"
          className="-ml-3 rounded-full px-3 py-1 text-lg font-extrabold tracking-[-0.03em] outline-none focus-visible:ring-4 focus-visible:ring-ring/30"
        >
          PlayDeck
        </Link>
        <Link
          href="/join"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Join a live session
        </Link>
      </header>
      <main
        className={cn("mx-auto max-w-6xl px-5 pt-8 pb-20 md:px-8", className)}
      >
        {children}
      </main>
    </div>
  )
}
