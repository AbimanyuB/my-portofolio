import { useEffect, useRef, useState } from 'react'

export default function SectionTitle({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold: 0.2 },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <h2 ref={ref} className={`wide up ${seen ? 'in' : ''}`}>
      <span>{children}</span>
    </h2>
  )
}
