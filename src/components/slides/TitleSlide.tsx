import { event } from '../../data/show'
import type { OpeningSegment } from '../../data/show'
import { SlideChrome, SlideFoot } from '../Chrome'
import { HeroShapes } from '../Shapes'

interface TitleSlideProps {
  segment: OpeningSegment
  index: number
  total: number
}

export function TitleSlide({ segment, index, total }: TitleSlideProps) {
  return (
    <section className="slide title-slide" aria-labelledby="title-slide-heading">
      <SlideChrome
        tone="light"
        no={segment.no}
        start={segment.start}
        duration={segment.duration}
      />

      <div className="title-slide-main">
        <div className="title-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            The Game Awards 2026 değerlendirmesi
          </p>

          <h1 id="title-slide-heading" className="title-heading">
            <span>Game</span>
            <span>Awards</span>
            <span className="title-year">2026</span>
          </h1>

          <p className="title-deck">
            Ödüller, duyurular ve geceyi konuştuğumuz <em>86 dakika.</em>
          </p>

          <p className="title-lede">
            IGG Türkiye’nin canlı yayınında 10 kategori, 6 önemli an ve geceye
            damga vuran duyurular. {event.people}, tek bir akış.
          </p>

          <div className="title-facts">
            <span>10 kategori</span>
            <span>6 önemli an</span>
            <span>86 dakika</span>
            <span>3–4 kişilik masa</span>
          </div>
        </div>

        <div className="title-stage">
          <div className="stage-caption">
            <span>Sahne 01</span>
            <span>IGG / TGA 2026</span>
          </div>
          <HeroShapes />
          <div className="stage-caption stage-caption-bottom">
            <span className="stage-live">Canlı</span>
            <span>YouTube · IGG Türkiye</span>
          </div>
        </div>
      </div>

      <SlideFoot index={index} total={total} tone="light" label="Açılış" />
    </section>
  )
}
