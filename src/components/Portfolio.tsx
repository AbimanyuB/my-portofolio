import { useRef, type CSSProperties } from 'react'
import { data } from '../data/portfolio'
import { clamp, useScroll } from '../lib/useScroll'
import SectionTitle from './SectionTitle'

const STICKY_TOP = 88 // matches .card in index.css

export default function Portfolio() {
  const deck = useRef<HTMLDivElement>(null)

  // Screenshots swing flat as a card arrives; a card shrinks as the next one covers it.
  useScroll(() => {
    if (!document.documentElement.classList.contains('anim')) return
    const cards = [...deck.current!.children] as HTMLElement[]
    const travel = innerHeight * 0.8
    const remaining = cards.map(card => clamp((card.getBoundingClientRect().top - STICKY_TOP) / travel))
    cards.forEach((card, i) => {
      const covered = innerWidth > 860 && i < cards.length - 1 ? 1 - remaining[i + 1] : 0
      card.style.setProperty('--r', String(remaining[i]))
      card.style.setProperty('--s', String(1 - 0.07 * covered))
    })
  })

  return (
    <section className="work" id="portfolio">
      <div className="wrap">
        <SectionTitle>Projects</SectionTitle>
        <div className="deck" ref={deck}>
          {data.portfolio.map(
            ({ name, description, stack, url, cover }) =>
              cover && (
                <article
                  key={name}
                  className="card"
                  style={{ '--bg': cover.background, '--fg': cover.text } as CSSProperties}
                >
                  <div className="face">
                    <div className="info">
                      <div>
                        <h3 className="wide">{name}</h3>
                        <p>{description}</p>
                      </div>
                      <div>
                        <p>{stack.join(', ')}</p>
                        <a className="txt" href={url} target="_blank" rel="noopener noreferrer">
                          Visit {name}
                        </a>
                      </div>
                    </div>
                    <div className="shot">
                      <img src={cover.image} width={1440} height={900} loading="lazy" alt={`Screenshot of ${name}`} />
                    </div>
                  </div>
                </article>
              ),
          )}
        </div>
        {/* Projects without a cover have no site to show, so they are listed without a link. */}
        <div className="more">
          {data.portfolio
            .filter(project => !project.cover)
            .map(project => (
              <div key={project.name}>
                <h3 className="wide">{project.name}</h3>
                <p>{project.description}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}
