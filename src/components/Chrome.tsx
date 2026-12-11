import { Logo } from './Shapes'

interface SlideChromeProps {
  tone: 'light' | 'dark'
  no: string
  start: string
  duration: number
}

export function SlideChrome({ tone, no, start, duration }: SlideChromeProps) {
  return (
    <header className={`slide-chrome tone-${tone}`}>
      <div className="chrome-brand">
        <Logo tone={tone} />
        <span className="chrome-rule" aria-hidden="true" />
        <span className="chrome-event">The Game Awards 2026 · Değerlendirme</span>
      </div>
      <div className="chrome-meta">
        <span className="chrome-live">
          <span className="chrome-live-dot" aria-hidden="true" />
          Canlı
        </span>
        <span className="chrome-index">{no} / 19</span>
        <span className="chrome-time">
          {start} · {duration} dk
        </span>
      </div>
    </header>
  )
}

interface SlideFootProps {
  index: number
  total: number
  tone: 'light' | 'dark'
  label: string
}

export function SlideFoot({ index, total, tone, label }: SlideFootProps) {
  return (
    <footer className={`slide-foot tone-${tone}`}>
      <span className="foot-label">Indie Games Group Türkiye</span>
      <div className="foot-progress" aria-hidden="true">
        <span style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>
      <span className="foot-label foot-right">{label}</span>
    </footer>
  )
}
