import { event, sources } from '../data/show'
import {
  ArrowIcon,
  ClosingShapes,
  ExternalIcon,
  Logo,
  PrintIcon,
} from './Shapes'

interface ClosingProps {
  onTop: () => void
}

export function Closing({ onTop }: ClosingProps) {
  return (
    <section className="closing-section" id="kapanis" aria-labelledby="kapanis-title">
      <div className="closing-top">
        <div className="closing-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            19 / 19 · Kapanış
          </p>
          <h2 id="kapanis-title" className="closing-title">
            İyi yayınlar<span className="closing-dot">.</span>
          </h2>
          <p className="closing-deck">
            Geceyi 86 dakikada konuştuk. Sorularınızı sohbete bırakın; bir
            sonraki yayında görüşürüz.
          </p>
          <div className="closing-actions">
            <a className="button button-primary" href={event.youtube} target="_blank" rel="noreferrer">
              YouTube’da IGG Türkiye
              <ExternalIcon />
            </a>
            <button type="button" className="button button-ghost" onClick={() => window.print()}>
              Rundown’ı yazdır
              <PrintIcon />
            </button>
          </div>
        </div>
        <ClosingShapes />
      </div>

      <div className="closing-takeaways">
        <div className="takeaway">
          <span className="takeaway-no">01</span>
          <p>GTA VI, 9 adaylıkta 8 ödülle Rockstar’ın ilk GOTY’sini aldı.</p>
        </div>
        <div className="takeaway">
          <span className="takeaway-no">02</span>
          <p>Big Walk iki ödül kazandı; konuşması geceyi ikiye böldü.</p>
        </div>
        <div className="takeaway">
          <span className="takeaway-no">03</span>
          <p>Zelda: Ocarina of Time, Best Art Direction ile tek sürprizi yaptı.</p>
        </div>
      </div>

      <div className="closing-footer-grid">
        <div className="closing-brand">
          <Logo />
          <p>Indie Games Group Türkiye</p>
          <p className="closing-mini">
            Bağımsız oyun geliştiricileri ve oyun kültürü için topluluk.
          </p>
        </div>

        <div className="closing-links">
          <span className="closing-label">Bağlantılar</span>
          <a href={event.youtube} target="_blank" rel="noreferrer">
            YouTube <ExternalIcon />
          </a>
          <a href={event.x} target="_blank" rel="noreferrer">
            X / Twitter <ExternalIcon />
          </a>
          <a href={event.instagram} target="_blank" rel="noreferrer">
            Instagram <ExternalIcon />
          </a>
          <a href={event.community} target="_blank" rel="noreferrer">
            Kommunity <ExternalIcon />
          </a>
        </div>

        <div className="closing-meta">
          <span className="closing-label">Künye</span>
          <p>{event.localName}</p>
          <p>{event.date} · {event.city}</p>
          <p>{event.people} · {event.plannedMinutes} dk plan</p>
          <p>Tören: {event.ceremonyDate} · {event.ceremonyPlace}</p>
        </div>
      </div>

      <details className="sources">
        <summary>Kaynaklar ve basın notları</summary>
        <div className="sources-grid">
          {sources.map((source) => (
            <a key={source.href} href={source.href} target="_blank" rel="noreferrer">
              {source.label}
              <ExternalIcon />
            </a>
          ))}
        </div>
      </details>

      <div className="closing-legal">
        <p>
          Bu site IGG Türkiye’nin bağımsız yayın değerlendirmesidir. The Game
          Awards ile resmi bir bağlantısı yoktur. Oyun adları ve markalar ilgili
          sahiplerine aittir.
        </p>
        <div className="closing-legal-links">
          <a href={event.repo} target="_blank" rel="noreferrer">
            Kaynak kodu
          </a>
          <button type="button" onClick={onTop}>
            Başa dön
            <ArrowIcon direction="left" />
          </button>
        </div>
      </div>
    </section>
  )
}
