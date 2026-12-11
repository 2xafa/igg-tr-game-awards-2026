import type { Segment } from '../data/show'
import { ArrowIcon, CloseIcon, NotesIcon } from './Shapes'

interface HostBarProps {
  open: boolean
  current: Segment
  index: number
  total: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  onAgenda: () => void
  onNotes: () => void
  onFullscreen: () => void
}

export function HostBar({
  open,
  current,
  index,
  total,
  onClose,
  onPrev,
  onNext,
  onAgenda,
  onNotes,
  onFullscreen,
}: HostBarProps) {
  if (!open) return null

  return (
    <div className="host-bar" role="region" aria-label="Sunum kontrolleri">
      <div className="host-current">
        <span className="host-label">Sunum kontrolü</span>
        <strong>
          {String(index + 1).padStart(2, '0')} / {total} · {current.title}
        </strong>
      </div>

      <div className="host-nav">
        <button type="button" onClick={onPrev} aria-label="Önceki slayt">
          <ArrowIcon direction="left" />
        </button>
        <button type="button" onClick={onNext} aria-label="Sonraki slayt">
          <ArrowIcon />
        </button>
      </div>

      <div className="host-actions">
        <button type="button" onClick={onAgenda}>
          Akış <kbd>R</kbd>
        </button>
        <button type="button" onClick={onNotes}>
          <NotesIcon />
          Notlar <kbd>N</kbd>
        </button>
        <button type="button" onClick={onFullscreen}>
          Tam ekran <kbd>F</kbd>
        </button>
        <button type="button" className="host-close" onClick={onClose} aria-label="Kontrolleri kapat">
          <CloseIcon />
        </button>
      </div>
    </div>
  )
}
