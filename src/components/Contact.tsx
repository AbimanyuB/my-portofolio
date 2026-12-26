import { data } from '../data/portfolio'
import BlockField from './BlockField'
import SectionTitle from './SectionTitle'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <BlockField top={0.2} fade={0.3} />
      <div className="wrap">
        <SectionTitle>Open to new opportunities</SectionTitle>
        <a className="mail" href={`mailto:${data.email}`}>
          {data.email}
        </a>
        <div className="acts">
          <a className="btn" href={data.cvFile} download>
            Download CV
          </a>
          <a className="txt" href={`tel:${data.phone.replace(/[^+\d]/g, '')}`}>
            {data.phone}
          </a>
          <a className="txt" href={data.githubUrl} target="_blank" rel="noopener noreferrer">
            {data.github}
          </a>
          <a className="txt" href={data.linkedinUrl} target="_blank" rel="noopener noreferrer">
            {data.linkedin}
          </a>
        </div>
        <p className="copy">
          © {new Date().getFullYear()} {data.name}
        </p>
      </div>
    </section>
  )
}
