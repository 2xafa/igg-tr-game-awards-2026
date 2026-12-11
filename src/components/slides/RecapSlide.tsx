import type { RecapSegment } from '../../data/show'
import { covers } from '../../data/covers'
import { SlideChrome, SlideFoot } from '../Chrome'

const winnerStrip = [
  ['Crimson Desert', 'Crimson Desert'],
  ['Where Winds Meet', 'Where Winds Meet'],
  ['Big Walk', 'Big Walk'],
  ['Orbitals', 'Orbitals'],
  ['Mina the Hollower', 'Mina'],
  ['The Legend of Zelda: Ocarina of Time', 'Zelda: Ocarina'],
  ['Grand Theft Auto VI', 'GTA VI'],
]

interface RecapSlideProps {
  segment: RecapSegment
  index: number
  total: number
}

export function RecapSlide({ segment, index, total }: RecapSlideProps) {
  return (
    <section className="slide recap-slide" aria-labelledby="recap-heading">
      <SlideChrome
        tone="dark"
        no={segment.no}
        start={segment.start}
        duration={segment.duration}
      />

      <div className="slide-main recap-main">
        <div className="slide-title-row">
          <div>
            <p className="slide-kicker">{segment.kicker} · {segment.start}</p>
            <h2 id="recap-heading" className="slide-heading">
              {segment.title}
            </h2>
          </div>
          <p className="slide-description">
            Dün gece Los Angeles’ta ne oldu? Dört sayı ve geceye damga vuran
            ilk tartışma.
          </p>
        </div>

        <div className="stats-grid">
          {segment.stats.map((stat, statIndex) => (
            <div className={`stat-block accent-${stat.accent}`} key={stat.label}>
              <div className="stat-top">
                <span className="stat-index">
                  {String(statIndex + 1).padStart(2, '0')}
                </span>
                <span className="stat-label">{stat.label}</span>
              </div>
              <span className="stat-value">{stat.value}</span>
              <p className="stat-note">{stat.note}</p>
            </div>
          ))}
        </div>

        <div className="recap-lower">
          <div className="recap-text">
            <p className="recap-summary">{segment.summary}</p>
            <ul className="recap-bullets">
              {segment.bullets.map((bullet) => (
                <li key={bullet}>
                  <span className="bullet-mark" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <p className="recap-pullquote">
              GTA VI kazandı; gece sadece GTA VI değildi.
            </p>
          </div>

          <aside className="social-card" aria-label="X’te gece">
            <div className="social-card-top">
              <span className="social-label">
                <span className="social-x" aria-hidden="true">X</span>
                {segment.social.label}
              </span>
              <span className="chip chip-spoiler">Spoiler</span>
            </div>
            <p className="social-lead">{segment.social.text}</p>
            <p className="social-note">{segment.social.note}</p>
            <blockquote className="social-quote">
              {segment.social.reaction}
            </blockquote>
          </aside>
        </div>

        <div className="awards-strip" aria-label="Gecenin kazananları">
          <span className="awards-strip-label">Gecenin kazananları</span>
          <div className="awards-strip-covers">
            {winnerStrip.map(([title, short]) => {
              const cover = covers[title]
              return cover ? (
                <figure key={title}>
                  <img
                    src={cover.src}
                    alt={cover.alt}
                    style={{ objectPosition: cover.position }}
                  />
                  <figcaption>{short}</figcaption>
                </figure>
              ) : null
            })}
          </div>
        </div>
      </div>

      <SlideFoot index={index} total={total} tone="dark" label="Özet" />
    </section>
  )
}
