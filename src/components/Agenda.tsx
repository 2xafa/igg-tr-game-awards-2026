import { useEffect, useRef } from 'react'
import type { Segment } from '../data/show'
import { accentColor } from '../theme'
import { CloseIcon, PrintIcon, ResetIcon } from './Shapes'

interface AgendaProps {
  open: boolean
  segments: Segment[]
  activeId: string
  revealed: Set<string>
  onClose: () => void
  onJump: (id: string) => void
  onReset: () => void
  onResetTimer: () => void
}

const shortcuts = [
  ['← →', 'Bölüm değiştir'],
  ['R', 'Rundown'],
  ['N', 'Sunucu notları'],
  ['W', 'Kazananı aç'],
  ['T', 'Kronometre'],
  ['F', 'Tam ekran'],
]

export function Agenda({
  open,
  segments,
  activeId,
  revealed,
  onClose,
  onJump,
  onReset,
  onResetTimer,
}: AgendaProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    document.body.classList.add('agenda-open')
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
      document.body.classList.remove('agenda-open')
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
            <p className="agenda-kicker">Yayın akışı</p>
            <h2 id="agenda-title">Rundown</h2>
            <p className="agenda-sub">
              19 bölüm · 86 dakika · 10 kategori + 6 an
            </p>
          </div>
          <div className="agenda-head-actions">
            <button type="button" className="agenda-action" onClick={() => window.print()}>
              <PrintIcon />
              Yazdır
            </button>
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
              className="agenda-action agenda-reset"
              onClick={() => {
                if (window.confirm('Kazanan açıklamaları sıfırlansın mı?')) {
                  onReset()
                }
              }}
            >
              <ResetIcon />
              Kazananlar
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
          {segments.map((segment) => {
            const isCategory = segment.type === 'category'
            const isRevealed = isCategory && revealed.has(segment.id)
            return (
              <li key={segment.id}>
                <button
                  type="button"
                  className={`agenda-row ${activeId === segment.id ? 'is-active' : ''} ${isCategory ? 'is-category' : ''}`}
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
                  <span className="agenda-state">
                    {isCategory ? (
                      <span className={`state-dot ${isRevealed ? 'is-on' : ''}`}>
                        {isRevealed ? 'Kazanan açık' : 'Kazanan gizli'}
                      </span>
                    ) : (
                      <span>{segment.type === 'moment' ? segment.order : ''}</span>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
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
            Sunucu notları varsayılan olarak kapalı. Yayın sırasında <kbd>N</kbd> ile
            açın. Kazanan açıklamaları yayın boyunca ekranda kalır; buradan sıfırlanabilir.
          </p>
        </div>
      </div>
    </div>
  )
}
