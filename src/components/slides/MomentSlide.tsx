import type { MomentSegment } from '../../data/show'
import { covers } from '../../data/covers'
import { momentImages } from '../../data/moments'
import { SlideChrome, SlideFoot } from '../Chrome'

interface MomentSlideProps {
  segment: MomentSegment
  index: number
  total: number
}

const posterFacts: Record<
  string,
  { value: string; label: string; note: string }
> = {
  bioshock: {
    value: '13',
    label: 'yıl sonra',
    note: 'Rapture’a dönüş. Aynı gecede yeni oyun ve remake.',
  },
  'witcher-4': {
    value: '2028',
    label: 'beklenen yıl',
    note: 'Ciri, Geralt ve Lady Gaga. Most Anticipated ödülü.',
  },
}

export function MomentSlide({ segment, index, total }: MomentSlideProps) {
  const isSpeech = segment.variant === 'speech'
  const isSocial = segment.variant === 'social'
  const tone = isSpeech ? 'light' : 'dark'
  const poster = posterFacts[segment.id]
  const bigWalkCover = covers['Big Walk']
  const image = momentImages[segment.id]

  return (
    <section
      className={`slide moment-slide moment-${segment.variant} accent-${segment.accent}`}
      aria-labelledby={`${segment.id}-heading`}
    >
      <SlideChrome tone={tone} index={index} total={total} />

      <div className="slide-main moment-main">
        <div className="slide-title-row moment-title-row">
          <div>
            <p className="slide-kicker">
              {segment.kicker} {segment.order.replace('AN ', '')}
            </p>
            <h2 id={`${segment.id}-heading`} className="slide-heading moment-heading">
              {segment.title}
            </h2>
            {segment.subtitle ? (
              <p className="moment-subtitle">{segment.subtitle}</p>
            ) : null}
          </div>
          {poster ? (
            <p className="moment-title-note">
              {segment.variant === 'trailer' ? 'Fragman' : 'Duyuru'}
            </p>
          ) : null}
        </div>

        {isSpeech ? (
          <div className="speech-slide-grid">
            <div className="speech-quote-col">
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote className="speech-quote">
                {segment.quote?.text}
              </blockquote>
              <cite className="speech-cite">{segment.quote?.by}</cite>
              {bigWalkCover ? (
                <div className="speech-cover">
                  <img
                    src={bigWalkCover.src}
                    alt={bigWalkCover.alt}
                    style={{ objectPosition: bigWalkCover.position }}
                  />
                  <span>Big Walk · House House / Panic</span>
                </div>
              ) : null}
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
                <span className="moment-why-label">Neden önemli?</span>
                <p>{segment.why}</p>
              </div>

              <div className="speech-stat">
                <span>25</span>
                <small>saniye alkış</small>
              </div>
            </div>
          </div>
        ) : isSocial ? (
          <div className="social-slide-grid">
            <p className="moment-body social-slide-body">{segment.body}</p>
            {segment.camps ? (
              <div className="camps-grid">
                {segment.camps.map((camp, campIndex) => (
                  <div className={`camp camp-${campIndex + 1}`} key={camp.label}>
                    <div className="camp-head">
                      <span className="camp-no">0{campIndex + 1}</span>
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
              <span className="moment-why-label">Neden önemli?</span>
              <p>{segment.why}</p>
            </div>
          </div>
        ) : (
          <div className="moment-grid">
            <div className="moment-copy">
              {segment.contentNote ? (
                <p className="content-note">
                  <span aria-hidden="true">!</span>
                  {segment.contentNote}
                </p>
              ) : null}
              <p className="moment-body">{segment.body}</p>
              <div className="moment-why">
                <span className="moment-why-label">Neden önemli?</span>
                <p>{segment.why}</p>
              </div>
            </div>

            <aside className="moment-media">
              {image ? (
                <figure className="moment-image">
                  <img src={image.src} alt={image.alt} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ) : null}
              {poster ? (
                <div className="moment-poster" aria-label="Öne çıkan bilgi">
                  <span className="moment-poster-kicker">{segment.order}</span>
                  <span className="moment-poster-value">{poster.value}</span>
                  <span className="moment-poster-label">{poster.label}</span>
                  <p>{poster.note}</p>
                </div>
              ) : null}
            </aside>
          </div>
        )}
      </div>

      <SlideFoot index={index} total={total} tone={tone} label={segment.order} />
    </section>
  )
}
