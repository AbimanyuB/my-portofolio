import { useState } from 'react'
import { data } from '../data/portfolio'
import SectionTitle from './SectionTitle'

// Heavier and wider letters mean a higher level.
const levelClass: Record<string, string> = { Expert: 'L3', Advanced: 'L2', Intermediate: 'L1' }

export default function Skills() {
  const [area, setArea] = useState<string | null>(null)

  return (
    <section className="skills wrap" id="skills">
      <SectionTitle>Skills</SectionTitle>
      <div className="areas" role="group" aria-label="Highlight skills by area">
        {data.skillCategories.map(({ category }) => (
          <button
            key={category}
            type="button"
            aria-pressed={area === category}
            onClick={() => setArea(area === category ? null : category)}
          >
            {category}
          </button>
        ))}
      </div>
      <ul className={`wall ${area ? 'pick' : ''}`}>
        {data.skillCategories.flatMap(({ category, skills }) =>
          skills.map(({ name, level }) => (
            <li key={name} className={`${levelClass[level]} ${area === category ? 'hit' : ''}`}>
              {name}
              <span className="sr"> ({level})</span>
            </li>
          )),
        )}
      </ul>
      <p className="key">
        {Object.entries(levelClass).map(([level, className]) => (
          <b key={level} className={className}>
            {level}
          </b>
        ))}
      </p>
    </section>
  )
}
