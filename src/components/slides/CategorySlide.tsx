import type { CategorySegment } from '../../data/show'
import { covers } from '../../data/covers'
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
      <SlideChrome
        tone="dark"
        no={segment.no}
        start={segment.start}
        duration={segment.duration}
      />

      <div className="slide-main category-main">
        <div className="slide-title-row category-title-row">
          <div>
            <p className="slide-kicker">
              Kategori {segment.order} / 10 <span aria-hidden="true">·</span>{' '}
              {segment.start}
            </p>
            <h2 id={`${segment.id}-heading`} className="slide-heading">
              {segment.title}
            </h2>
          </div>
          <p className="slide-description">{segment.description}</p>
        </div>

        <div className="category-body">
          <article className="winner-feature">
            <div className="winner-cover">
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
                return (
                  <li
                    className={`nominee-row ${isWinner ? 'is-winner' : ''}`}
                    key={`${nominee.title}-${nomineeIndex}`}
                  >
                    <span className="nominee-index">
                      {String(nomineeIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="nominee-copy">
                      <span className="nominee-title">{nominee.title}</span>
                      <span className="nominee-studio">{nominee.studio}</span>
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
