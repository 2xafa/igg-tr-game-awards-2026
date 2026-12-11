import type { Segment } from '../data/show'
import { event } from '../data/show'
import { formatTimer } from '../hooks/useShowState'
import { ArrowIcon, PlayIcon } from './Shapes'

interface ControlBarProps {
  current: Segment
  index: number
  total: number
  notesOpen: boolean
  canReveal: boolean
  elapsed: number
  running: boolean
  onPrev: () => void
  onNext: () => void
  onAgenda: () => void
  onNotes: () => void
  onReveal: () => void
  onToggleTimer: () => void
}

export function ControlBar({
  current,
  index,
  total,
  notesOpen,
  canReveal,
  elapsed,
  running,
  onPrev,
  onNext,
  onAgenda,
  onNotes,
  onReveal,
  onToggleTimer,
}: ControlBarProps) {
  const plannedMs = event.plannedMinutes * 60_000
  const progress = Math.min(100, (elapsed / plannedMs) * 100)
  const over = elapsed > plannedMs

  return (
    <div className="control-bar" role="region" aria-label="Yayın kontrolleri">
      <div className="control-progress" aria-hidden="true">
        <span style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>

      <div className="control-current">
        <span className="control-count">
          {String(index + 1).padStart(2, '0')} / {total}
        </span>
        <span className="control-kicker">{current.kicker}</span>
        <strong className="control-title">{current.title}</strong>
      </div>

      <div className="control-nav">
        <button type="button" onClick={onPrev} aria-label="Önceki bölüm" title="Önceki bölüm (←)">
          <ArrowIcon direction="left" />
        </button>
        <button type="button" onClick={onNext} aria-label="Sonraki bölüm" title="Sonraki bölüm (→)">
          <ArrowIcon />
        </button>
      </div>

      <div className={`control-timer ${over ? 'is-over' : ''}`}>
        <button
          type="button"
          onClick={onToggleTimer}
          aria-label={running ? 'Kronometreyi duraklat' : 'Kronometreyi başlat'}
          title="Kronometre (T)"
        >
          <PlayIcon paused={!running} />
        </button>
        <span className="timer-value">{formatTimer(elapsed)}</span>
        <span className="timer-target">/ {event.plannedMinutes}:00</span>
        <div className="timer-track" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="control-actions">
        {canReveal ? (
          <button type="button" className="control-reveal" onClick={onReveal} title="Kazananı göster (W)">
            <span>Kazanan</span>
            <kbd>W</kbd>
          </button>
        ) : null}
        <button
          type="button"
          className={`control-toggle ${notesOpen ? 'is-active' : ''}`}
          onClick={onNotes}
          aria-pressed={notesOpen}
          title="Sunucu notları (N)"
        >
          <span>Notlar</span>
          <kbd>N</kbd>
        </button>
        <button type="button" className="control-toggle" onClick={onAgenda} title="Yayın akışı (R)">
          <span>Akış</span>
          <kbd>R</kbd>
        </button>
      </div>
    </div>
  )
}
