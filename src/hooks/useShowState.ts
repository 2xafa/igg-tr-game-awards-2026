import { useEffect, useMemo, useState } from 'react'

const TIMER_KEY = 'igg-tga26-timer'

interface StoredTimer {
  accumulated: number
  startedAt: number | null
}

function readTimer(): StoredTimer {
  try {
    const raw = localStorage.getItem(TIMER_KEY)
    if (!raw) return { accumulated: 0, startedAt: null }
    const parsed = JSON.parse(raw) as Partial<StoredTimer>
    return {
      accumulated:
        typeof parsed.accumulated === 'number' && Number.isFinite(parsed.accumulated)
          ? parsed.accumulated
          : 0,
      startedAt:
        typeof parsed.startedAt === 'number' && Number.isFinite(parsed.startedAt)
          ? parsed.startedAt
          : null,
    }
  } catch {
    return { accumulated: 0, startedAt: null }
  }
}

export function formatTimer(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function useShowTimer() {
  const initial = useMemo(() => readTimer(), [])
  const [accumulated, setAccumulated] = useState(initial.accumulated)
  const [startedAt, setStartedAt] = useState<number | null>(initial.startedAt)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (startedAt === null) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [startedAt])

  useEffect(() => {
    try {
      localStorage.setItem(
        TIMER_KEY,
        JSON.stringify({ accumulated, startedAt } satisfies StoredTimer),
      )
    } catch {
      // Storage may be unavailable; the timer still works in memory.
    }
  }, [accumulated, startedAt])

  const elapsed = accumulated + (startedAt === null ? 0 : now - startedAt)
  const running = startedAt !== null

  const toggle = () => {
    if (startedAt === null) {
      const stamp = Date.now()
      setStartedAt(stamp)
      setNow(stamp)
      return
    }
    const stamp = Date.now()
    setAccumulated((value) => value + stamp - startedAt)
    setStartedAt(null)
    setNow(stamp)
  }

  const reset = () => {
    setAccumulated(0)
    setStartedAt(null)
    setNow(Date.now())
  }

  return { elapsed, running, toggle, reset }
}

export function useIstanbulClock() {
  const [time, setTime] = useState('--:--')

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('tr-TR', {
      timeZone: 'Europe/Istanbul',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    const update = () => setTime(formatter.format(new Date()))
    update()
    const id = window.setInterval(update, 15_000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

export function useActiveSegment(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: [0, 0.01, 0.2] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return activeId
}

export function useRevealedWinners() {
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set())

  const reveal = (id: string) => {
    setRevealed((current) => {
      if (current.has(id)) return current
      const next = new Set(current)
      next.add(id)
      return next
    })
  }

  const resetAll = () => setRevealed(new Set())

  return { revealed, reveal, resetAll }
}
