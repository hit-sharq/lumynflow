'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Counts from 0 to `value` with an ease-out curve. Respects
 * prefers-reduced-motion by jumping straight to the final value.
 */
export function useCountUp(value: number, duration = 900): number {
  const [display, setDisplay] = useState(0)
  const frame = useRef<number | null>(null)
  const fromRef = useRef(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplay(value)
      return
    }

    const from = fromRef.current
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(from + (value - from) * eased))
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick)
      } else {
        fromRef.current = value
      }
    }

    frame.current = requestAnimationFrame(tick)
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [value, duration])

  return display
}
