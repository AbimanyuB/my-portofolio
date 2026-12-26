import { data } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="on-pine bg-pine text-white">
      <div className="container-page py-20 sm:py-28">
        <h2 className="section-title">Contact</h2>
        <p className="mt-4 text-lg text-mint-light">I’m open to new opportunities.</p>
        <a
          href={`mailto:${data.email}`}
          className="text-link mt-6 inline-block py-2 text-[clamp(1rem,4.8vw,3.25rem)] font-bold tracking-tight"
        >
          {data.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={data.cvFile} download className="btn-sun">
            Download CV (PDF)
          </a>
          <a href={`tel:${data.phone.replace(/[^+\d]/g, '')}`} className="text-link inline-flex min-h-[44px] items-center">
            {data.phone}
          </a>
          <a
            href={data.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex min-h-[44px] items-center"
          >
            {data.github}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
