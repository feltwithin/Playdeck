import type { CSSProperties } from "react"
import { cn } from "../lib/utils"

// Soft, out-of-focus patches of light drifting across a clear sky: the same
// blue as SkyBackground, with no clouds. Plain CSS, so it costs no WebGL. The
// drift is a compositor-only transform animation (`pd-sky-drift`) and the
// glows are gradients, not CSS blurs: this sits under every frosted panel, and
// a backdrop that repaints each frame makes backdrop-filter re-blur per frame.
// left, top, size (vmax), colour, drift (vw, vh), period (s)
const GLOWS: [string, string, number, string, [number, number], number][] = [
  ["-12%", "-18%", 70, "rgb(214 228 255 / 0.55)", [6, 4], 48],
  ["55%", "-10%", 60, "rgb(255 236 224 / 0.32)", [-5, 6], 56],
  ["60%", "55%", 75, "rgb(150 184 236 / 0.5)", [-7, -4], 62],
  ["-15%", "50%", 55, "rgb(236 242 255 / 0.4)", [5, -5], 52],
]

// Fine paper grain, matching the landing sky's shader grain.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export function ClearSkyBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
        className
      )}
      style={{ background: "linear-gradient(to bottom, #6a93d1, #7da3da)" }}
    >
      {GLOWS.map(([left, top, size, color, [dx, dy], period], i) => (
        <div
          key={i}
          className="pd-sky-glow absolute rounded-full"
          style={
            {
              left,
              top,
              width: `${size}vmax`,
              height: `${size}vmax`,
              background: `radial-gradient(closest-side, ${color}, transparent)`,
              "--dx": `${dx}vw`,
              "--dy": `${dy}vh`,
              animationDuration: `${period}s`,
            } as CSSProperties
          }
        />
      ))}
      <div
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(30_50_100/0.18))]" />
    </div>
  )
}
