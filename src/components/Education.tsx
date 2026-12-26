import { data } from '../data/portfolio'

export default function Education() {
  return (
    <section className="edu wrap" id="education" aria-label="Education and languages">
      {data.education.map(edu => (
        <div key={edu.institution}>
          <h3>{edu.institution}</h3>
          <p>
            {edu.degree}, {edu.field}
            <br />
            {edu.duration}
          </p>
        </div>
      ))}
      <div>
        <h3>Languages</h3>
        {data.languages.map(l => (
          <p key={l.lang}>
            {l.lang}, {l.level.toLowerCase()}
          </p>
        ))}
      </div>
    </section>
  )
}
