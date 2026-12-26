import { useEffect, useRef } from 'react'

/** Calls back on mount, then at most once per frame while the page scrolls or resizes. */
export function useScroll(callback: () => void) {
  const latest = useRef(callback)
  latest.current = callback

  useEffect(() => {
    let frame = 0
    const run = () => {
      frame = 0
      latest.current()
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(run)
    }
    run()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
    }
  }, [])
}

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
