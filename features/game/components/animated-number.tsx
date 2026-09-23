"use client"

import { useEffect, useRef, useState } from "react"
import { animate, useReducedMotion } from "framer-motion"

/** Counts from the previously shown value to `value` (instant with reduced motion). */
export function AnimatedNumber({
  value,
  className,
  durationS = 0.8,
}: {
  value: number
  className?: string
  durationS?: number
}) {
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(value)
  const fromRef = useRef(value)

  useEffect(() => {
    const from = fromRef.current
    fromRef.current = value
    if (reduceMotion || from === value) {
      queueMicrotask(() => setDisplay(value))
      return
    }
    const controls = animate(from, value, {
      duration: durationS,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [value, reduceMotion, durationS])

  return <span className={className}>{display}</span>
}
