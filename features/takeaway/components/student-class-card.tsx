"use client"

import Link from "next/link"

import { ClassCover } from "@/features/takeaway/components/class-cover"
import type { ClassDoc } from "@/features/takeaway/types"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Props = {
  klass: ClassDoc
}

export function StudentClassCard({ klass }: Props) {
  const when = formatRelativeTimeShort(klass.updatedAt)
  const href = `/join/takeaway/${klass.id}`

  return (
    <article className="group relative">
      <Link
        href={href}
        className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border bg-card shadow-chunky transition-[transform,box-shadow,border-color] duration-150 ease-(--ease-out) outline-none hover:border-brand/40 focus-visible:ring-4 focus-visible:ring-ring/35 active:translate-y-1 active:shadow-none"
      >
        <ClassCover classId={klass.id} className="aspect-[5/2] w-full" />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="line-clamp-2 text-lg leading-snug font-extrabold tracking-[-0.01em]">
            {klass.name || "Untitled"}
          </h3>
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span>Join code</span>
              <span className="font-mono font-bold tracking-wider text-foreground tabular-nums">
                {klass.joinCode || "——————"}
              </span>
            </span>
            {when ? <span className="tabular-nums">Updated {when}</span> : null}
          </div>
        </div>
      </Link>
    </article>
  )
}
