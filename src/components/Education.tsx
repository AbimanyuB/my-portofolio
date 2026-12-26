import { data } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education" className="container-page pb-20 sm:pb-28">
      <h2 className="section-title">Education and languages</h2>
      <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {data.education.map(edu => (
          <div key={edu.institution}>
            <h3 className="text-xl font-bold">{edu.institution}</h3>
            <p className="mt-1">
              {edu.degree}, {edu.field}
            </p>
            <p className="text-muted">{edu.duration}</p>
          </div>
        ))}
        <div>
          <h3 className="text-xl font-bold">Languages</h3>
          <ul className="mt-1">
            {data.languages.map(l => (
              <li key={l.lang}>
                {l.lang} <span className="text-muted">({l.level.toLowerCase()})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
