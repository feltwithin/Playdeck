"use client"

import { useRef, type CSSProperties, type ReactNode } from "react"

import { cn } from "@/design-system"
import { useAutoFitSlideMath } from "@/features/slides/fit-slide-math"

export const REVEAL_WIDTH = 960
export const REVEAL_HEIGHT = 700
export const SLIDE_PAPER = "#f5f4f0"

/**
 * Kept for backwards compatibility. Thumbs no longer rely on section-level
 * flex: `reveal.css` forces `.reveal .slides>section.present{display:block}`
 * (higher specificity, unlayered), so `flex items-center justify-center` on
 * the section is dead — content top-aligns while live (positioned by Reveal
 * JS) stays centered. Centering now lives on {@link ThumbCenterStage}.
 */
export function slideSectionClassName(): string {
  return "present"
}

export function SlideMarkdownHtml({ html }: { html: string }) {
  const inner = html.trim() === "" ? "<p>Empty slide</p>" : html
  const ref = useRef<HTMLDivElement>(null)
  useAutoFitSlideMath(ref, html)
  return (
    <div
      ref={ref}
      className="w-full"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}

const THUMB_STAGE_STYLE: CSSProperties = {
  width: REVEAL_WIDTH,
  height: REVEAL_HEIGHT,
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 32,
}

/**
 * Owns thumb centering + padding on an inner div that `reveal.css` doesn't
 * target, instead of fighting it on the `section` (whose display/padding it
 * forces with `!important`-grade specificity). Fixed 960x700 so the outer
 * `scale(calc(100cqw / 960px))` canvas math keeps working.
 * The `playdeck-thumb` class scopes the mini type scale (see globals.css);
 * live Reveal keeps its 42px theme untouched.
 */
export function ThumbCenterStage({ children }: { children: ReactNode }) {
  return (
    <div className="playdeck-thumb" style={THUMB_STAGE_STYLE}>
      <div className="w-full">{children}</div>
    </div>
  )
}

/**
 * Static Reveal shell for thumbs: same `.reveal-viewport > .reveal > .slides
 * > section` nesting as live so theme fonts/colors inherit, without a Reveal
 * instance. Content must go in a `div.w-full` inside the centered stage
 * (never `dangerouslySetInnerHTML` directly on the section, which lays blocks
 * out side-by-side as flex items).
 */
export function ThumbRevealBase({ children }: { children: ReactNode }) {
  return (
    <div
      className="reveal-viewport"
      style={{
        width: REVEAL_WIDTH,
        height: REVEAL_HEIGHT,
        backgroundColor: SLIDE_PAPER,
      }}
    >
      <div
        className="reveal center"
        style={{ width: "100%", height: "100%" }}
      >
        <div className="slides">
          <section
            className="present"
            data-background-color={SLIDE_PAPER}
            style={{ width: "100%", height: "100%" }}
          >
            <ThumbCenterStage>{children}</ThumbCenterStage>
          </section>
        </div>
      </div>
    </div>
  )
}

/**
 * Mini version of the live `absolute inset-0 z-10 bg-background` overlay stack
 * (`deck-reveal-presenter.tsx`, `deck-reveal-preview.tsx`).
 * Live uses `overflow-auto`; thumbs use `overflow-hidden` + `pointer-events-none`
 * so minis never show scrollbars and never capture clicks.
 */
export function ThumbOverlayShell({
  wide = false,
  children,
}: {
  wide?: boolean
  children: ReactNode
}) {
  return (
    <div
      className="absolute inset-0 z-10 flex flex-col bg-background"
      role="presentation"
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-6 py-8 md:px-10">
        <div
          className={cn(
            "mx-auto flex w-full flex-1 flex-col justify-center",
            wide ? "max-w-4xl" : "max-w-lg",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
