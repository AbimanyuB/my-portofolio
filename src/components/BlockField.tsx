import { useEffect, useRef } from 'react'
import { startBlockField } from '../lib/blockField'

interface Props {
  /** Share of the height that fades in at the top. */
  top: number
  /** Where the blocks start to fade out behind the text, from 0 (top) to 1. */
  fade: number
}

export default function BlockField({ top, fade }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => startBlockField(ref.current!, top, fade), [top, fade])
  return <canvas ref={ref} aria-hidden="true" />
}
