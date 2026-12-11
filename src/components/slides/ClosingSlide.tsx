import { segments } from '../../data/show'
import type { CategorySegment, IndieSegment, MomentSegment, WallSegment } from '../../data/show'
import { getBanner } from '../../data/banners'
import { SlideChrome, SlideFoot } from '../Chrome'

interface ClosingSlideProps {
  index: number
  total: number
}

export function ClosingSlide({ index, total }: ClosingSlideProps) {
  const categories = segments.filter(
    (segment): segment is CategorySegment => segment.type === 'category',
  )
  const moments = segments.filter(
    (segment): segment is MomentSegment | WallSegment | IndieSegment =>
      segment.type === 'moment' || segment.type === 'wall' || segment.type === 'indie',
  )

  return (
    <section className="slide closing-slide" aria-labelledby="closing-heading">
      <SlideChrome tone="light" index={index} total={total} />

      <div className="slide-main summary-main">
        <div className="slide-title-row">
          <div>
            <p className="slide-kicker">Kapanış</p>
            <h2 id="closing-heading" className="slide-heading">
              Program özeti
            </h2>
          </div>
          <p className="slide-description">
            10 kategori, 5 an ve geceyi taşıyan oyunlar. Yayının tek bakışta
            haritası.
          </p>
        </div>

        <div className="summary-board">
          <section className="summary-column" aria-label="Kategoriler ve kazananlar">
            <h3>
              <span className="summary-count">10</span>
              Kategori
            </h3>
            <div className="summary-list summary-categories">
              {categories.map((category) => {
                const banner = getBanner(category.winner.title)
                return (
                  <article className="summary-category" key={category.id}>
                    <span className="summary-index">{category.order}</span>
                    <span className="summary-thumb-wrap">
                      {banner ? (
                        <img className="summary-thumb" src={banner} alt="" />
                      ) : (
                        <span className="summary-thumb summary-thumb-fallback" aria-hidden="true" />
                      )}
                    </span>
                    <span className="summary-copy">
                      <span className="summary-label">{category.title}</span>
                      <strong>{category.winner.title}</strong>
                    </span>
                  </article>
                )
              })}
            </div>
          </section>

          <section className="summary-column" aria-label="Önemli anlar">
            <h3>
              <span className="summary-count">05</span>
              An
            </h3>
            <div className="summary-list summary-moments">
              {moments.map((moment) => (
                <article className="summary-moment" key={moment.id}>
                  <span className="summary-index">{moment.order}</span>
                  <span className="summary-copy">
                    <span className="summary-label">
                      {moment.type === 'wall' ? 'Duyurular' : 'Önemli an'}
                    </span>
                    <strong>{moment.title}</strong>
                  </span>
                </article>
              ))}
            </div>
            <p className="summary-note">
              IGG Türkiye’nin bağımsız değerlendirmesi. The Game Awards ile
              resmi bir bağlantısı yoktur.
            </p>
          </section>
        </div>
      </div>

      <SlideFoot index={index} total={total} tone="light" label="Kapanış" />
    </section>
  )
}
