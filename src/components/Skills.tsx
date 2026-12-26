import { data } from '../data/portfolio'

const levels = ['Expert', 'Advanced', 'Intermediate']

export default function Skills() {
  return (
    <section id="skills" className="container-page py-20 sm:py-28">
      <h2 className="section-title">Skills</h2>
      <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {data.skillCategories.map(({ category, skills }) => (
          <div key={category}>
            <h3 className="text-xl font-bold">{category}</h3>
            <dl className="mt-3 space-y-3">
              {levels.map(level => {
                const names = skills.filter(s => s.level === level).map(s => s.name)
                return (
                  names.length > 0 && (
                    <div key={level}>
                      <dt className="text-muted">{level}</dt>
                      <dd className="leading-relaxed">{names.join(', ')}</dd>
                    </div>
                  )
                )
              })}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}
