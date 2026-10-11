"use client"

import { useEffect, useRef } from "react"
import { cn } from "../lib/utils"

type Ogl = typeof import("ogl")

// x, y (uv, y up), radius (in screen heights), x-stretch. A real-sky layout:
// big banks low-left and right, smaller puffs drifting higher up. Only y,
// radius and stretch are used as-is: the x start is reseeded per mount by
// randomStartLayout, so no two loads open on the same sky.
const CLOUD_LAYOUT: [number, number, number, number][] = [
  [0.04, 0.28, 0.26, 1.45],
  [0.3, 0.06, 0.14, 1.7],
  [0.96, 0.52, 0.28, 0.95],
  [0.82, 0.1, 0.18, 1.5],
  [0.17, 0.86, 0.09, 1.9],
  [0.6, 0.9, 0.08, 2.1],
  [0.46, 0.2, 0.1, 1.8],
]
const MAX_CLOUDS = CLOUD_LAYOUT.length

// How far a cloud's height may wander from its layout height (uv).
const Y_JITTER = 0.08

/**
 * Randomised starting sky. Each cloud keeps its size and roughly its height,
 * but drops into a random point of its own slot of the width, and the slots
 * are shuffled: every load gets a fresh arrangement, still evenly spread out
 * instead of clumping into one corner.
 */
function randomStartLayout(): typeof CLOUD_LAYOUT {
  const slot = 1 / CLOUD_LAYOUT.length
  const slots = CLOUD_LAYOUT.map((_, i) => i)
  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = slots[i]
    slots[i] = slots[j]
    slots[j] = tmp
  }
  return CLOUD_LAYOUT.map(([, y, r, s], i) => [
    (slots[i] + Math.random()) * slot,
    Math.min(1, Math.max(0, y + (Math.random() * 2 - 1) * Y_JITTER)),
    r,
    s,
  ])
}

// Wind, in uv widths per second. Every cloud shares it, so the cursor trail
// can be stored in "cloud space" and drift along with them.
const WIND = 0.006
// The cursor trail heals back with this time constant (seconds).
const HEAL_SECONDS = 2
// A stroke is invisible after ~6s of healing; past this the trail is cleared
// and the loop stops healing/uploading it altogether.
const TRAIL_ACTIVE_SECONDS = 7
const TRAIL_SIZE = 512 // power of two: the texture repeats horizontally
const BRUSH_RADIUS = 0.0135 // screen heights

// The cloud field is baked at low resolution and low rate, then scrolled by
// the wind between bakes. The scene barely changes in 100ms.
const BAKE_SCALE = 0.5 // of CSS pixels
const BAKE_MAX_WIDTH = 1280
const BAKE_INTERVAL = 0.1 // seconds
// d is stored as 16 bits over this range.
const D_MIN = -0.6
const D_SPAN = 2.2

// Without a trail to draw, ~30fps is indistinguishable (11 px/s drift).
const IDLE_FRAME_MS = 1000 / 30
// Quality steps for the frame-rate governor (multiplier on resolution).
const QUALITY_STEPS = [1, 0.73, 0.53]

const VERTEX = /* glsl */ `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`

const NOISE = /* glsl */ `
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  // Billow noise: rounded lumps (cauliflower) instead of soft smudges.
  float billow(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      float n = noise(p);
      v += a * (1.0 - pow(abs(n * 2.0 - 1.0), 1.5));
      p = p * 2.13 + vec2(5.3, 9.1);
      a *= 0.5;
    }
    return v;
  }
`

// Pass 1 (~10Hz, low-res): cumulus density and sunlight. Each cloud is a
// flat-bottomed ellipse with a scalloped, billowy outline and fBm detail
// anchored to the cloud, so its texture travels with it. Shading is a short
// march toward the sun (thick parts self-shadow) plus per-billow relief.
// Output: R,G = density as 16 bits, B = sun.
const BAKE_FRAGMENT = /* glsl */ `
  precision highp float;

  #define MAX_CLOUDS ${MAX_CLOUDS}

  uniform vec2 uRes;
  uniform float uAspect;
  uniform float uTime;
  uniform vec4 uClouds[MAX_CLOUDS]; // x, y, radius, x-stretch
  uniform vec2 uSeeds[MAX_CLOUDS];

  ${NOISE}

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.07 + vec2(11.7, 3.1);
      a *= 0.5;
    }
    return v;
  }

  // Signed cloud density: > 0 inside a cloud, larger toward its core.
  float field(vec2 p, float t) {
    float c = -1.0;
    for (int i = 0; i < MAX_CLOUDS; i++) {
      vec4 cl = uClouds[i];
      vec2 center = vec2((cl.x - 0.5) * uAspect, cl.y - 0.5);
      vec2 rel = p - center;
      vec2 q = rel / cl.z;
      q.x /= cl.w;
      // Flat, sharper underside; tall billowy top.
      q.y *= q.y < 0.0 ? 2.1 : 0.85;
      float base = 1.0 - length(q);
      if (base < -0.7) continue;
      vec2 s = rel + uSeeds[i];
      // Big rounded lumps scallop the outline; fBm adds wisps on top.
      float lumps = billow(s * 7.0 + vec2(t, 0.0));
      float n = fbm(s * 13.0 + vec2(t, -t * 0.5));
      c = max(c, base * 1.15 + (lumps - 0.45) * 0.9 + (n - 0.5) * 0.45);
    }
    return c;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    vec2 p = vec2((uv.x - 0.5) * uAspect, uv.y - 0.5);
    float t = uTime * 0.012;

    float d = field(p, t);
    float sun = 1.0;

    // Slightly past the edge, so filtered lookups at the rim see real light.
    if (d > -0.25) {
      // March toward a low sun on the upper right.
      vec2 L = normalize(vec2(0.75, 0.6)) * 0.035;
      float occ = 0.0;
      for (int k = 1; k <= 2; k++) {
        occ += max(field(p + L * float(k), t), 0.0);
      }
      sun = exp(-occ * 1.5);

      // Per-billow relief: the density gradient toward the sun lights the
      // near side of every lump and shades the far side.
      float relief = clamp((d - field(p + L * 0.4, t)) * 3.0, -1.0, 1.0);
      sun = clamp(sun + relief * 0.35, 0.0, 1.0);
    }

    float v = floor(clamp((d - ${D_MIN.toFixed(1)}) / ${D_SPAN.toFixed(1)}, 0.0, 1.0) * 65535.0 + 0.5);
    float hi = floor(v / 256.0);
    gl_FragColor = vec4(hi / 255.0, (v - hi * 256.0) / 255.0, sun, 1.0);
  }
`

// Pass 2 (every drawn frame, cheap): sky, the baked clouds scrolled by the
// wind since the last bake, the cursor cut, grain and vignette. The cut only
// decides where sky shows through; lighting comes from the uncut cloud.
// Otherwise the cut's sharp edges cast hard shadows and highlight bands, and
// healing areas show the cloud's own billows.
const COMPOSITE_FRAGMENT = /* glsl */ `
  precision highp float;

  uniform vec2 uRes;
  uniform float uAspect;
  uniform float uTime;
  uniform float uWindOffset;
  uniform float uShift;
  uniform sampler2D uTrail;
  uniform sampler2D uBake;
  uniform vec2 uBakeSize;

  ${NOISE}

  // Manually filtered: the density is packed into two bytes, which hardware
  // bilinear filtering would interpolate separately. Returns (d, sun).
  vec2 bakeTexel(vec2 ij) {
    vec4 s = texture2D(uBake, (clamp(ij, vec2(0.0), uBakeSize - 1.0) + 0.5) / uBakeSize);
    float v = floor(s.r * 255.0 + 0.5) * 256.0 + floor(s.g * 255.0 + 0.5);
    return vec2(v / 65535.0 * ${D_SPAN.toFixed(1)} + (${D_MIN.toFixed(1)}), s.b);
  }

  vec2 bake(vec2 uv) {
    vec2 st = uv * uBakeSize - 0.5;
    vec2 i = floor(st);
    vec2 f = st - i;
    return mix(
      mix(bakeTexel(i), bakeTexel(i + vec2(1.0, 0.0)), f.x),
      mix(bakeTexel(i + vec2(0.0, 1.0)), bakeTexel(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  // How much the cursor trail removes at p. The trail is scaled by lumpy
  // billow noise (in cloud space, so it drifts with the clouds): as it fades,
  // low lumps fill in first, so the two sides of a cut grow back as fluffy
  // fronts that meet, instead of a smooth band fading in.
  float erase(vec2 p) {
    vec2 cs = vec2(p.x / uAspect + 0.5 - uWindOffset, p.y + 0.5);
    float tr = texture2D(uTrail, cs).a;
    if (tr < 0.004) return 0.0;
    float lumps = billow(vec2(cs.x * uAspect, cs.y) * 45.0);
    return smoothstep(0.08, 0.45, tr * (0.35 + lumps * 1.2));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    vec2 p = vec2((uv.x - 0.5) * uAspect, uv.y - 0.5);

    vec3 skyTop = vec3(0.40, 0.56, 0.81);
    vec3 skyLow = vec3(0.50, 0.65, 0.87);
    vec3 sky = mix(skyLow, skyTop, smoothstep(0.0, 1.0, uv.y));
    vec3 col = sky;

    vec2 ds = bake(vec2(uv.x - uShift, uv.y));
    float d = ds.x;
    float cover = smoothstep(0.0, 0.2, d - erase(p) * 1.4);

    if (cover > 0.001) {
      float sun = ds.y;
      vec3 lit = vec3(1.0, 0.93, 0.78);
      vec3 mid = vec3(0.98, 0.80, 0.74);
      vec3 shadow = mix(vec3(0.80, 0.64, 0.75), sky, 0.25);
      vec3 cloudCol = sun < 0.5
        ? mix(shadow, mid, sun / 0.5)
        : mix(mid, lit, (sun - 0.5) / 0.5);
      // Silver lining: thin, sunlit edges glow.
      float edge = 1.0 - smoothstep(0.0, 0.4, d);
      cloudCol = mix(cloudCol, vec3(1.0, 0.97, 0.92), edge * sun * 0.4);

      col = mix(sky, cloudCol, cover * 0.97);
    }

    // Paper grain + gentle vignette.
    col += (hash(gl_FragCoord.xy + floor(uTime * 8.0)) - 0.5) * 0.025;
    col *= 1.0 - 0.15 * dot(uv - 0.5, uv - 0.5);

    gl_FragColor = vec4(col, 1.0);
  }
`

// Plain sky behind the canvas while it loads, or when WebGL is unavailable.
const FALLBACK_BACKGROUND = "linear-gradient(to bottom, #6a93d1, #7da3da)"

function mountSky(
  container: HTMLElement,
  { Renderer, Program, Mesh, Texture, Triangle, RenderTarget }: Ogl,
  reduceMotion: boolean
): (() => void) | undefined {
  // A fresh canvas per effect run: cleanup loses the WebGL context, and a
  // lost context is permanent for its canvas, so reusing the element (Strict
  // Mode, navigating back) would hand OGL a dead context with no extensions.
  const canvas = document.createElement("canvas")
  canvas.className =
    "block h-full w-full opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"

  const baseDpr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.75

  let renderer: InstanceType<Ogl["Renderer"]>
  try {
    renderer = new Renderer({
      canvas,
      webgl: 1,
      alpha: false,
      antialias: false,
      depth: false,
      dpr: baseDpr,
    })
  } catch {
    return
  }
  const gl = renderer.gl
  if (gl.isContextLost() || !renderer.bindVertexArray) return

  // Cursor trail, drawn on a 2D canvas in cloud space (uv shifted by the
  // wind) and uploaded as an alpha-only texture when it changes. Row 0 is
  // uv y = 0, hence flipY off.
  const trailCanvas = document.createElement("canvas")
  trailCanvas.width = TRAIL_SIZE
  trailCanvas.height = TRAIL_SIZE
  const trailCtx = trailCanvas.getContext("2d")
  if (!trailCtx) return
  const trailTexture = new Texture(gl, {
    image: trailCanvas,
    format: gl.ALPHA,
    internalFormat: gl.ALPHA,
    wrapS: gl.REPEAT,
    wrapT: gl.CLAMP_TO_EDGE,
    generateMipmaps: false,
    minFilter: gl.LINEAR,
    flipY: false,
  })
  let trailDirty = false

  container.appendChild(canvas)

  // Plain arrays, not Float32Array: OGL only binds `uClouds[0]`-style array
  // uniforms when Array.isArray(value) is true.
  const clouds = randomStartLayout().map(([x, y, r, s]) => ({ x, y, r, s }))
  const cloudData: number[] = new Array(MAX_CLOUDS * 4).fill(0)
  const seedData: number[] = clouds.flatMap(() => [
    Math.random() * 100,
    Math.random() * 100,
  ])

  const aspect = () => window.innerWidth / window.innerHeight
  const geometry = new Triangle(gl)

  const bakeTarget = new RenderTarget(gl, {
    width: 2,
    height: 2,
    depth: false,
    minFilter: gl.NEAREST, // filtered by hand in the composite shader
  })
  const bakeProgram = new Program(gl, {
    vertex: VERTEX,
    fragment: BAKE_FRAGMENT,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uRes: { value: [2, 2] },
      uAspect: { value: aspect() },
      uTime: { value: 0 },
      uClouds: { value: cloudData },
      uSeeds: { value: seedData },
    },
  })
  const bakeMesh = new Mesh(gl, { geometry, program: bakeProgram })

  const program = new Program(gl, {
    vertex: VERTEX,
    fragment: COMPOSITE_FRAGMENT,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uRes: { value: [1, 1] },
      uAspect: { value: aspect() },
      uTime: { value: 0 },
      uWindOffset: { value: 0 },
      uShift: { value: 0 },
      uTrail: { value: trailTexture },
      uBake: { value: bakeTarget.texture },
      uBakeSize: { value: [2, 2] },
    },
  })
  const mesh = new Mesh(gl, { geometry, program })

  let windOffset = 0

  // Unit-radius soft brush, scaled into place per dab. Low alpha because
  // dabs overlap heavily along the stroke.
  const brush = trailCtx.createRadialGradient(0, 0, 0, 0, 0, 1)
  brush.addColorStop(0, "rgba(255,255,255,0.15)")
  brush.addColorStop(1, "rgba(255,255,255,0)")

  // Seconds since the last dab (sim time); >= TRAIL_ACTIVE_SECONDS means the
  // trail is empty and costs nothing.
  let trailIdle = TRAIL_ACTIVE_SECONDS

  // Soft round dab at uv (x, y), wrapped horizontally so strokes near the
  // seam show up on both sides.
  const dab = (x: number, y: number) => {
    const ry = BRUSH_RADIUS * TRAIL_SIZE
    const rx = ry / aspect()
    const cx = (((x - windOffset) % 1) + 1) % 1
    for (const shift of [-1, 0, 1]) {
      const px = (cx + shift) * TRAIL_SIZE
      if (px + rx < 0 || px - rx > TRAIL_SIZE) continue
      trailCtx.save()
      trailCtx.translate(px, y * TRAIL_SIZE)
      trailCtx.scale(rx, ry)
      trailCtx.fillStyle = brush
      trailCtx.beginPath()
      trailCtx.arc(0, 0, 1, 0, Math.PI * 2)
      trailCtx.fill()
      trailCtx.restore()
    }
    trailDirty = true
    trailIdle = 0
  }

  // The stroke is a quadratic curve through the midpoints of successive
  // pointer samples (each sample is the control point), so corners between
  // events are rounded off. Dabs are spaced closely along it so the line has
  // an even width.
  let prev: { x: number; y: number } | null = null
  let mid: { x: number; y: number } | null = null
  const addPoint = (x: number, y: number) => {
    if (!prev || !mid) {
      prev = { x, y }
      mid = { x, y }
      dab(x, y)
      return
    }
    const next = { x: (prev.x + x) / 2, y: (prev.y + y) / 2 }
    const a = aspect()
    const len =
      Math.hypot((prev.x - mid.x) * a, prev.y - mid.y) +
      Math.hypot((next.x - prev.x) * a, next.y - prev.y)
    const steps = Math.max(1, Math.ceil(len / (BRUSH_RADIUS * 0.2)))
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      const u = 1 - t
      dab(
        u * u * mid.x + 2 * u * t * prev.x + t * t * next.x,
        u * u * mid.y + 2 * u * t * prev.y + t * t * next.y
      )
    }
    mid = next
    prev = { x, y }
  }
  const onMove = (e: PointerEvent) => {
    // Coalesced events carry every sample since the last frame, not just
    // the latest, for a smoother path on fast swipes.
    const events = e.getCoalescedEvents?.() ?? []
    for (const ev of events.length ? events : [e]) {
      addPoint(
        ev.clientX / window.innerWidth,
        1 - ev.clientY / window.innerHeight
      )
    }
  }
  const onLeave = () => {
    prev = null
    mid = null
  }

  // Healing runs in coarse steps: tiny per-frame fades would stall on the
  // canvas's 8-bit alpha.
  let healAcc = 0
  const heal = (dt: number) => {
    healAcc += dt
    if (healAcc < 0.1) return
    trailCtx.globalCompositeOperation = "destination-out"
    trailCtx.fillStyle = `rgba(0,0,0,${1 - Math.exp(-healAcc / HEAL_SECONDS)})`
    trailCtx.fillRect(0, 0, TRAIL_SIZE, TRAIL_SIZE)
    trailCtx.globalCompositeOperation = "source-over"
    healAcc = 0
    trailDirty = true
  }

  let time = 12
  let bakeTime = -Infinity
  let needBake = true

  const step = (dt: number) => {
    time += dt
    // Not wrapped: the trail texture repeats on its own, and the shader's
    // lump noise must stay continuous.
    windOffset += WIND * dt
    const a = aspect()
    for (const cl of clouds) {
      cl.x += WIND * dt
      // Wrap once fully off the right edge.
      const span = (cl.r * cl.s * 1.6) / a
      if (cl.x - span > 1) cl.x = -span
    }
    if (trailIdle < TRAIL_ACTIVE_SECONDS) {
      heal(dt)
      trailIdle += dt
      if (trailIdle >= TRAIL_ACTIVE_SECONDS) {
        // Faded to nothing: wipe the 8-bit residue, upload once, go idle.
        trailCtx.clearRect(0, 0, TRAIL_SIZE, TRAIL_SIZE)
        trailDirty = true
        healAcc = 0
      }
    }
  }

  const render = () => {
    if (needBake || time - bakeTime >= BAKE_INTERVAL) {
      for (let i = 0; i < clouds.length; i++) {
        const cl = clouds[i]
        cloudData[i * 4] = cl.x
        cloudData[i * 4 + 1] = cl.y
        cloudData[i * 4 + 2] = cl.r
        cloudData[i * 4 + 3] = cl.s
      }
      bakeProgram.uniforms.uTime.value = time
      renderer.render({ scene: bakeMesh, target: bakeTarget })
      bakeTime = time
      needBake = false
    }
    if (trailDirty) {
      trailTexture.needsUpdate = true
      trailDirty = false
    }
    program.uniforms.uTime.value = time
    program.uniforms.uWindOffset.value = windOffset
    // Clouds have drifted this far since the bake.
    program.uniforms.uShift.value = WIND * (time - bakeTime)
    renderer.render({ scene: mesh })
  }

  let quality = 0
  const resize = () => {
    const w = window.innerWidth
    const h = window.innerHeight
    const q = QUALITY_STEPS[quality]
    renderer.dpr = baseDpr * q
    renderer.setSize(w, h)
    // Render at reduced resolution, let CSS upscale for the soft-focus look.
    canvas.style.width = "100%"
    canvas.style.height = "100%"

    const bakeScale = Math.min(BAKE_SCALE, BAKE_MAX_WIDTH / w) * q
    const bw = Math.max(2, Math.round(w * bakeScale))
    const bh = Math.max(2, Math.round(h * bakeScale))
    bakeTarget.setSize(bw, bh)

    const ar = aspect()
    bakeProgram.uniforms.uRes.value = [bw, bh]
    bakeProgram.uniforms.uAspect.value = ar
    program.uniforms.uAspect.value = ar
    program.uniforms.uBakeSize.value = [bw, bh]
    program.uniforms.uRes.value = [gl.canvas.width, gl.canvas.height]
    needBake = true
    if (!running) render()
  }

  let raf = 0
  let lastFrame = performance.now()
  let running = false

  // Frame-rate governor: if rAF itself can't keep ~40fps, the GPU is the
  // bottleneck, so step the resolution down.
  let govFrames = 0
  let govStart = 0
  const govern = (now: number) => {
    if (quality >= QUALITY_STEPS.length - 1) return
    if (++govFrames === 1) {
      govStart = now
    } else if (govFrames > 60) {
      if ((now - govStart) / (govFrames - 1) > 25) {
        quality++
        resize()
      }
      govFrames = 0
    }
  }

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop)
    govern(now)
    const trailActive = trailIdle < TRAIL_ACTIVE_SECONDS
    // lastFrame only moves on drawn frames, so skipped ones add up in dt.
    if (!trailActive && now - lastFrame < IDLE_FRAME_MS - 2) return
    const dt = Math.min((now - lastFrame) / 1000, 0.05)
    lastFrame = now
    step(dt)
    render()
  }
  const start = () => {
    if (running || reduceMotion) return
    running = true
    lastFrame = performance.now()
    govFrames = 0
    raf = requestAnimationFrame(loop)
  }
  const stop = () => {
    running = false
    cancelAnimationFrame(raf)
  }
  const onVisibility = () => (document.hidden ? stop() : start())

  resize()
  window.addEventListener("resize", resize)
  if (!reduceMotion) {
    window.addEventListener("pointermove", onMove)
    document.addEventListener("pointerleave", onLeave)
  }

  render()
  canvas.dataset.ready = "true"
  start()
  document.addEventListener("visibilitychange", onVisibility)

  return () => {
    stop()
    window.removeEventListener("resize", resize)
    window.removeEventListener("pointermove", onMove)
    document.removeEventListener("pointerleave", onLeave)
    document.removeEventListener("visibilitychange", onVisibility)
    gl.getExtension("WEBGL_lose_context")?.loseContext()
    canvas.remove()
  }
}

interface SkyBackgroundProps {
  className?: string
}

export function SkyBackground({ className }: SkyBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection
    if (connection?.saveData || (navigator.hardwareConcurrency ?? 4) <= 2) {
      return
    }

    // OGL loads after the page is interactive, in its own chunk, so neither
    // the download nor the shader compile competes with hydration.
    let cancelled = false
    let teardown: (() => void) | undefined
    const boot = () => {
      import("ogl").then((ogl) => {
        if (cancelled) return
        teardown = mountSky(container, ogl, reduceMotion)
      })
    }

    let idleId = 0
    let timeoutId: ReturnType<typeof setTimeout> | undefined
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(boot, { timeout: 1000 })
    } else {
      timeoutId = setTimeout(boot, 50)
    }

    return () => {
      cancelled = true
      if (idleId) window.cancelIdleCallback(idleId)
      if (timeoutId) clearTimeout(timeoutId)
      teardown?.()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={cn("pointer-events-none fixed inset-0 -z-10", className)}
      style={{ background: FALLBACK_BACKGROUND }}
    />
  )
}
