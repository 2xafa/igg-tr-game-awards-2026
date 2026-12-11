import { event, openingNotes, openingTransition, segments } from '../data/show'
import { HostNotes } from './HostNotes'
import { ArrowIcon, HeroShapes } from './Shapes'

interface HeroProps {
  onAgenda: () => void
  onStart: () => void
  onJump: (id: string) => void
}

export function Hero({ onAgenda, onStart, onJump }: HeroProps) {
  const first = segments[0]
  const second = segments[1]
  const third = segments[2]

  return (
    <section className="hero" id="acilis" aria-labelledby="hero-title">
      <div className="hero-topline">
        <span>IGG Türkiye · Canlı yayın</span>
        <span>
          {event.date} · {event.city}
        </span>
        <span>86 dakika · 19 bölüm</span>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            The Game Awards 2026 değerlendirmesi
          </p>

          <h1 id="hero-title" className="hero-title" lang="en">
            <span>Game</span>
            <span>Awards</span>
            <span className="hero-year">2026</span>
          </h1>

          <p className="hero-deck">
            Ödüller, duyurular ve geceyi konuştuğumuz <em>86 dakika.</em>
          </p>

          <p className="hero-lede">
            IGG Türkiye’nin canlı yayınında 10 kategori, 6 önemli an ve geceye
            damga vuran duyurular. {event.people}, tek bir akış; indie ortamından
            kopmadan.
          </p>

          <div className="hero-actions">
            <button type="button" className="button button-primary" onClick={onAgenda}>
              Rundown’ı aç
              <kbd>R</kbd>
            </button>
            <button type="button" className="button button-ghost" onClick={onStart}>
              İlk bölüme geç
              <ArrowIcon />
            </button>
          </div>

          <dl className="hero-facts">
            <div>
              <dt>Kategori</dt>
              <dd>10</dd>
            </div>
            <div>
              <dt>Önemli an</dt>
              <dd>06</dd>
            </div>
            <div>
              <dt>Plan</dt>
              <dd>86 dk</dd>
            </div>
            <div>
              <dt>Masa</dt>
              <dd>3–4</dd>
            </div>
          </dl>
        </div>

        <div className="hero-stage">
          <div className="stage-label stage-label-top">
            <span>SAHNE 01</span>
            <span>IGG / TGA 2026</span>
          </div>
          <HeroShapes />
          <div className="stage-label stage-label-bottom">
            <span className="stage-pill">CANLI</span>
            <span>YOUTUBE · IGG TÜRKİYE</span>
          </div>
        </div>
      </div>

      <div className="hero-runway" aria-label="Yayın akışından ilk bölümler">
        <button type="button" className="runway-item" onClick={() => onJump(first.id)}>
          <span className="runway-no">{first.no}</span>
          <span className="runway-title">{first.title}</span>
          <span className="runway-time">{first.start}</span>
        </button>
        <button type="button" className="runway-item" onClick={() => onJump(second.id)}>
          <span className="runway-no">{second.no}</span>
          <span className="runway-title">{second.title}</span>
          <span className="runway-time">{second.start}</span>
        </button>
        <button type="button" className="runway-item" onClick={() => onJump(third.id)}>
          <span className="runway-no">{third.no}</span>
          <span className="runway-title">{third.kicker} · {third.title}</span>
          <span className="runway-time">{third.start}</span>
        </button>
        <button type="button" className="runway-more" onClick={onAgenda}>
          Tüm akış
          <ArrowIcon />
        </button>
      </div>

      <HostNotes items={openingNotes} transition={openingTransition} />
    </section>
  )
}
