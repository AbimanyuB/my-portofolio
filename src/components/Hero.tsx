import type { CSSProperties } from 'react'
import { data } from '../data/portfolio'
import BlockField from './BlockField'

const words = data.name.split(' ')

export default function Hero() {
  let index = 0
  return (
    <section className="hero">
      <BlockField top={0.17} fade={0.46} />
      <div className="wrap">
        <h1 className="wide">
          <span className="sr">{data.name}</span>
          <span aria-hidden="true">
            {words.map((word, w) => (
              <span key={word}>
                {w > 0 && ' '}
                <span className="w">
                  {[...word].map((char, c) => (
                    <span key={c} className="c" style={{ '--i': index++ } as CSSProperties}>
                      {char}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </span>
        </h1>
        <div className="row late">
          <p className="lead">
            <strong>{data.tagline}</strong> {data.intro}
          </p>
          <div className="acts">
            <a className="btn" href={data.cvFile} download>
              Download CV
            </a>
            <a className="txt" href="#portfolio">
              See projects
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
