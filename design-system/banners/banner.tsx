import { cn } from "../lib/utils"
import {
  BANNER_H,
  BANNER_W,
  bannerHash,
  bannerSpec,
  type BannerKind,
} from "./banner-spec"

/** Seeded value in [0, 1) for a named slot, so every banner is stable. */
const rand = (uid: string, slot: string) => (bannerHash(`${uid}:${slot}`) % 1000) / 1000

/**
 * A generated, decorative banner in the favicon's look: an ice-blue ramp,
 * blurred layered glows, soft light streaks, frosty mottling and fine grain.
 * Same seed, same banner. Size it with `className` (e.g. `aspect-[5/2] w-full`);
 * the art covers the box.
 */
export function Banner({
  seed,
  kind,
  title,
  className,
}: {
  seed: string
  kind: BannerKind
  title?: string
  className?: string
}) {
  // Same seed means identical defs, so a repeated id on the page is harmless.
  // No hook, so server components can render it too.
  const uid = `bn${bannerHash(`${kind}:${seed}`).toString(36)}`
  const { palette, angle } = bannerSpec(seed, { kind, title })
  const rad = (angle * Math.PI) / 180
  const gx = Math.cos(rad) / 2
  const gy = Math.sin(rad) / 2
  const r = (slot: string) => rand(uid, slot)
  const W = BANNER_W
  const H = BANNER_H
  const noiseSeed = Math.floor(r("noise") * 90) + 1

  const hazes = [
    { cx: W * (0.1 + r("a") * 0.35), cy: H * 0.2, rx: 150, ry: 70, fill: palette.light, o: 0.6 },
    { cx: W * 0.08, cy: H * (0.5 + r("b") * 0.3), rx: 110, ry: 90, fill: palette.from, o: 0.7 },
    { cx: W * (0.75 + r("c") * 0.2), cy: H * 0.3, rx: 120, ry: 80, fill: palette.light, o: 0.5 },
    { cx: W * (0.55 + r("d") * 0.3), cy: H * 0.95, rx: 180, ry: 70, fill: palette.deep, o: 0.7 },
    { cx: W * 0.4, cy: H * 0.6, rx: 100, ry: 50, fill: "#ffffff", o: 0.35 },
  ]
  const streaks = [
    { d: `M-20 ${H * 0.55} C140 ${H * 0.3} 300 ${H * 0.28} ${W + 20} ${H * 0.12}`, w: 12, o: 0.4 },
    { d: `M-20 ${H * 0.85} C160 ${H * 0.65} 340 ${H * 0.72} ${W + 20} ${H * 0.5}`, w: 8, o: 0.3 },
  ]

  return (
    <div aria-hidden className={cn("relative overflow-hidden", className)}>
      <svg
        className="absolute inset-0 size-full"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient
            id={`${uid}-ice`}
            x1={0.5 - gx}
            y1={0.5 - gy}
            x2={0.5 + gx}
            y2={0.5 + gy}
          >
            <stop offset="0" stopColor={palette.light} />
            <stop offset="0.35" stopColor={palette.from} />
            <stop offset="0.75" stopColor={palette.to} />
            <stop offset="1" stopColor={palette.deep} />
          </linearGradient>
          <filter id={`${uid}-haze`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="30" />
          </filter>
          <filter id={`${uid}-streak`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id={`${uid}-mottle`} x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.03"
              numOctaves="4"
              seed={noiseSeed}
            />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 1.6 0 -0.55" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
          <filter id={`${uid}-grain`} x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              seed={noiseSeed + 2}
            />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.16 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <rect width={W} height={H} fill={`url(#${uid}-ice)`} />
        <g filter={`url(#${uid}-haze)`}>
          {hazes.map((h, i) => (
            <ellipse
              key={i}
              cx={h.cx}
              cy={h.cy}
              rx={h.rx}
              ry={h.ry}
              fill={h.fill}
              opacity={h.o}
            />
          ))}
        </g>
        <g
          filter={`url(#${uid}-streak)`}
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
        >
          {streaks.map((s, i) => (
            <path key={i} d={s.d} strokeWidth={s.w} opacity={s.o} />
          ))}
        </g>
        <rect width={W} height={H} filter={`url(#${uid}-mottle)`} opacity="0.5" />
        <rect width={W} height={H} filter={`url(#${uid}-grain)`} />
      </svg>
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
