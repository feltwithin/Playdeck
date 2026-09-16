"use client"

import { useEffect, useState } from "react"

/** Debounce a fast-changing value (e.g. editor markdown) for expensive derived work. */
export function useDebouncedValue<T>(value: T, delayMs = 150): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    if (debounced === value) return
    const timer = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- compare latest value only
  }, [value, delayMs])

  return debounced
}
