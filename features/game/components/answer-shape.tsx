import { cn } from "@/design-system"

/**
 * Kahoot-style answer identity: every option has a color AND a shape, so
 * color-blind players (and the projector across the room) can still tell
 * them apart. Text colors are chosen for WCAG AA on each tile.
 */
export type AnswerShapeName =
  "triangle" | "diamond" | "circle" | "square" | "star" | "hexagon"

export const ANSWER_STYLES: readonly {
  shape: AnswerShapeName
  label: string
  tile: string
  bar: string
}[] = [
  {
    shape: "triangle",
    label: "Red triangle",
    tile: "bg-rose-600 text-white",
    bar: "bg-rose-600",
  },
  {
    shape: "diamond",
    label: "Blue diamond",
    tile: "bg-sky-700 text-white",
    bar: "bg-sky-700",
  },
  {
    shape: "circle",
    label: "Yellow circle",
    tile: "bg-amber-400 text-neutral-950",
    bar: "bg-amber-400",
  },
  {
    shape: "square",
    label: "Green square",
    tile: "bg-emerald-700 text-white",
    bar: "bg-emerald-700",
  },
  {
    shape: "star",
    label: "Purple star",
    tile: "bg-violet-600 text-white",
    bar: "bg-violet-600",
  },
  {
    shape: "hexagon",
    label: "Teal hexagon",
    tile: "bg-teal-700 text-white",
    bar: "bg-teal-700",
  },
]

export function answerStyle(index: number) {
  return ANSWER_STYLES[index % ANSWER_STYLES.length]!
}

const PATHS: Record<AnswerShapeName, string> = {
  triangle: "M12 3 22 20H2Z",
  diamond: "M12 2 22 12 12 22 2 12Z",
  circle: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  square: "M4 4h16v16H4Z",
  star: "m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6Z",
  hexagon: "M7 3h10l5 9-5 9H7l-5-9Z",
}

export function AnswerShape({
  index,
  className,
}: {
  index: number
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-6 shrink-0 fill-current", className)}
    >
      <path d={PATHS[answerStyle(index).shape]} />
    </svg>
  )
}
