import { useEffect, useRef } from 'react'
import type { Segment } from '../data/show'
import { accentColor } from '../theme'
import { CloseIcon, ResetIcon } from './Shapes'

interface AgendaProps {
  open: boolean
  segments: Segment[]
  activeId: string
  onClose: () => void
  onJump: (id: string) => void
  onResetTimer: () => void
}

const shortcuts = [
  ['← →', 'Slayt değiştir'],
  ['R', 'Akış'],
  ['N', 'Sunucu paneli'],
  ['H', 'Kontroller'],
  ['T', 'Kronometre'],
  ['F', 'Tam ekran'],
]

export function Agenda({
  open,
  segments,
  activeId,
  onClose,
  onJump,
  onResetTimer,
}: AgendaProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    document.body.classList.add('overlay-open')
    closeRef.current?.focus()

    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], summary, input, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.classList.remove('overlay-open')
      document.removeEventListener('keydown', handleKey)
      previous?.focus()
    }
  }, [open])

  if (!open) return null

  return (
    <div className="agenda" role="dialog" aria-modal="true" aria-labelledby="agenda-title">
      <div className="agenda-panel" ref={panelRef}>
        <div className="agenda-head">
          <div>
            <p className="agenda-kicker">Sunum akışı</p>
            <h2 id="agenda-title">Rundown</h2>
            <p className="agenda-sub">
              19 slayt · 86 dakika · 10 kategori + 6 an
            </p>
          </div>
          <div className="agenda-head-actions">
            <button
              type="button"
              className="agenda-action"
              onClick={onResetTimer}
              title="Kronometreyi sıfırla"
            >
              <ResetIcon />
              Süre
            </button>
            <button
              type="button"
              className="agenda-close"
              onClick={onClose}
              ref={closeRef}
              aria-label="Rundown’ı kapat"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <ol className="agenda-list">
          {segments.map((segment) => (
            <li key={segment.id}>
              <button
                type="button"
                className={`agenda-row ${activeId === segment.id ? 'is-active' : ''}`}
                onClick={() => onJump(segment.id)}
              >
                <span
                  className="agenda-accent"
                  style={{ background: accentColor[segment.accent] }}
                  aria-hidden="true"
                />
                <span className="agenda-no">{segment.no}</span>
                <span className="agenda-time">{segment.start}</span>
                <span className="agenda-type">{segment.kicker}</span>
                <span className="agenda-title">{segment.title}</span>
                <span className="agenda-duration">{segment.duration} dk</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="agenda-foot">
          <div className="agenda-shortcuts">
            {shortcuts.map(([key, label]) => (
              <span key={key}>
                <kbd>{key}</kbd>
                {label}
              </span>
            ))}
          </div>
          <p className="agenda-note">
            Slaytlar arasında geçmek için satıra tıkla. Sunucu paneli ve
            kontroller varsayılan olarak kapalı.
          </p>
        </div>
      </div>
    </div>
  )
}
