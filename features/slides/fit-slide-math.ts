"use client"

import { useEffect, type RefObject } from "react"

export const SLIDE_MATH_MIN_SCALE = 0.5

/** Subpixel / KaTeX italic-ink slack so exact fits don't still clip. */
export const SLIDE_MATH_FIT_SLACK_PX = 2

/**
 * Shrink-only fit ratio for overflowing math.
 * Returns 1 when content fits (never scales up), otherwise
 * `available / needed` clamped to `[minScale, 1]`.
 */
export function computeMathFitScale(
  contentWidth: number,
  availableWidth: number,
  minScale: number = SLIDE_MATH_MIN_SCALE,
): number {
  if (
    !Number.isFinite(contentWidth) ||
    !Number.isFinite(availableWidth) ||
    contentWidth <= 0 ||
    availableWidth <= 0
  ) {
    return 1
  }
  if (contentWidth <= availableWidth) return 1
  const raw = availableWidth / contentWidth
  if (raw >= 1) return 1
  if (raw <= minScale) return minScale
  return raw
}

function readInlineEmScale(el: HTMLElement): number {
  const raw = el.style.fontSize.trim()
  if (!raw.endsWith("em")) return 1
  const n = Number.parseFloat(raw)
  return Number.isFinite(n) && n > 0 ? n : 1
}

/**
 * Apply shrink-only fit without resetting font-size first.
 * Recovers natural width from `measured / currentScale` so observers
 * don't flash full-size. Marks `data-math-fitted`: "true" when shrunk
 * above the floor, "scroll" at `minScale` (overflow:auto fallback),
 * "false" when it already fits (overflow stays visible).
 */
function applyMathFit(
  el: HTMLElement,
  available: number,
  measured: number,
  minScale: number,
): void {
  if (available <= 0 || measured <= 0) return
  const currentScale = readInlineEmScale(el)
  const needed = measured / currentScale
  const targetAvailable = Math.max(1, available - SLIDE_MATH_FIT_SLACK_PX)
  const scale = computeMathFitScale(needed, targetAvailable, minScale)
  const nextFontSize = scale < 1 ? `${scale}em` : ""
  // "true" = shrunk, overflow:visible. "scroll" = hit the floor, keep
  // overflow:auto. Unfitted ("false") also stays visible — overflow:auto
  // shears KaTeX's last-row depth even when width already fits.
  const nextFitted =
    scale < 1 && scale > minScale ? "true" : scale < 1 ? "scroll" : "false"
  if (el.style.fontSize !== nextFontSize) {
    el.style.fontSize = nextFontSize
  }
  if (el.dataset.mathFitted !== nextFitted) {
    el.dataset.mathFitted = nextFitted
  }
}

function fitDisplayElement(el: HTMLElement, minScale: number): void {
  const available = el.clientWidth
  if (available <= 0) return
  // Layout widths only — getBoundingClientRect is visual and fights
  // Reveal/thumb CSS transforms.
  const inner =
    el.querySelector<HTMLElement>(":scope .katex") ?? el.firstElementChild
  const measured = Math.max(
    el.scrollWidth,
    inner instanceof HTMLElement ? inner.scrollWidth : 0,
  )
  applyMathFit(el, available, measured, minScale)
}

function fitInlineElement(
  el: HTMLElement,
  root: HTMLElement,
  minScale: number,
): void {
  const block =
    el.closest<HTMLElement>("p, li, .playdeck-col, section, div") ?? root
  const available = block.clientWidth > 0 ? block.clientWidth : root.clientWidth
  if (available <= 0) return
  applyMathFit(el, available, el.scrollWidth, minScale)
}

/**
 * Shrink every overflowing math block under `root` so it stays fully
 * visible. Display math (`.slide-math-display`) is the primary target
 * (matrices can't wrap); inline `.katex` inside columns is handled too.
 * Shrink-only: never enlarges, floors at `minScale` so extreme cases fall
 * back to the existing horizontal scroll.
 */
export function fitSlideMathInRoot(
  root: HTMLElement,
  minScale: number = SLIDE_MATH_MIN_SCALE,
): void {
  const displays = root.querySelectorAll<HTMLElement>(".slide-math-display")
  for (const el of displays) fitDisplayElement(el, minScale)
  // Inline math outside display wrappers (e.g. `$...$` in a narrow column):
  // only the outermost `.katex` node per formula.
  const inlines = root.querySelectorAll<HTMLElement>(".katex")
  for (const el of inlines) {
    if (el.closest(".slide-math-display")) continue
    if (el.parentElement?.closest(".katex")) continue
    fitInlineElement(el, root, minScale)
  }
}

function entryInlineSize(entry: ResizeObserverEntry): number {
  const box = entry.borderBoxSize
  if (Array.isArray(box) && box.length > 0 && typeof box[0]?.inlineSize === "number") {
    return box[0].inlineSize
  }
  // Older Safari: borderBoxSize is a single ResizeObserverSize, not an array.
  if (
    box &&
    !Array.isArray(box) &&
    typeof (box as ResizeObserverSize).inlineSize === "number"
  ) {
    return (box as ResizeObserverSize).inlineSize
  }
  return entry.contentRect.width
}

/**
 * Observe slide HTML and shrink overflowing math to fit. Attach to the
 * element that owns `dangerouslySetInnerHTML`. `resetKey` (e.g. the html
 * string) forces a refit when content swaps without a mutation record.
 */
export function useAutoFitSlideMath(
  rootRef: RefObject<HTMLElement | null>,
  resetKey?: string,
  minScale: number = SLIDE_MATH_MIN_SCALE,
): void {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (typeof window === "undefined") return

    let raf = 0
    let disposed = false
    let lastInlineSize = root.clientWidth
    const fit = () => {
      const node = rootRef.current
      if (!node || disposed) return
      fitSlideMathInRoot(node, minScale)
    }
    const schedule = () => {
      // jsdom (tests) has no rAF: fit synchronously instead of throwing.
      if (
        typeof requestAnimationFrame === "undefined" ||
        typeof cancelAnimationFrame === "undefined"
      ) {
        fit()
        return
      }
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          fit()
        })
      })
    }

    schedule()

    const mutation =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(schedule)
        : null
    mutation?.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    })

    // Width-only: height changes from shrink must not re-trigger fit
    // (that loop caused the full-size flash + oscillation).
    const resize =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver((entries) => {
            for (const entry of entries) {
              const inline = entryInlineSize(entry)
              if (inline === lastInlineSize) continue
              lastInlineSize = inline
              schedule()
            }
          })
        : null
    resize?.observe(root)

    const onWindowChange = () => schedule()
    window.addEventListener("resize", onWindowChange)
    window.addEventListener("orientationchange", onWindowChange)

    const fonts = typeof document !== "undefined" ? document.fonts : null
    // document.fonts is absent in jsdom: optional-chain the whole promise.
    fonts?.ready
      ?.then(() => {
        schedule()
      })
      ?.catch(() => {})

    return () => {
      disposed = true
      if (typeof cancelAnimationFrame !== "undefined") {
        cancelAnimationFrame(raf)
      }
      mutation?.disconnect()
      resize?.disconnect()
      window.removeEventListener("resize", onWindowChange)
      window.removeEventListener("orientationchange", onWindowChange)
    }
  }, [rootRef, resetKey, minScale])
}
