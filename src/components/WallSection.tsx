import type { WallSegment } from '../data/show'
import { HostNotes } from './HostNotes'
import { Prompts } from './Prompts'
import { SectionIntro } from './SectionIntro'

export function WallSection({ segment }: { segment: WallSegment }) {
  return (
    <section
      className="section wall-section"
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
        description={segment.intro}
        aside={
          <span className="aside-stamp">
            {segment.items.length} duyuru
            <span className="aside-divider" aria-hidden="true" />
            {segment.order}
          </span>
        }
      />

      <div className="wall-grid">
        {segment.items.map((item, index) => (
          <article className={`wall-card accent-${item.accent}`} key={item.title}>
            <div className="wall-card-top">
              <span className="wall-kind">{item.kind}</span>
              <span className="wall-index">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="wall-title">{item.title}</h3>
            <p className="wall-detail">{item.detail}</p>
            <span className="wall-meta">{item.meta}</span>
          </article>
        ))}
      </div>

      <div className="leak-note">
        <div className="leak-label">
          <span className="leak-dot" aria-hidden="true" />
          Sızıntı notu
        </div>
        <p>{segment.note}</p>
      </div>

      <Prompts items={segment.prompts} meta="3 soru · 4 dakika" />
      <HostNotes items={segment.notes} />
    </section>
  )
}
