import { data } from '../data/portfolio'

export const roleId = (company: string) =>
  `role-${company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

export default function Experience() {
  return (
    <section id="experience" className="container-page py-20 sm:py-28">
      <h2 className="section-title">Experience</h2>
      <ol className="mt-12 space-y-16">
        {data.experience.map(exp => (
          <li
            key={exp.company}
            id={roleId(exp.company)}
            className="grid gap-x-12 gap-y-4 md:grid-cols-[15rem_1fr]"
          >
            <div>
              <h3 className="text-xl font-bold">{exp.company}</h3>
              <p className="mt-1 text-muted">{exp.duration}</p>
              <p className="text-muted">{exp.type}</p>
            </div>
            <div className="max-w-[68ch]">
              <p className="text-xl font-bold">{exp.role}</p>
              <p className="mt-1">{exp.project}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-mint">
                {exp.highlights.map(h => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="mt-4 text-muted">{exp.stack.join(', ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
