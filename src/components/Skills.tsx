import { useState } from 'react'
import { data } from '../data/portfolio'
import SectionTitle from './SectionTitle'

// Heavy, wide letters mark the core stack.
const isCore = (skill: string) => data.coreStack.includes(skill)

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
          skills.map(skill => (
            <li key={skill} className={`${isCore(skill) ? 'core' : 'other'} ${area === category ? 'hit' : ''}`}>
              {skill}
              {isCore(skill) && <span className="sr"> (core stack)</span>}
            </li>
          )),
        )}
      </ul>
      <p className="key">
        <b className="core">Core stack</b>
        <b className="other">Also used</b>
      </p>
    </section>
  )
}
