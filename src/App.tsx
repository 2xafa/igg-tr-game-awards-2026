import { useCallback, useEffect, useRef, useState } from 'react'
import { Agenda } from './components/Agenda'
import { HostBar } from './components/HostBar'
import { NotesDrawer } from './components/NotesDrawer'
import { CategorySlide } from './components/slides/CategorySlide'
import { ClosingSlide } from './components/slides/ClosingSlide'
import { MomentSlide } from './components/slides/MomentSlide'
import { RecapSlide } from './components/slides/RecapSlide'
import { TitleSlide } from './components/slides/TitleSlide'
import { WallSlide } from './components/slides/WallSlide'
import { segments } from './data/show'
import { useShowTimer } from './hooks/useShowState'

const segmentIds = segments.map((segment) => segment.id)

export default function App() {
  const [index, setIndex] = useState(() => {
    const hash = window.location.hash.replace('#', '')
    const hashIndex = segmentIds.indexOf(hash)
    return hashIndex >= 0 ? hashIndex : 0
  })
  const [agendaOpen, setAgendaOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [hostOpen, setHostOpen] = useState(false)

  const { elapsed, running, toggle: toggleTimer, reset: resetTimer } =
    useShowTimer()

  const current = segments[index] ?? segments[0]
  const total = segments.length

  const goTo = useCallback((id: string) => {
    const nextIndex = segmentIds.indexOf(id)
    if (nextIndex < 0) return
    setIndex(nextIndex)
    setAgendaOpen(false)
    history.replaceState(null, '', `#${id}`)
  }, [])

  const next = useCallback(() => {
    setIndex((value) => Math.min(segments.length - 1, value + 1))
  }, [])

  const prev = useCallback(() => {
    setIndex((value) => Math.max(0, value - 1))
  }, [])

  const toggleAgenda = useCallback(() => {
    setNotesOpen(false)
    setHostOpen(false)
    setAgendaOpen((value) => !value)
  }, [])

  const toggleNotes = useCallback(() => {
    setAgendaOpen(false)
    setHostOpen(false)
    setNotesOpen((value) => !value)
  }, [])

  const toggleHost = useCallback(() => {
    setAgendaOpen(false)
    setNotesOpen(false)
    setHostOpen((value) => !value)
  }, [])

  const closeOverlays = useCallback(() => {
    setAgendaOpen(false)
    setNotesOpen(false)
    setHostOpen(false)
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => undefined)
    } else {
      document.exitFullscreen?.().catch(() => undefined)
    }
  }, [])

  const handlers = useRef({
    agendaOpen,
    notesOpen,
    hostOpen,
    next,
    prev,
    toggleAgenda,
    toggleNotes,
    toggleHost,
    toggleTimer,
    toggleFullscreen,
    closeOverlays,
  })

  useEffect(() => {
    handlers.current = {
      agendaOpen,
      notesOpen,
      hostOpen,
      next,
      prev,
      toggleAgenda,
      toggleNotes,
      toggleHost,
      toggleTimer,
      toggleFullscreen,
      closeOverlays,
    }
  })

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable
      ) {
        return
      }

      const h = handlers.current
      if (event.key === 'Escape') {
        h.closeOverlays()
        return
      }
      if (h.agendaOpen || h.notesOpen) return

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
          event.preventDefault()
          h.next()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          event.preventDefault()
          h.prev()
          break
        case 'Home':
          event.preventDefault()
          setIndex(0)
          break
        case 'End':
          event.preventDefault()
          setIndex(segments.length - 1)
          break
        case 'r':
        case 'R':
          h.toggleAgenda()
          break
        case 'n':
        case 'N':
          h.toggleNotes()
          break
        case 'h':
        case 'H':
          h.toggleHost()
          break
        case 't':
        case 'T':
          setHostOpen(true)
          h.toggleTimer()
          break
        case 'f':
        case 'F':
          h.toggleFullscreen()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    history.replaceState(null, '', `#${current.id}`)
  }, [current.id])

  useEffect(() => {
    const onHash = () => {
      const hashIndex = segmentIds.indexOf(window.location.hash.replace('#', ''))
      if (hashIndex >= 0) setIndex(hashIndex)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const renderSlide = () => {
    switch (current.type) {
      case 'opening':
        return <TitleSlide segment={current} index={index} total={total} />
      case 'recap':
        return <RecapSlide segment={current} index={index} total={total} />
      case 'category':
        return <CategorySlide segment={current} index={index} total={total} />
      case 'moment':
        return <MomentSlide segment={current} index={index} total={total} />
      case 'wall':
        return <WallSlide segment={current} index={index} total={total} />
      case 'closing':
        return <ClosingSlide segment={current} index={index} total={total} />
    }
  }

  return (
    <>
      <a className="skip-link" href="#deck">
        Sunuma geç
      </a>
      <main className="deck" id="deck">
        <div className="deck-stage" key={current.id}>
          {renderSlide()}
        </div>
      </main>

      <HostBar
        open={hostOpen}
        current={current}
        index={index}
        total={total}
        elapsed={elapsed}
        running={running}
        onClose={() => setHostOpen(false)}
        onPrev={prev}
        onNext={next}
        onAgenda={toggleAgenda}
        onNotes={toggleNotes}
        onToggleTimer={toggleTimer}
        onFullscreen={toggleFullscreen}
      />

      <Agenda
        open={agendaOpen}
        segments={segments}
        activeId={current.id}
        onClose={() => setAgendaOpen(false)}
        onJump={goTo}
        onResetTimer={resetTimer}
      />

      <NotesDrawer
        open={notesOpen}
        segment={current}
        onClose={() => setNotesOpen(false)}
      />

      <div className="sr-only" aria-live="polite">
        {index + 1} / {total} · {current.title}
      </div>
    </>
  )
}
