import type { MomentSegment } from '../data/show'
import { HostNotes } from './HostNotes'
import { Prompts } from './Prompts'
import { SectionIntro } from './SectionIntro'
import { MomentMark, type MarkVariant } from './Shapes'

const marks: Record<string, MarkVariant> = {
  bioshock: 'bioshock',
  'big-walk-speech': 'speech',
  'witcher-4': 'witcher',
  'resident-evil': 'resident-evil',
  'x-reactions': 'social',
}

const variantLabel: Record<MomentSegment['variant'], string> = {
  announcement: 'Duyuru',
  speech: 'Sahne',
  trailer: 'Fragman',
  social: 'Sosyal',
}

export function MomentSection({ segment }: { segment: MomentSegment }) {
  const mark = marks[segment.id] ?? 'bioshock'

  return (
    <section
      className={`section moment-section moment-${segment.variant} accent-${segment.accent}`}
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
        titleLang={
          segment.id === 'big-walk-speech' || segment.id === 'witcher-4'
            ? 'en'
            : 'tr'
        }
        aside={
          <span className="aside-stamp">
            {segment.order}
            <span className="aside-divider" aria-hidden="true" />
            {segment.start}
          </span>
        }
      />

      {segment.variant === 'speech' ? (
        <div className="speech-grid">
          <div className="speech-quote-col">
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote className="speech-quote">
              {segment.quote?.text}
            </blockquote>
            <cite className="speech-cite">{segment.quote?.by}</cite>
            <div className="speech-mark">
              <MomentMark variant={mark} />
              <span>{variantLabel[segment.variant]} / {segment.order}</span>
            </div>
          </div>

          <div className="speech-copy">
            {segment.contentNote ? (
              <p className="content-note">
                <span aria-hidden="true">!</span>
                {segment.contentNote}
              </p>
            ) : null}
            <p className="moment-body">{segment.body}</p>

            {segment.timeline ? (
              <ol className="moment-timeline">
                {segment.timeline.map((item) => (
                  <li key={item.label}>
                    <span className="timeline-label">{item.label}</span>
                    <span className="timeline-text">{item.text}</span>
                  </li>
                ))}
              </ol>
            ) : null}

            <div className="moment-why">
              <span className="moment-why-label">Neden konuşuyoruz?</span>
              <p>{segment.why}</p>
            </div>
          </div>
        </div>
      ) : segment.variant === 'social' ? (
        <div className="social-moment">
          <div className="social-moment-top">
            <div className="social-moment-mark">
              <MomentMark variant={mark} />
              <span>{variantLabel[segment.variant]} / {segment.order}</span>
            </div>
            <p className="moment-body social-moment-body">{segment.body}</p>
          </div>

          {segment.camps ? (
            <div className="camps-grid">
              {segment.camps.map((camp, index) => (
                <div className={`camp camp-${index + 1}`} key={camp.label}>
                  <div className="camp-head">
                    <span className="camp-no">0{index + 1}</span>
                    <h3>{camp.label}</h3>
                  </div>
                  <ul>
                    {camp.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}

          <div className="moment-why social-why">
            <span className="moment-why-label">Neden konuşuyoruz?</span>
            <p>{segment.why}</p>
          </div>
        </div>
      ) : (
        <div className="moment-grid">
          <div className="moment-art">
            <MomentMark variant={mark} />
            <div className="moment-art-caption">
              <span>{variantLabel[segment.variant]}</span>
              <span>{segment.order} / {segment.start}</span>
            </div>
          </div>

          <div className="moment-copy">
            {segment.contentNote ? (
              <p className="content-note">
                <span aria-hidden="true">!</span>
                {segment.contentNote}
              </p>
            ) : null}
            <p className="moment-body">{segment.body}</p>
            <div className="moment-why">
              <span className="moment-why-label">Neden konuşuyoruz?</span>
              <p>{segment.why}</p>
            </div>
          </div>
        </div>
      )}

      <Prompts items={segment.prompts} />
      <HostNotes items={segment.notes} transition={segment.transition} />
    </section>
  )
}
