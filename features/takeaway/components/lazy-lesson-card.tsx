"use client"

import {
  memo,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

const VIEWPORT_MARGIN_PX = 600
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect

type Props = {
  children: ReactNode
  /** Scroll container to observe against (defaults to the viewport). */
  root?: Element | null
  /** Reserved space while hidden, to limit scroll jump. */
  estimatedHeight?: number
  className?: string
}

/**
 * Mounts its children only when the card approaches the viewport, so long
 * lessons don't render dozens of markdown/KaTeX cards up front. Once shown,
 * the card stays mounted.
 */
export const LazyLessonCard = memo(function LazyLessonCard({
  children,
  root = null,
  estimatedHeight = 320,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useIsomorphicLayoutEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }

    // Synchronous first check: fill above-the-fold cards before the observer
    // callback lands, avoiding a placeholder flash on mount.
    const rootRect = root
      ? root.getBoundingClientRect()
      : { top: 0, bottom: window.innerHeight }
    const rect = el.getBoundingClientRect()
    if (
      rect.top <= rootRect.bottom + VIEWPORT_MARGIN_PX &&
      rect.bottom >= rootRect.top - VIEWPORT_MARGIN_PX
    ) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setVisible(true)
        observer.disconnect()
      },
      { root, rootMargin: `${VIEWPORT_MARGIN_PX}px 0px` }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible, root])

  return (
    <div
      ref={ref}
      className={className}
      style={visible ? undefined : { minHeight: estimatedHeight }}
    >
      {visible ? children : null}
    </div>
  )
})
