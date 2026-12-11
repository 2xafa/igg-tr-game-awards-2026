import { indieGames } from '../../data/indie'
import type { IndieSegment } from '../../data/show'
import { SlideChrome, SlideFoot } from '../Chrome'

interface IndieSlideProps {
  segment: IndieSegment
  index: number
  total: number
}

export function IndieSlide({ segment, index, total }: IndieSlideProps) {
  return (
    <section className="slide indie-slide" aria-labelledby="indie-heading">
      <SlideChrome tone="dark" index={index} total={total} />

      <div className="slide-main indie-main">
        <div className="slide-title-row">
          <div>
            <p className="slide-kicker">{segment.order}</p>
            <h2 id="indie-heading" className="slide-heading">
              {segment.title}
            </h2>
          </div>
          <p className="slide-description">{segment.intro}</p>
        </div>

        <div className="indie-grid">
          {indieGames.map((game) => (
            <article className={`indie-card accent-${game.accent}`} key={game.title}>
              <div className="indie-image">
                <img src={game.image} alt={`${game.title} ana görseli`} />
              </div>
              <div className="indie-copy">
                <h3>{game.title}</h3>
                <p className="indie-team">
                  {game.studio} · {game.country}
                </p>
                <p className="indie-publisher">Yayıncı: {game.publisher}</p>
                <p className="indie-story">{game.story}</p>
                <div className="indie-footer">
                  <span className="indie-platforms">
                    Platformlar: {game.platforms}
                  </span>
                  <span className="indie-release">Çıkış: {game.release}</span>
                </div>
              </div>
            </article>
          ))}

          <aside className="indie-count" aria-label="Indie sahnesi özeti">
            <span className="indie-count-number">07</span>
            <span className="indie-count-label">indie duyuru</span>
            <p>
              Geceden seçtiğimiz yedi bağımsız oyun; ekipleri, yayıncıları ve
              hikâyeleriyle.
            </p>
          </aside>
        </div>
      </div>

      <SlideFoot index={index} total={total} tone="dark" label="Indie sahnesi" />
    </section>
  )
}
