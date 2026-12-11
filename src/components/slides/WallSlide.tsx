import type { WallSegment } from '../../data/show'
import { SlideChrome, SlideFoot } from '../Chrome'

interface WallSlideProps {
  segment: WallSegment
  index: number
  total: number
}

export function WallSlide({ segment, index, total }: WallSlideProps) {
  return (
    <section className="slide wall-slide" aria-labelledby="wall-heading">
      <SlideChrome
        tone="light"
        no={segment.no}
        start={segment.start}
        duration={segment.duration}
      />

      <div className="slide-main wall-main">
        <div className="slide-title-row">
          <div>
            <p className="slide-kicker">
              {segment.order} · {segment.start}
            </p>
            <h2 id="wall-heading" className="slide-heading">
              {segment.title}
            </h2>
          </div>
          <p className="slide-description">{segment.intro}</p>
        </div>

        <div className="wall-grid">
          {segment.items.map((item, itemIndex) => (
            <article className={`wall-card accent-${item.accent}`} key={item.title}>
              <div className="wall-card-top">
                <span className="wall-kind">{item.kind}</span>
                <span className="wall-index">
                  {String(itemIndex + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="wall-title">{item.title}</h3>
              <p className="wall-detail">{item.detail}</p>
              <span className="wall-meta">{item.meta}</span>
            </article>
          ))}
        </div>
      </div>

      <SlideFoot index={index} total={total} tone="light" label="Duyurular" />
    </section>
  )
}
