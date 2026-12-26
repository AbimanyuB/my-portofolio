import { useState } from 'react'
import { data } from '../data/portfolio'

const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#portfolio' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header
      className="on-pine sticky top-0 z-10 bg-pine text-white"
      onKeyDown={e => e.key === 'Escape' && setOpen(false)}
    >
      <div className="container-page flex flex-wrap items-center justify-between">
        <a href="#top" className="flex min-h-[64px] items-center font-bold">
          {data.name}
        </a>
        <button
          type="button"
          className="min-h-[44px] px-2 font-medium md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} w-full pb-4 md:block md:w-auto md:pb-0`}
        >
          <ul className="md:flex md:gap-7">
            {links.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
