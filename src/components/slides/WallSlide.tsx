import type { WallSegment } from '../../data/show'
import { getBanner } from '../../data/banners'
import { SlideChrome, SlideFoot } from '../Chrome'

interface WallSlideProps {
  segment: WallSegment
  index: number
  total: number
}

export function WallSlide({ segment, index, total }: WallSlideProps) {
  return (
    <section className="slide wall-slide" aria-labelledby="wall-heading">
      <SlideChrome tone="light" index={index} total={total} />

      <div className="slide-main wall-main">
        <div className="slide-title-row">
          <div>
            <p className="slide-kicker">{segment.order}</p>
            <h2 id="wall-heading" className="slide-heading">
              {segment.title}
            </h2>
          </div>
          <p className="slide-description">{segment.intro}</p>
        </div>

        <div className="wall-grid">
          {segment.items.map((item, itemIndex) => {
            const banner = getBanner(item.title)
            return (
              <article className={`wall-card accent-${item.accent}`} key={item.title}>
                <div className="wall-card-top">
                  <span className="wall-kind">{item.kind}</span>
                  <span className="wall-index">
                    {String(itemIndex + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="wall-card-body">
                  <span className="wall-thumb-wrap">
                    {banner ? (
                      <img className="wall-thumb" src={banner} alt="" />
                    ) : (
                      <span className="wall-thumb wall-thumb-fallback" aria-hidden="true" />
                    )}
                    <span className="wall-play" aria-hidden="true" />
                  </span>
                  <h3 className="wall-title">{item.title}</h3>
                </div>
                <p className="wall-detail">{item.detail}</p>
                <span className="wall-meta">{item.meta}</span>
              </article>
            )
          })}
        </div>
      </div>

      <SlideFoot index={index} total={total} tone="light" label="Duyurular" />
    </section>
  )
}
