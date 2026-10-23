"use client"

import Link from "next/link"
import { useId } from "react"
import { ArrowUpRight } from "@react-zero-ui/icon-sprite"

import { Banner, cn } from "@/design-system"

// Folder outlines in objectBoundingBox units (0–1), so they scale with the card.
const BACK_PATH =
  "M0,0.08 Q0,0 0.07,0 L0.35,0 Q0.4,0 0.43,0.04 L0.46,0.08 Q0.49,0.12 0.54,0.12 L0.93,0.12 Q1,0.12 1,0.2 L1,0.92 Q1,1 0.93,1 L0.07,1 Q0,1 0,0.92 Z"
const FRONT_PATH =
  "M0,0.24 Q0,0.14 0.07,0.14 L0.46,0.14 Q0.51,0.14 0.54,0.08 L0.56,0.04 Q0.58,0 0.63,0 L0.93,0 Q1,0 1,0.1 L1,0.86 Q1,1 0.93,1 L0.07,1 Q0,1 0,0.86 Z"

type Props = {
  href: string
  seed: string
  name: string
  meta: string
  /** Up to two lesson titles, printed on the sheets peeking out. */
  previewTitles: string[]
  className?: string
}

/** A frosted-glass folder that opens a group of TakeAways. */
export function FolderCard({
  href,
  seed,
  name,
  meta,
  previewTitles,
  className,
}: Props) {
  const uid = useId().replace(/:/g, "")
  const backId = `${uid}-back`
  const frontId = `${uid}-front`
  const sheets = [previewTitles[1], previewTitles[0]]

  return (
    <Link
      href={href}
      aria-label={`${name}, ${meta}`}
      className={cn(
        "relative block aspect-[6/5] w-full rounded-[1.75rem] text-[#1c2740] transition-transform duration-150 ease-(--ease-out) outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.99]",
        className
      )}
    >
      <svg aria-hidden className="absolute size-0">
        <defs>
          <clipPath id={backId} clipPathUnits="objectBoundingBox">
            <path d={BACK_PATH} />
          </clipPath>
          <clipPath id={frontId} clipPathUnits="objectBoundingBox">
            <path d={FRONT_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Back of the folder: the class's ice-glow art behind a soft veil. */}
      <div
        aria-hidden
        className="absolute inset-0 drop-shadow-[0_10px_24px_rgb(28_39_64/0.22)]"
      >
        <div className="absolute inset-0" style={{ clipPath: `url(#${backId})` }}>
          <Banner
            seed={seed}
            kind="class"
            className="absolute inset-0 size-full contrast-110 saturate-[1.8]"
          />
          <div className="absolute inset-0 bg-[#1c2740]/5" />
        </div>
      </div>

      {/* Lesson sheets peeking out of the pocket. */}
      {sheets.map((title, i) => (
        <div
          key={i}
          aria-hidden
          className={cn(
            "absolute top-[17%] h-[44%] w-[46%] rounded-xl border border-white bg-white p-2.5 shadow-[0_4px_14px_rgb(28_39_64/0.18)]",
            i === 0 ? "left-[14%] -rotate-[7deg]" : "left-[30%] rotate-[4deg]"
          )}
        >
          <p className="line-clamp-2 text-[0.6rem] leading-tight font-bold text-[#1c2740]/80">
            {title ?? ""}
          </p>
          <div className="mt-1.5 space-y-1">
            <div className="h-1 w-full rounded-full bg-[#1c2740]/10" />
            <div className="h-1 w-4/5 rounded-full bg-[#1c2740]/10" />
            <div className="h-1 w-3/5 rounded-full bg-[#1c2740]/10" />
          </div>
        </div>
      ))}

      {/* Frosted front pocket. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[64%] bg-white/45 backdrop-blur-xl backdrop-saturate-150"
        style={{ clipPath: `url(#${frontId})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-white/10" />
      </div>
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%] w-full overflow-visible"
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
      >
        <path
          d={FRONT_PATH}
          fill="none"
          stroke="white"
          strokeOpacity="0.85"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4 sm:p-5">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-bold tracking-[-0.01em] sm:text-xl">
            {name}
          </h3>
          <p className="truncate text-sm text-[#1c2740]/60 tabular-nums">
            {meta}
          </p>
        </div>
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#1c2740] text-white shadow-[0_4px_12px_rgb(28_39_64/0.3)]"
        >
          <ArrowUpRight className="size-5" strokeWidth={2.5} />
        </span>
      </div>
    </Link>
  )
}

/** "3 lessons · 24 Sep" */
export function folderMeta(lessonCount: number, updatedAt: string): string {
  const count = `${lessonCount} ${lessonCount === 1 ? "lesson" : "lessons"}`
  const date = new Date(updatedAt)
  if (Number.isNaN(date.getTime())) return count
  const day = date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })
  return `${count} · ${day}`
}
