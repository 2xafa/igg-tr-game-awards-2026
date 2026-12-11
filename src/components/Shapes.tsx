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

export function HeroShapes() {
  return (
    <svg
      className="hero-shapes"
      viewBox="0 0 620 720"
      role="img"
      aria-label="IGG geometrik şekillerinden oluşan sahne kompozisyonu"
    >
      <path d="M10 720V10h600v710" fill="none" stroke={palette.gold} strokeWidth="1.5" />
      <path d="M10 40V10h30M580 10h30v30M610 660v30h-30M40 720H10v-30" fill="none" stroke={palette.gold} strokeWidth="3" />

      <path
        d="M270 430V230c0-91 74-165 165-165s165 74 165 165v200Z"
        fill={palette.cream}
      />
      <path
        d="M396 24c72 18 132 76 154 148-83 2-153-52-178-130 8-8 16-14 24-18Z"
        fill={palette.cyan}
      />

      <path
        d="M54 636h74v-66h74v-66h74v-66h74v198Z"
        fill={palette.yellow}
      />
      <path d="M54 636h296v30H54Z" fill={palette.navy} />

      <circle cx="420" cy="476" r="128" fill={palette.navy} />
      <circle cx="420" cy="476" r="38" fill={palette.cream} />

      <path
        d="M316 600h250c0 44-36 80-80 80H396c-44 0-80-36-80-80Z"
        fill={palette.mint}
      />

      <path d="M58 54v226l176-132Z" fill={palette.pink} />

      <path d="M28 720a146 146 0 0 1 292 0Z" fill={palette.purple} />

      <path
        d="M490 600c38 0 38 34 0 34s-38 34 0 34 38 34 0 34"
        fill="none"
        stroke={palette.cream}
        strokeWidth="7"
        strokeLinecap="round"
      />

      <circle cx="300" cy="86" r="16" fill={palette.gold} />
      <rect x="300" y="104" width="4" height="72" fill={palette.gold} />

      <rect x="62" y="300" width="34" height="34" fill={palette.orange} />
      <circle cx="500" cy="320" r="10" fill={palette.ink} />
    </svg>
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
