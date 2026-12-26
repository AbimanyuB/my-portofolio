import { data } from '../data/portfolio'

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-mint-light">
      <div className="container-page py-20 sm:py-28">
        <h2 className="section-title">Projects</h2>
        <ul className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {data.portfolio.map((project, i) => (
            <li key={project.name} className={i === 0 ? 'md:col-span-2' : ''}>
              <h3 className={`font-bold tracking-tight ${i === 0 ? 'text-4xl sm:text-6xl' : 'text-2xl'}`}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-block py-1"
                >
                  {project.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              <p className={`mt-2 max-w-[60ch] leading-relaxed ${i === 0 ? 'text-xl' : ''}`}>
                {project.description}
              </p>
              <p className="mt-2 text-muted">{project.stack.join(', ')}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
