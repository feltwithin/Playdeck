/**
 * Generated banners for courses and classes.
 *
 * Pure and deterministic: the same seed always gives the same banner, so a
 * course looks the same on every screen without storing an image. The React
 * side (`banner.tsx`) only turns the shapes below into SVG.
 */

export type BannerKind = "course" | "class"

export type BannerMotif =
  | "contours"
  | "waves"
  | "lattice"
  | "orbits"
  | "curve"
  | "grid"
  | "blobs"
  | "ribbons"

export type BannerPalette = {
  name: string
  /** The four-stop ice ramp, pale to deep (the favicon's gradient). */
  light: string
  from: string
  to: string
  deep: string
  /** Colour of the motif strokes and fills (drawn at low opacity). */
  ink: string
  /** The soft highlight in one corner. */
  glow: string
}

export type BannerShape =
  | { tag: "path"; d: string; fill?: string; stroke?: string; width?: number; opacity: number }
  | { tag: "circle"; cx: number; cy: number; r: number; fill?: string; stroke?: string; width?: number; opacity: number }
  | { tag: "ellipse"; cx: number; cy: number; rx: number; ry: number; rotate: number; stroke: string; width: number; opacity: number }
  | { tag: "rect"; x: number; y: number; w: number; h: number; rx: number; fill?: string; stroke?: string; width?: number; opacity: number }

export type BannerSpec = {
  kind: BannerKind
  palette: BannerPalette
  /** Gradient direction, in degrees. */
  angle: number
  glowAt: { x: number; y: number }
  motif: BannerMotif
  shapes: BannerShape[]
  /** Blur radius for the motif layer; only class blobs use it. */
  blur: number
}

export const BANNER_W = 500
export const BANNER_H = 200

// All palettes sit on the frosted sky theme: light enough for white motifs,
// saturated enough to tell two cards apart at a glance.
export const BANNER_PALETTES: BannerPalette[] = [
  { name: "sky", light: "#8fe0ff", from: "#5fcbff", to: "#2a9bff", deep: "#1877f2", ink: "#ffffff", glow: "rgb(255 255 255 / 0.55)" },
  { name: "indigo", light: "#c4ccff", from: "#97a4f5", to: "#6477e0", deep: "#4254c8", ink: "#ffffff", glow: "rgb(236 240 255 / 0.6)" },
  { name: "teal", light: "#a8f0f0", from: "#62d6dc", to: "#2fa9c4", deep: "#1a7fa6", ink: "#ffffff", glow: "rgb(236 255 250 / 0.55)" },
  { name: "mint", light: "#b8f5d2", from: "#74dcaa", to: "#3fb78a", deep: "#1f8f72", ink: "#ffffff", glow: "rgb(240 255 244 / 0.55)" },
  { name: "dusk", light: "#f6cdea", from: "#cfa4ec", to: "#9a82e0", deep: "#6d5cc8", ink: "#ffffff", glow: "rgb(255 240 250 / 0.55)" },
  { name: "amber", light: "#ffe6bd", from: "#ffc99a", to: "#9fb4ec", deep: "#5f86e0", ink: "#ffffff", glow: "rgb(255 244 228 / 0.65)" },
  { name: "slate", light: "#c9d6ea", from: "#9db2d4", to: "#6f8ab8", deep: "#4a6694", ink: "#ffffff", glow: "rgb(240 245 255 / 0.5)" },
  { name: "lilac", light: "#e4defc", from: "#bdb2f2", to: "#9486e6", deep: "#6f60d2", ink: "#ffffff", glow: "rgb(250 244 255 / 0.55)" },
]

const COURSE_MOTIFS: BannerMotif[] = ["contours", "waves", "lattice", "orbits", "curve", "grid"]
const CLASS_MOTIFS: BannerMotif[] = ["blobs", "ribbons"]

// Title words that pick a motif before the hash does.
const KEYWORD_MOTIFS: [RegExp, BannerMotif][] = [
  [/stat|probab|distribut|data|regress/i, "curve"],
  [/matri|linear alg|vector|determinant/i, "grid"],
  [/sequen|series|number|count|combinat/i, "lattice"],
  [/calcul|deriv|integr|function|graph/i, "waves"],
  [/geometr|trig|circle|physic|mechanic/i, "orbits"],
]

/** FNV-1a with a final avalanche, so similar ids still spread out. */
export function bannerHash(value: string): number {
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

/** mulberry32: a tiny seeded PRNG in [0, 1). */
function prng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const f = (n: number) => Number(n.toFixed(1))

/** Closed Catmull-Rom curve through the points. */
function closedSmooth(pts: [number, number][]): string {
  const n = pts.length
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % n]
    const p3 = pts[(i + 2) % n]
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return `${d} Z`
}

function openPath(pts: [number, number][]): string {
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${f(x)} ${f(y)}`).join(" ")
}

type Ink = string
type MotifFn = (r: () => number, ink: Ink) => BannerShape[]

const contours: MotifFn = (r, ink) => {
  const cx = 300 + r() * 160
  const cy = 60 + r() * 100
  const phase = r() * Math.PI * 2
  const lobes = 2 + Math.floor(r() * 3)
  const shapes: BannerShape[] = []
  for (let ring = 1; ring <= 9; ring++) {
    const base = ring * 26
    const pts: [number, number][] = []
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2
      const wobble = 1 + 0.16 * Math.sin(lobes * a + phase + ring * 0.35)
      pts.push([cx + Math.cos(a) * base * wobble * 1.35, cy + Math.sin(a) * base * wobble])
    }
    shapes.push({ tag: "path", d: closedSmooth(pts), stroke: ink, width: 1.2, opacity: 0.32 - ring * 0.02 })
  }
  return shapes
}

const waves: MotifFn = (r, ink) => {
  const shapes: BannerShape[] = []
  const count = 6
  const freq = 1.2 + r() * 1.4
  const phase = r() * Math.PI * 2
  for (let i = 0; i < count; i++) {
    const y0 = 70 + i * 24
    const amp = 10 + i * 3 + r() * 6
    const pts: [number, number][] = []
    for (let x = -10; x <= BANNER_W + 10; x += 20) {
      pts.push([x, y0 + Math.sin((x / BANNER_W) * Math.PI * 2 * freq + phase + i * 0.5) * amp])
    }
    shapes.push({
      tag: "path",
      d: `${openPath(pts)} L${BANNER_W + 10} ${BANNER_H + 10} L-10 ${BANNER_H + 10} Z`,
      fill: ink,
      opacity: 0.07 + i * 0.012,
    })
  }
  return shapes
}

const lattice: MotifFn = (r, ink) => {
  const shapes: BannerShape[] = []
  const gap = 22
  const fx = 280 + r() * 180
  const fy = r() * BANNER_H
  const spread = 160 + r() * 80
  for (let x = gap / 2; x < BANNER_W; x += gap) {
    for (let y = gap / 2; y < BANNER_H; y += gap) {
      const dist = Math.hypot(x - fx, y - fy)
      const t = Math.max(0, 1 - dist / spread)
      if (t <= 0.02) continue
      shapes.push({ tag: "circle", cx: x, cy: y, r: 1 + t * 4.5, fill: ink, opacity: 0.15 + t * 0.4 })
    }
  }
  return shapes
}

const orbits: MotifFn = (r, ink) => {
  const shapes: BannerShape[] = []
  const cx = 320 + r() * 120
  const cy = 80 + r() * 50
  const tilt = -30 + r() * 60
  for (let i = 1; i <= 5; i++) {
    const rx = 40 + i * 34
    const ry = rx * (0.36 + r() * 0.08)
    shapes.push({ tag: "ellipse", cx, cy, rx, ry, rotate: tilt, stroke: ink, width: 1.2, opacity: 0.38 - i * 0.04 })
    // A planet somewhere on the ring.
    const a = r() * Math.PI * 2
    const rad = (tilt * Math.PI) / 180
    const px = Math.cos(a) * rx
    const py = Math.sin(a) * ry
    shapes.push({
      tag: "circle",
      cx: f(cx + px * Math.cos(rad) - py * Math.sin(rad)),
      cy: f(cy + px * Math.sin(rad) + py * Math.cos(rad)),
      r: 2.5 + r() * 3,
      fill: ink,
      opacity: 0.6,
    })
  }
  shapes.push({ tag: "circle", cx, cy, r: 9, fill: ink, opacity: 0.45 })
  return shapes
}

const curve: MotifFn = (r, ink) => {
  const shapes: BannerShape[] = []
  const mu = 300 + r() * 110
  const sigma = 50 + r() * 25
  const base = 172
  const height = 120
  const density = (x: number) => Math.exp(-((x - mu) ** 2) / (2 * sigma ** 2))
  // Histogram bars under the curve.
  const bar = 18
  for (let x = mu - sigma * 3; x < mu + sigma * 3; x += bar) {
    const h = density(x + bar / 2) * height * (0.82 + r() * 0.3)
    if (h < 4) continue
    shapes.push({ tag: "rect", x: f(x + 1.5), y: f(base - h), w: bar - 3, h: f(h), rx: 2, fill: ink, opacity: 0.16 })
  }
  const pts: [number, number][] = []
  for (let x = 0; x <= BANNER_W; x += 8) pts.push([x, base - density(x) * height])
  shapes.push({ tag: "path", d: openPath(pts), stroke: ink, width: 2, opacity: 0.6 })
  shapes.push({ tag: "path", d: `M0 ${base} L${BANNER_W} ${base}`, stroke: ink, width: 1, opacity: 0.35 })
  return shapes
}

const grid: MotifFn = (r, ink) => {
  const shapes: BannerShape[] = []
  const cell = 26
  const cols = 6
  const rows = 4
  const x0 = 290 + r() * 60
  const y0 = (BANNER_H - rows * cell) / 2 + (r() - 0.5) * 20
  for (let c = 0; c < cols; c++) {
    for (let w = 0; w < rows; w++) {
      const filled = r() < 0.3
      shapes.push({
        tag: "rect",
        x: x0 + c * cell + 3,
        y: f(y0 + w * cell + 3),
        w: cell - 6,
        h: cell - 6,
        rx: 4,
        ...(filled ? { fill: ink } : { stroke: ink, width: 1.2 }),
        opacity: filled ? 0.3 : 0.32,
      })
    }
  }
  // Matrix brackets.
  const top = f(y0 - 6)
  const bottom = f(y0 + rows * cell + 6)
  const left = x0 - 8
  const right = x0 + cols * cell + 8
  shapes.push({ tag: "path", d: `M${left + 10} ${top} L${left} ${top} L${left} ${bottom} L${left + 10} ${bottom}`, stroke: ink, width: 2, opacity: 0.55 })
  shapes.push({ tag: "path", d: `M${right - 10} ${top} L${right} ${top} L${right} ${bottom} L${right - 10} ${bottom}`, stroke: ink, width: 2, opacity: 0.55 })
  return shapes
}

const blobs: MotifFn = (r, ink) => {
  const shapes: BannerShape[] = []
  for (let i = 0; i < 4; i++) {
    shapes.push({
      tag: "circle",
      cx: f(60 + r() * 400),
      cy: f(r() * BANNER_H),
      r: f(50 + r() * 70),
      fill: ink,
      opacity: 0.16 + r() * 0.12,
    })
  }
  return shapes
}

const ribbons: MotifFn = (r, ink) => {
  const shapes: BannerShape[] = []
  for (let i = 0; i < 3; i++) {
    const y1 = r() * BANNER_H
    const y2 = r() * BANNER_H
    const thick = 26 + r() * 30
    const c1 = r() * BANNER_H
    const c2 = r() * BANNER_H
    shapes.push({
      tag: "path",
      d: `M-20 ${f(y1)} C${f(BANNER_W * 0.35)} ${f(c1)} ${f(BANNER_W * 0.65)} ${f(c2)} ${BANNER_W + 20} ${f(y2)} L${BANNER_W + 20} ${f(y2 + thick)} C${f(BANNER_W * 0.65)} ${f(c2 + thick)} ${f(BANNER_W * 0.35)} ${f(c1 + thick)} -20 ${f(y1 + thick)} Z`,
      fill: ink,
      opacity: 0.14 + i * 0.04,
    })
  }
  return shapes
}

const MOTIFS: Record<BannerMotif, MotifFn> = {
  contours,
  waves,
  lattice,
  orbits,
  curve,
  grid,
  blobs,
  ribbons,
}

export function bannerSpec(
  seed: string,
  { kind, title }: { kind: BannerKind; title?: string },
): BannerSpec {
  const h = bannerHash(`${kind}:${seed}`)
  const r = prng(h)
  const palette = BANNER_PALETTES[h % BANNER_PALETTES.length]
  const family = kind === "class" ? CLASS_MOTIFS : COURSE_MOTIFS
  const hinted =
    kind === "course" && title
      ? KEYWORD_MOTIFS.find(([re]) => re.test(title))?.[1]
      : undefined
  const motif = hinted ?? family[(h >>> 8) % family.length]
  return {
    kind,
    palette,
    angle: 115 + Math.round(r() * 50),
    glowAt: { x: Math.round(5 + r() * 35), y: Math.round(r() * 30) },
    motif,
    shapes: MOTIFS[motif](r, palette.ink),
    blur: motif === "blobs" ? 18 : 0,
  }
}
