import { cn } from "../lib/utils"
import {
  BANNER_H,
  BANNER_W,
  bannerHash,
  bannerSpec,
  type BannerKind,
  type BannerShape,
} from "./banner-spec"

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

function Shape({ shape }: { shape: BannerShape }) {
  switch (shape.tag) {
    case "path":
      return (
        <path
          d={shape.d}
          fill={shape.fill ?? "none"}
          stroke={shape.stroke}
          strokeWidth={shape.width}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={shape.opacity}
        />
      )
    case "circle":
      return (
        <circle
          cx={shape.cx}
          cy={shape.cy}
          r={shape.r}
          fill={shape.fill ?? "none"}
          stroke={shape.stroke}
          strokeWidth={shape.width}
          opacity={shape.opacity}
        />
      )
    case "ellipse":
      return (
        <ellipse
          cx={shape.cx}
          cy={shape.cy}
          rx={shape.rx}
          ry={shape.ry}
          transform={`rotate(${shape.rotate} ${shape.cx} ${shape.cy})`}
          fill="none"
          stroke={shape.stroke}
          strokeWidth={shape.width}
          opacity={shape.opacity}
        />
      )
    case "rect":
      return (
        <rect
          x={shape.x}
          y={shape.y}
          width={shape.w}
          height={shape.h}
          rx={shape.rx}
          fill={shape.fill ?? "none"}
          stroke={shape.stroke}
          strokeWidth={shape.width}
          opacity={shape.opacity}
        />
      )
  }
}

/**
 * A generated, decorative banner. Same seed, same banner. Size it with
 * `className` (e.g. `aspect-[5/2] w-full`); the art covers the box.
 */
export function Banner({
  seed,
  kind,
  title,
  className,
}: {
  seed: string
  kind: BannerKind
  /** Course titles hint the motif (statistics → a bell curve). */
  title?: string
  className?: string
}) {
  // Same seed means identical defs, so a repeated id on the page is harmless.
  // No hook, so server components can render it too.
  const uid = `bn${bannerHash(`${kind}:${seed}`).toString(36)}`
  const spec = bannerSpec(seed, { kind, title })
  const { palette } = spec
  const rad = (spec.angle * Math.PI) / 180
  const gx = Math.cos(rad) / 2
  const gy = Math.sin(rad) / 2

  return (
    <div
      aria-hidden
      data-motif={spec.motif}
      className={cn("relative overflow-hidden", className)}
    >
      <svg
        className="absolute inset-0 size-full"
        viewBox={`0 0 ${BANNER_W} ${BANNER_H}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient
            id={`${uid}-bg`}
            x1={0.5 - gx}
            y1={0.5 - gy}
            x2={0.5 + gx}
            y2={0.5 + gy}
          >
            <stop offset="0" stopColor={palette.from} />
            <stop offset="1" stopColor={palette.to} />
          </linearGradient>
          <radialGradient
            id={`${uid}-glow`}
            cx={spec.glowAt.x / 100}
            cy={spec.glowAt.y / 100}
            r="0.6"
          >
            <stop offset="0" stopColor={palette.glow} />
            <stop offset="1" stopColor="rgb(255 255 255 / 0)" />
          </radialGradient>
          {spec.blur ? (
            <filter id={`${uid}-blur`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation={spec.blur} />
            </filter>
          ) : null}
          {spec.kind === "class" ? (
            <pattern
              id={`${uid}-hatch`}
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <line x1="0" y1="0" x2="0" y2="8" stroke={palette.ink} strokeWidth="1" />
            </pattern>
          ) : null}
        </defs>
        <rect width={BANNER_W} height={BANNER_H} fill={`url(#${uid}-bg)`} />
        <g filter={spec.blur ? `url(#${uid}-blur)` : undefined}>
          {spec.shapes.map((shape, i) => (
            <Shape key={i} shape={shape} />
          ))}
        </g>
        {spec.kind === "class" ? (
          <rect
            width={BANNER_W}
            height={BANNER_H}
            fill={`url(#${uid}-hatch)`}
            opacity="0.08"
          />
        ) : null}
        <rect width={BANNER_W} height={BANNER_H} fill={`url(#${uid}-glow)`} />
      </svg>
      <div
        className="absolute inset-0 opacity-[0.1] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
      <div className="absolute inset-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),inset_0_-24px_32px_-24px_rgb(40_60_120/0.25)]" />
    </div>
  )
}

export function CourseBanner(props: {
  seed: string
  title?: string
  className?: string
}) {
  return <Banner kind="course" {...props} />
}

export function ClassBanner(props: { seed: string; className?: string }) {
  return <Banner kind="class" {...props} />
}
