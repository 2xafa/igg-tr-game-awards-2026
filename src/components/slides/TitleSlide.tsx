import tgaBanner from '../../assets/tga-2026-banner.jpg'
import { event } from '../../data/show'
import { SlideChrome, SlideFoot } from '../Chrome'

interface TitleSlideProps {
  index: number
  total: number
}

export function TitleSlide({ index, total }: TitleSlideProps) {
  return (
    <section className="slide title-slide" aria-labelledby="title-slide-heading">
      <SlideChrome tone="light" index={index} total={total} />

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
            Ödüller, duyurular ve geceyi konuştuğumuz <em>bir yayın.</em>
          </p>

          <p className="title-lede">
            IGG Türkiye’nin canlı yayınında 10 kategori, 5 önemli an ve geceye
            damga vuran duyurular. {event.people}, tek bir akış.
          </p>

          <div className="title-facts">
            <span>10 kategori</span>
            <span>5 önemli an</span>
            <span>3–4 kişilik masa</span>
            <span>Canlı yayın</span>
          </div>
        </div>

        <figure className="title-banner">
          <img src={tgaBanner} alt="The Game Awards 2026 ana görseli" />
          <figcaption>
            <span>The Game Awards 2026</span>
            <span>10 Aralık 2026 · Los Angeles</span>
          </figcaption>
        </figure>
      </div>

      <SlideFoot index={index} total={total} tone="light" label="Açılış" />
    </section>
  )
}
