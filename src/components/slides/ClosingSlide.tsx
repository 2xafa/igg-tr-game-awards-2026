import type { ClosingSegment } from '../../data/show'
import { event } from '../../data/show'
import { SlideChrome, SlideFoot } from '../Chrome'
import { ClosingShapes, ExternalIcon } from '../Shapes'

interface ClosingSlideProps {
  segment: ClosingSegment
  index: number
  total: number
}

export function ClosingSlide({ segment, index, total }: ClosingSlideProps) {
  return (
    <section className="slide closing-slide" aria-labelledby="closing-heading">
      <SlideChrome
        tone="light"
        no={segment.no}
        start={segment.start}
        duration={segment.duration}
      />

      <div className="slide-main closing-main">
        <div className="closing-copy">
          <p className="slide-kicker">Kapanış · {segment.start}</p>
          <h2 id="closing-heading" className="closing-heading">
            İyi yayınlar<span>.</span>
          </h2>
          <p className="closing-deck">
            Geceyi 86 dakikada konuştuk. Sorularınızı sohbete bırakın; bir
            sonraki yayında görüşürüz.
          </p>
          <div className="closing-links">
            <a href={event.youtube} target="_blank" rel="noreferrer">
              YouTube
              <ExternalIcon />
            </a>
            <a href={event.x} target="_blank" rel="noreferrer">
              X / Twitter
              <ExternalIcon />
            </a>
            <a href={event.instagram} target="_blank" rel="noreferrer">
              Instagram
              <ExternalIcon />
            </a>
          </div>
          <p className="closing-disclaimer">
            IGG Türkiye’nin bağımsız değerlendirmesi. The Game Awards ile resmi
            bir bağlantısı yoktur.
          </p>
        </div>

        <div className="closing-side">
          <ClosingShapes />
          <div className="closing-takeaways">
            <div>
              <span>01</span>
              <p>GTA VI, 9 adaylıkta 8 ödülle Rockstar’ın ilk GOTY’sini aldı.</p>
            </div>
            <div>
              <span>02</span>
              <p>Big Walk iki ödül kazandı; konuşması geceyi ikiye böldü.</p>
            </div>
            <div>
              <span>03</span>
              <p>Zelda: Ocarina of Time, Best Art Direction ile tek sürprizi yaptı.</p>
            </div>
          </div>
        </div>
      </div>

      <SlideFoot index={index} total={total} tone="light" label="Kapanış" />
    </section>
  )
}
