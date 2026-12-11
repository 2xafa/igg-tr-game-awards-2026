import logoBlack from '../assets/igg-tr-black.png'
import logoWhite from '../assets/igg-tr-white.png'
import { palette } from '../theme'

interface LogoProps {
  tone?: 'light' | 'dark'
  className?: string
}

export function Logo({ tone = 'light', className = '' }: LogoProps) {
  return (
    <img
      className={`igg-logo ${className}`}
      src={tone === 'light' ? logoWhite : logoBlack}
      alt="Indie Games Group Türkiye"
      width="1658"
      height="145"
    />
  )
}

export function ClosingShapes() {
  return (
    <svg
      className="closing-shapes"
      viewBox="0 0 640 220"
      role="img"
      aria-label="IGG şekillerinden oluşan kapanış kompozisyonu"
    >
      <path d="M34 190V104c0-39 31-70 70-70s70 31 70 70v86Z" fill={palette.cream} />
      <circle cx="300" cy="110" r="76" fill={palette.gold} />
      <circle cx="300" cy="110" r="22" fill={palette.ink} />
      <path d="M228 190h160v14H228z" fill={palette.navy} />
      <path d="M414 190V96h44v-42h44v-42h44v178Z" fill={palette.mint} />
      <path d="M548 36v128l54-82Z" fill={palette.pink} />
      <path d="M584 190c16 0 16 14 0 14s-16 14 0 14" fill="none" stroke={palette.cream} strokeWidth="6" strokeLinecap="round" />
      <circle cx="110" cy="82" r="12" fill={palette.cyan} />
    </svg>
  )
}

export function ArrowIcon({ direction = 'right' }: { direction?: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {direction === 'right' ? (
        <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
      ) : (
        <path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" />
      )}
    </svg>
  )
}

export function PlayIcon({ paused }: { paused: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paused ? (
        <path d="M8 5v14l11-7Z" fill="currentColor" />
      ) : (
        <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" />
      )}
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function NotesIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M15 3v5h4M9 12h6M9 16h6" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M14 4h6v6M20 4l-9 9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M19 14v5H5V5h5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function PrintIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M7 14h10v7H7z" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function ResetIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 4v6h6M4.5 10A8 8 0 1 1 4 14" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
