import { data } from '../data/portfolio'
import CareerTimeline from './CareerTimeline'

export default function Hero() {
  return (
    <section id="top" className="on-pine bg-pine text-white">
      <div className="container-page pb-16 pt-10 sm:pb-20 sm:pt-12">
        <h1 className="text-[clamp(2.75rem,8vw,6rem)] font-bold leading-[0.95] tracking-tight">
          {data.name}
        </h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            <p className="text-balance font-bold">
              {data.title} in {data.location}
            </p>
            <p className="mt-3 text-mint-light">{data.intro}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={data.cvFile} download className="btn-sun">
              Download CV (PDF)
            </a>
            <a href={`mailto:${data.email}`} className="text-link inline-flex min-h-[44px] items-center">
              Email me
            </a>
          </div>
        </div>
        <CareerTimeline />
      </div>
    </section>
  )
}
