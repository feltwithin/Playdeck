"use client"

import { useEffect, type RefObject } from "react"

export const SLIDE_MATH_MIN_SCALE = 0.5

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

function fitDisplayElement(el: HTMLElement, minScale: number): void {
  // Reset so measurement reflects the natural (unscaled) width.
  el.style.fontSize = ""
  el.dataset.mathFitted = "false"
  const available = el.clientWidth
  if (available <= 0) return
  // With `overflow-x: auto` the wrapper's scrollWidth is the full KaTeX
  // width when overflowing, otherwise fall back to the inner .katex width.
  const inner =
    el.querySelector<HTMLElement>(":scope .katex") ?? el.firstElementChild
  const needed = Math.max(
    el.scrollWidth,
    inner instanceof HTMLElement ? inner.scrollWidth : 0,
    inner instanceof HTMLElement
      ? inner.getBoundingClientRect().width
      : 0,
  )
  const scale = computeMathFitScale(needed, available, minScale)
  if (scale < 1) {
    el.style.fontSize = `${scale}em`
    el.dataset.mathFitted = "true"
  }
}

function fitInlineElement(
  el: HTMLElement,
  root: HTMLElement,
  minScale: number,
): void {
  el.style.fontSize = ""
  el.dataset.mathFitted = "false"
  const block =
    el.closest<HTMLElement>("p, li, .playdeck-col, section, div") ?? root
  const available = block.clientWidth > 0 ? block.clientWidth : root.clientWidth
  if (available <= 0) return
  const needed = Math.max(
    el.scrollWidth,
    el.getBoundingClientRect().width,
  )
  const scale = computeMathFitScale(needed, available, minScale)
  if (scale < 1) {
    el.style.fontSize = `${scale}em`
    el.dataset.mathFitted = "true"
  }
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

    const resize =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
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
