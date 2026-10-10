import type { ReactNode } from "react"

import { cn } from "@/design-system"

/** Chunky card frame shared by deck and class cards. */
export const DASHBOARD_CARD_CLASS =
  "group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border bg-card shadow-chunky transition-[transform,box-shadow,border-color] duration-220 ease-(--ease-smooth) hover:border-brand/40 has-[a:active]:translate-y-1 has-[a:active]:shadow-none has-[a:active]:duration-75"

/** Dashed "create" tile that sits first in a dashboard grid. */
export const DASHBOARD_TILE_CLASS =
  "group flex h-full min-h-44 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-border-strong bg-card/60 p-4 text-center sm:gap-3 sm:p-6 transition-[border-color,background-color,transform] duration-150 ease-(--ease-out) outline-none hover:border-brand hover:bg-brand-soft/50 focus-visible:ring-4 focus-visible:ring-ring/35 active:scale-[0.98]"

/** Grid for the dashboard cards. */
export const DASHBOARD_GRID_CLASS =
  "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"

/** Dotted page frame for the presenter dashboards. */
export function PresenterDashboardPage({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className="pattern-dots min-h-svh">
      <div
        className={cn(
          "mx-auto max-w-6xl px-5 pt-6 pb-20 md:px-8 md:pt-8",
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}

/** Plus badge + label + hint inside a create tile. */
export function DashboardTileContent({
  icon,
  label,
  hint,
}: {
  icon: ReactNode
  label: string
  hint: string
}) {
  return (
    <>
      <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft text-brand-edge transition-colors group-hover:bg-brand group-hover:text-brand-foreground sm:size-12">
        {icon}
      </span>
      <span className="text-base font-extrabold text-foreground">{label}</span>
      <span className="text-xs font-normal text-balance text-muted-foreground sm:text-sm">
        {hint}
      </span>
    </>
  )
}
