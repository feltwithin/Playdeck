"use client"

import Link from "next/link"

import type { ClassDoc } from "@/features/takeaway/types"
import { cn } from "@/design-system"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Props = {
  klass: ClassDoc
}

export function StudentClassCard({ klass }: Props) {
  const when = formatRelativeTimeShort(klass.updatedAt)
  const href = `/join/takeaway/${klass.id}`

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-sm border border-border bg-card transition-colors",
        "hover:border-border"
      )}
    >
      <Link
        href={href}
        className="block cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="relative aspect-4/3 bg-muted">
          <div className="absolute inset-2 flex flex-col items-center justify-center gap-2 rounded-sm border border-border/50 bg-background/90 px-3">
            <p className="font-mono text-2xl font-semibold tracking-widest text-foreground tabular-nums">
              {klass.joinCode || "——————"}
            </p>
            <p className="text-xs text-muted-foreground">Join code</p>
          </div>
        </div>
        <div className="space-y-0.5 p-3 pt-2">
          <h3 className="truncate font-heading text-sm font-semibold tracking-tight">
            {klass.name || "Untitled"}
          </h3>
          {when ? (
            <p className="text-xs text-muted-foreground tabular-nums">{when}</p>
          ) : null}
        </div>
      </Link>
    </article>
  )
}
