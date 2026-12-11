import type { RecapSegment } from '../data/show'
import { SectionIntro } from './SectionIntro'

export function RecapSection({ segment }: { segment: RecapSegment }) {
  return (
    <section
      className="section recap-section"
      id={segment.id}
      aria-labelledby={`${segment.id}-title`}
    >
      <SectionIntro
        id={segment.id}
        no={segment.no}
        kicker={segment.kicker}
        title={segment.title}
        start={segment.start}
        duration={segment.duration}
        accent={segment.accent}
        description="Dün gece Los Angeles’ta ne oldu? Kısa bir özet, dört sayı ve X’te dönen ilk tartışma."
        aside={<span className="aside-stamp">3 saatlik tören → 86 dakika</span>}
      />

      <div className="stats-grid">
        {segment.stats.map((stat, index) => (
          <div className={`stat-block accent-${stat.accent}`} key={stat.label}>
            <div className="stat-top">
              <span className="stat-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
            <span className="stat-value">{stat.value}</span>
            <p className="stat-note">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="recap-grid">
        <div className="recap-story">
          <p className="recap-summary">{segment.summary}</p>
          <ul className="recap-bullets">
            {segment.bullets.map((bullet) => (
              <li key={bullet}>
                <span className="bullet-mark" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <p className="recap-source">
            Kaynak: The Game Awards, NPR, VGC, Polygon, Variety, The Verge.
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
          <span className="social-footnote">Tepkiler, kamuya açık X gönderilerinden derlendi.</span>
        </aside>
      </div>
    </section>
  )
}
