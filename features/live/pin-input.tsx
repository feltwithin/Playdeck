"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
} from "framer-motion"

import { cn } from "@/design-system"

/**
 * A row of character boxes over one real input, so paste, one-time-code
 * autofill, the keyboard and screen readers all work as usual.
 */
export function PinInput({
  id,
  value,
  onChange,
  length = 6,
  disabled,
  busy,
  invalid,
  errorKey = 0,
  autoFocus,
  "aria-describedby": describedBy,
}: {
  id?: string
  value: string
  onChange: (value: string) => void
  length?: number
  disabled?: boolean
  /** Checking the code: the boxes ripple. */
  busy?: boolean
  invalid?: boolean
  /** Bump to shake the row (e.g. on every failed submit). */
  errorKey?: number
  autoFocus?: boolean
  "aria-describedby"?: string
}) {
  const reduceMotion = useReducedMotion()
  const inputRef = useRef<HTMLInputElement>(null)
  const [focused, setFocused] = useState(false)
  const [scope, animate] = useAnimate()

  useEffect(() => {
    if (!errorKey || reduceMotion || !scope.current) return
    animate(
      scope.current,
      { x: [0, -10, 9, -7, 5, -2, 0] },
      { duration: 0.42, ease: "easeOut" }
    )
  }, [errorKey, reduceMotion, animate, scope])

  // Keep the caret at the end: boxes are filled left to right.
  const pinCaret = () => {
    const el = inputRef.current
    if (el) el.setSelectionRange(el.value.length, el.value.length)
  }

  const activeIndex = Math.min(value.length, length - 1)

  return (
    <div ref={scope} className="relative">
      <input
        ref={inputRef}
        id={id}
        value={value}
        onChange={(e) => {
          const next = e.target.value.replace(/[^a-z0-9]/gi, "").toUpperCase().slice(0, length)
          onChange(next)
        }}
        onFocus={() => {
          setFocused(true)
          pinCaret()
        }}
        onBlur={() => setFocused(false)}
        onSelect={pinCaret}
        inputMode="text"
        autoCapitalize="characters"
        maxLength={length}
        autoComplete="one-time-code"
        autoCorrect="off"
        spellCheck={false}
        autoFocus={autoFocus}
        disabled={disabled}
        aria-label="Session code"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className="absolute inset-0 z-10 h-full w-full cursor-text bg-transparent text-transparent caret-transparent outline-none selection:bg-transparent disabled:cursor-default"
      />
      <div className="flex justify-between gap-2 sm:gap-2.5" aria-hidden>
        {Array.from({ length }, (_, i) => {
          const digit = value[i]
          const active = focused && !disabled && i === activeIndex
          return (
            <motion.div
              key={i}
              animate={
                busy && !reduceMotion
                  ? { y: [0, -5, 0], opacity: [1, 0.6, 1] }
                  : { y: 0, opacity: 1 }
              }
              transition={
                busy && !reduceMotion
                  ? {
                      duration: 0.9,
                      repeat: Infinity,
                      delay: i * 0.08,
                      ease: "easeInOut",
                    }
                  : { duration: 0.2 }
              }
              className={cn(
                "relative flex aspect-[5/6] min-w-0 flex-1 items-center justify-center rounded-2xl border text-[1.75rem] font-semibold text-[#1c2740] uppercase tabular-nums shadow-[inset_0_1px_2px_rgb(28_39_64/0.06)] transition-[background-color,border-color,box-shadow] duration-200 sm:text-[2rem]",
                digit
                  ? "border-white/90 bg-white/85"
                  : "border-white/70 bg-white/50",
                active &&
                  "border-[#1c2740]/30 bg-white/90 shadow-[0_0_0_4px_rgb(28_39_64/0.1),0_6px_18px_-6px_rgb(40_60_120/0.35)]",
                invalid && !active && "border-[#c0392b]/40"
              )}
            >
              <AnimatePresence initial={false}>
                {digit && (
                  <motion.span
                    key={digit}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.5, y: 8 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, transition: { duration: 0 } }
                        : { opacity: 0, scale: 0.7, transition: { duration: 0.12 } }
                    }
                    transition={{ type: "spring", duration: 0.35, bounce: 0.4 }}
                    className="absolute"
                  >
                    {digit}
                  </motion.span>
                )}
              </AnimatePresence>
              {active && !digit && (
                <span className="h-7 w-0.5 animate-[pin-caret_1.1s_steps(1)_infinite] rounded-full bg-[#1c2740]/70 motion-reduce:animate-none" />
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
