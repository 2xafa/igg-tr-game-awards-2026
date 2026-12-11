import { useCallback, useEffect, useRef, useState } from 'react'
import { Agenda } from './components/Agenda'
import { CategorySection } from './components/CategorySection'
import { Closing } from './components/Closing'
import { ControlBar } from './components/ControlBar'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MomentSection } from './components/MomentSection'
import { RecapSection } from './components/RecapSection'
import { WallSection } from './components/WallSection'
import { segments } from './data/show'
import {
  useActiveSegment,
  useIstanbulClock,
  useRevealedWinners,
  useShowTimer,
} from './hooks/useShowState'

const segmentIds = segments.map((segment) => segment.id)

export default function App() {
  const clock = useIstanbulClock()
  const activeId = useActiveSegment(segmentIds)
  const {
    elapsed,
    running,
    toggle: toggleTimer,
    reset: resetTimer,
  } = useShowTimer()
  const { revealed, reveal, resetAll } = useRevealedWinners()

  const [agendaOpen, setAgendaOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)

  const currentIndex = Math.max(
    0,
    segments.findIndex((segment) => segment.id === activeId),
  )
  const current = segments[currentIndex] ?? segments[0]
  const canReveal =
    current.type === 'category' && !revealed.has(current.id)

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current)
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 2400)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current)
      }
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('notes-open', notesOpen)
    return () => document.body.classList.remove('notes-open')
  }, [notesOpen])

  const goTo = useCallback(
    (id: string) => {
      setAgendaOpen(false)
      const node = document.getElementById(id)
      if (!node) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      history.replaceState(null, '', `#${id}`)
    },
    [],
  )

  const next = useCallback(() => {
    const target = segments[Math.min(segments.length - 1, currentIndex + 1)]
    if (target) goTo(target.id)
  }, [currentIndex, goTo])

  const prev = useCallback(() => {
    const target = segments[Math.max(0, currentIndex - 1)]
    if (target) goTo(target.id)
  }, [currentIndex, goTo])

  const revealCurrent = useCallback(() => {
    if (current.type === 'category') {
      if (revealed.has(current.id)) {
        showToast('Bu kategorinin kazananı zaten açık.')
        return
      }
      reveal(current.id)
      showToast(`Kazanan açıldı: ${current.winner.title}`)
      return
    }
    showToast('Bu bölümde kazanan yok.')
  }, [current, revealed, reveal, showToast])

  const toggleNotes = useCallback(() => {
    setNotesOpen((value) => {
      showToast(value ? 'Sunucu notları kapatıldı.' : 'Sunucu notları açıldı.')
      return !value
    })
  }, [showToast])

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        showToast('Tam ekran bu tarayıcıda açılamadı.')
      })
    } else {
      document.exitFullscreen?.().catch(() => undefined)
    }
  }, [showToast])

  const handlers = useRef({
    agendaOpen,
    goTo,
    next,
    prev,
    toggleTimer,
    toggleNotes,
    revealCurrent,
    toggleFullscreen,
  })

  useEffect(() => {
    handlers.current = {
      agendaOpen,
      goTo,
      next,
      prev,
      toggleTimer,
      toggleNotes,
      revealCurrent,
      toggleFullscreen,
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
        setAgendaOpen(false)
        return
      }
      if (h.agendaOpen) return

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          event.preventDefault()
          h.next()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          event.preventDefault()
          h.prev()
          break
        case 'r':
        case 'R':
          setAgendaOpen(true)
          break
        case 'n':
        case 'N':
          h.toggleNotes()
          break
        case 'w':
        case 'W':
          h.revealCurrent()
          break
        case 't':
        case 'T':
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
    const hash = window.location.hash.replace('#', '')
    if (!hash || !segmentIds.includes(hash)) return
    const id = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ block: 'start' })
    }, 60)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <>
      <a className="skip-link" href="#ozet">
        İçeriğe geç
      </a>

      <Header
        clock={clock}
        notesOpen={notesOpen}
        scrolled={scrolled}
        onAgenda={() => setAgendaOpen(true)}
        onNotes={toggleNotes}
      />

      <main id="icerik">
        <Hero
          onAgenda={() => setAgendaOpen(true)}
          onStart={() => goTo('ozet')}
          onJump={goTo}
        />

        {segments.slice(1, -1).map((segment) => {
          if (segment.type === 'recap') {
            return <RecapSection key={segment.id} segment={segment} />
          }
          if (segment.type === 'category') {
            return (
              <CategorySection
                key={segment.id}
                segment={segment}
                revealed={revealed.has(segment.id)}
                onReveal={() => {
                  reveal(segment.id)
                  showToast(`Kazanan açıldı: ${segment.winner.title}`)
                }}
              />
            )
          }
          if (segment.type === 'moment') {
            return <MomentSection key={segment.id} segment={segment} />
          }
          if (segment.type === 'wall') {
            return <WallSection key={segment.id} segment={segment} />
          }
          return null
        })}

        <Closing onTop={() => goTo('acilis')} />
      </main>

      <ControlBar
        current={current}
        index={currentIndex}
        total={segments.length}
        notesOpen={notesOpen}
        canReveal={canReveal}
        elapsed={elapsed}
        running={running}
        onPrev={prev}
        onNext={next}
        onAgenda={() => setAgendaOpen(true)}
        onNotes={toggleNotes}
        onReveal={revealCurrent}
        onToggleTimer={toggleTimer}
      />

      <Agenda
        open={agendaOpen}
        segments={segments}
        activeId={activeId}
        revealed={revealed}
        onClose={() => setAgendaOpen(false)}
        onJump={goTo}
        onReset={() => {
          resetAll()
          showToast('Kazanan açıklamaları sıfırlandı.')
        }}
        onResetTimer={() => {
          resetTimer()
          showToast('Kronometre sıfırlandı.')
        }}
      />

      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  )
}
