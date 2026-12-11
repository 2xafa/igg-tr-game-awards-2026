import type { CategorySegment } from '../../data/show'
import { covers } from '../../data/covers'
import { getBanner } from '../../data/banners'
import { SlideChrome, SlideFoot } from '../Chrome'

interface CategorySlideProps {
  segment: CategorySegment
  index: number
  total: number
}

export function CategorySlide({ segment, index, total }: CategorySlideProps) {
  const cover = covers[segment.winner.title]

  return (
    <section
      className={`slide category-slide accent-${segment.accent}`}
      aria-labelledby={`${segment.id}-heading`}
    >
      <SlideChrome tone="dark" index={index} total={total} />

      <div className="slide-main category-main">
        <div className="slide-title-row category-title-row">
          <div>
            <p className="slide-kicker">Kategori {segment.order} / 10</p>
            <h2 id={`${segment.id}-heading`} className="slide-heading">
              {segment.title}
            </h2>
          </div>
          <p className="slide-description">{segment.description}</p>
        </div>

        <div className="category-body">
          <article className="winner-feature">
            <div
              className="winner-cover"
              style={cover?.aspect ? { aspectRatio: cover.aspect } : undefined}
            >
              {cover ? (
                <img
                  src={cover.src}
                  alt={cover.alt}
                  style={{ objectPosition: cover.position }}
                />
              ) : (
                <div className="winner-cover-fallback" aria-hidden="true" />
              )}
              <span className="winner-tag">Kazanan</span>
            </div>

            <div className="winner-copy">
              <span className="winner-overline">Kazanan</span>
              <h3 className="winner-title">{segment.winner.title}</h3>
              <p className="winner-studio">{segment.winner.studio}</p>
              {segment.winner.credit ? (
                <p className="winner-credit">{segment.winner.credit}</p>
              ) : null}
              <p className="winner-why">{segment.why}</p>
            </div>
          </article>

          <aside className="nominees-panel" aria-label="Adaylar">
            <div className="nominees-head">
              <span>Adaylar</span>
              <span className="nominees-count">
                {String(segment.nominees.length).padStart(2, '0')}
              </span>
            </div>
            <ol className="nominees-list">
              {segment.nominees.map((nominee, nomineeIndex) => {
                const isWinner = nominee.title === segment.winner.title
                const banner = getBanner(nominee.title)
                return (
                  <li
                    className={`nominee-row ${isWinner ? 'is-winner' : ''}`}
                    key={`${nominee.title}-${nomineeIndex}`}
                  >
                    {banner ? (
                      <img className="nominee-banner" src={banner} alt="" />
                    ) : (
                      <span className="nominee-banner nominee-banner-fallback" aria-hidden="true" />
                    )}
                    <span className="nominee-index">
                      {String(nomineeIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="nominee-copy">
                      <span className="nominee-title">{nominee.title}</span>
                      <span className="nominee-studio">{nominee.studio}</span>
                      {nominee.credit ? (
                        <span className="nominee-credit">{nominee.credit}</span>
                      ) : null}
                    </span>
                    <span className="nominee-mark" aria-hidden="true" />
                    {isWinner ? <span className="nominee-win">Kazanan</span> : null}
                  </li>
                )
              })}
            </ol>
          </aside>
        </div>
      </div>

      <SlideFoot index={index} total={total} tone="dark" label={segment.title} />
    </section>
  )
}
