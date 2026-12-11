import { useEffect, useRef } from 'react'
import type { Segment } from '../data/show'
import { openingNotes, openingTransition } from '../data/show'
import { CloseIcon } from './Shapes'

interface NotesDrawerProps {
  open: boolean
  segment: Segment
  onClose: () => void
}

export function NotesDrawer({ open, segment, onClose }: NotesDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  if (!open) return null

  const notes =
    segment.type === 'opening'
      ? openingNotes
      : segment.type === 'recap'
        ? [segment.summary, ...segment.bullets]
        : segment.type === 'category' || segment.type === 'moment' || segment.type === 'wall'
          ? segment.notes
          : ['Kapanış: sohbetten gelen soruları toplayın; bir sonraki yayın için duyuru bırakın.']

  const prompts =
    segment.type === 'category' || segment.type === 'moment' || segment.type === 'wall'
      ? segment.prompts
      : []

  const transition =
    segment.type === 'opening'
      ? openingTransition
      : segment.type === 'category' || segment.type === 'moment'
        ? segment.transition
        : undefined

  return (
    <div className="notes-overlay" role="dialog" aria-modal="true" aria-labelledby="notes-title">
      <button
        type="button"
        className="notes-scrim"
        aria-label="Sunucu panelini kapat"
        onClick={onClose}
      />
      <aside className="notes-panel">
        <header className="notes-head">
          <div>
            <span className="notes-kicker">Sunucu paneli</span>
            <h2 id="notes-title">{segment.title}</h2>
            <p>
              {segment.no} / 19 · {segment.start} · {segment.duration} dk
            </p>
          </div>
          <button type="button" className="notes-close" onClick={onClose} aria-label="Kapat" ref={closeRef}>
            <CloseIcon />
          </button>
        </header>

        <div className="notes-body">
          <section>
            <h3>Notlar</h3>
            <ul>
              {notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          {segment.type === 'wall' ? (
            <section>
              <h3>Sızıntı notu</h3>
              <p>{segment.note}</p>
            </section>
          ) : null}

          {prompts.length > 0 ? (
            <section>
              <h3>Masa soruları</h3>
              <ol>
                {prompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ol>
            </section>
          ) : null}

          {transition ? (
            <section className="notes-transition">
              <h3>Geçiş cümlesi</h3>
              <p>{transition}</p>
            </section>
          ) : null}
        </div>
      </aside>
    </div>
  )
}
