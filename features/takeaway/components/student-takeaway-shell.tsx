import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowLeft } from "@react-zero-ui/icon-sprite"

import { cn } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"

/** Frosted list row for lessons and reviews on the student class page. */
export const STUDENT_ROW_CLASS =
  "glass-panel flex items-center gap-4 rounded-2xl p-3 pr-4 text-[#1c2740] transition-[transform,box-shadow] duration-150 ease-(--ease-out) outline-none hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-white/60 active:translate-y-0 active:scale-[0.99] sm:p-4"

/**
 * Page frame for the student TakeAway screens: the frosted sky and a back
 * button, since TakeAway is a part of the app, not a separate site.
 */
export function StudentTakeawayShell({
  children,
  className,
  backHref = "/student",
  backLabel = "Back",
}: {
  children: ReactNode
  className?: string
  backHref?: string
  backLabel?: string
}) {
  return (
    <div className="min-h-svh">
      <ClearSkyBackground />
      <header className="mx-auto flex max-w-6xl items-center px-4 pt-6 sm:px-6">
        <Link
          href={backHref}
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/70 bg-white/60 pr-4 pl-3 text-sm font-semibold text-[#1c2740] shadow-[0_1px_2px_rgb(28_39_64/0.08)] transition-colors duration-150 outline-none hover:bg-white/85 focus-visible:ring-4 focus-visible:ring-white/60"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {backLabel}
        </Link>
      </header>
      <main
        className={cn(
          "mx-auto max-w-6xl px-4 pt-8 pb-20 text-[#1c2740] sm:px-6",
          className
        )}
      >
        {children}
      </main>
    </div>
  )
}
