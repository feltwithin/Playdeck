"use client"

import Link from "next/link"

import { StudentClassCover } from "@/features/takeaway/components/student-class-cover"
import type { ClassDoc } from "@/features/takeaway/types"
import { formatRelativeTimeShort } from "@/lib/format-relative-time"

type Props = {
  klass: ClassDoc
}

export function StudentClassCard({ klass }: Props) {
  const when = formatRelativeTimeShort(klass.updatedAt)
  const href = `/takeaway/${klass.id}`

  return (
    <article className="group relative">
      <Link
        href={href}
        className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl text-[#1c2740] transition-transform duration-150 ease-(--ease-out) outline-none hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.99]"
      >
        <StudentClassCover classId={klass.id} className="aspect-[5/2] w-full" />
        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="line-clamp-2 text-lg leading-snug font-bold tracking-[-0.01em]">
            {klass.name || "Untitled"}
          </h3>
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#1c2740]/65">
            <span className="inline-flex items-center gap-1.5">
              <span>Join code</span>
              <span className="font-mono font-bold tracking-wider text-[#1c2740] tabular-nums">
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
