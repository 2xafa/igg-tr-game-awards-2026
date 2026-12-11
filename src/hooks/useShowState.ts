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
