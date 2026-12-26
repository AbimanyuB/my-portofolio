import { useRef, useState } from 'react'
import { data } from '../data/portfolio'
import { clamp, useScroll } from '../lib/useScroll'
import SectionTitle from './SectionTitle'

const digits = [...'0123456789']

export default function Experience() {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const { duration } = data.experience[active]
  const startYear = duration.match(/\d{4}/)![0]

  // The role closest to the middle of the screen is the active one.
  useScroll(() => {
    const middle = innerHeight / 2
    const box = list.current!.getBoundingClientRect()
    list.current!.style.setProperty('--p', String(clamp((middle - box.top) / box.height)))
    const distances = [...list.current!.children].map(role => {
      const { top, height } = role.getBoundingClientRect()
      return Math.abs(top + height / 2 - middle)
    })
    setActive(distances.indexOf(Math.min(...distances)))
  })

  return (
    <section className="exp wrap" id="experience">
      <SectionTitle>Experience</SectionTitle>
      <div className="cols">
        <div aria-hidden="true">
          <div className="dial">
            <div className="year wide">
              {[...startYear].map((digit, i) => (
                <span key={i} style={{ transform: `translateY(-${digit}em)` }}>
                  {digits.map(d => (
                    <i key={d}>{d}</i>
                  ))}
                </span>
              ))}
            </div>
            <p>{duration}</p>
          </div>
        </div>
        <ol className="roles" ref={list}>
          {data.experience.map((exp, i) => (
            <li key={exp.company} className={`role ${i === active ? 'on' : ''}`}>
              <p className="when">{exp.duration}</p>
              <h3>{exp.role}</h3>
              <p className="at">
                {exp.company}, {exp.project}
              </p>
              <ul>
                {exp.highlights.map(h => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="stack">{exp.stack.join(', ')}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
