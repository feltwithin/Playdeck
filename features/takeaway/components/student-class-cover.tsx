import { cn } from "@/design-system"

// Each class keeps its own quiet tint, all within the sky's blue family.
const TINTS: [string, string, string][] = [
  // from, to, glow
  ["#6f9ad8", "#a8c3ee", "rgb(255 255 255 / 0.55)"],
  ["#8497e0", "#b7c3f3", "rgb(236 240 255 / 0.6)"],
  ["#74b0d6", "#b0dbe0", "rgb(238 255 250 / 0.55)"],
  ["#9096dc", "#c8bdf0", "rgb(250 240 255 / 0.55)"],
  ["#8fa9e2", "#efd2c6", "rgb(255 244 232 / 0.6)"],
]

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

function hash(value: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  h ^= h >>> 15
  h = Math.imul(h, 0x2c1b3c6d)
  h ^= h >>> 12
  return h >>> 0
}

/**
 * A class's banner on the frosted theme: a soft sky gradient with blurred
 * patches of light, like a cut-out of the page background. Decorative.
 */
export function StudentClassCover({
  classId,
  className,
}: {
  classId: string
  className?: string
}) {
  const h = hash(classId)
  const [from, to, glow] = TINTS[h % TINTS.length]
  const x1 = 10 + (h % 40)
  const x2 = 50 + ((h >>> 6) % 40)
  const y2 = 40 + ((h >>> 12) % 50)

  return (
    <div
      aria-hidden
      className={cn("relative overflow-hidden", className)}
      style={{
        backgroundImage: [
          `radial-gradient(closest-side at ${x1}% 15%, ${glow}, transparent)`,
          `radial-gradient(closest-side at ${x2}% ${y2}%, rgb(255 255 255 / 0.35), transparent)`,
          `linear-gradient(135deg, ${from}, ${to})`,
        ].join(", "),
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.1] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
      <div className="absolute inset-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),inset_0_-24px_32px_-24px_rgb(40_60_120/0.25)]" />
    </div>
  )
}
