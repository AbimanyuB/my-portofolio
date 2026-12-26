import { useRef, useState } from 'react'
import { data } from '../data/portfolio'
import { useScroll } from '../lib/useScroll'

const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#portfolio' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [away, setAway] = useState(false)
  const lastY = useRef(0)

  useScroll(() => {
    const y = scrollY
    setSolid(y > 60)
    if (Math.abs(y - lastY.current) > 6) {
      setAway(y > lastY.current && y > 300)
      lastY.current = y
    }
  })

  const state = [open && 'open', solid && 'solid', away && !open && 'away'].filter(Boolean).join(' ')

  return (
    <header className={state} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap">
        <a className="name" href="#top">
          {data.name}
        </a>
        <button id="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" aria-label="Main">
          {links.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
