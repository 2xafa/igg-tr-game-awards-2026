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

export type MarkVariant =
  | 'community'
  | 'mobile'
  | 'multiplayer'
  | 'impact'
  | 'debut'
  | 'independent'
  | 'art'
  | 'narrative'
  | 'direction'
  | 'goty'
  | 'bioshock'
  | 'speech'
  | 'witcher'
  | 'resident-evil'
  | 'social'

interface GameMarkProps {
  variant: MarkVariant
  className?: string
}

export function GameMark({ variant, className = '' }: GameMarkProps) {
  const common = {
    viewBox: '0 0 240 240',
    className: `game-mark ${className}`,
    'aria-hidden': true as const,
    focusable: 'false' as const,
  }

  switch (variant) {
    case 'community':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.cream} />
          <circle cx="150" cy="92" r="62" fill={palette.orange} />
          <path d="M0 196 84 112l56 56 36-34 64 62v44H0Z" fill={palette.pink} />
          <path d="M0 196 84 112l56 56 22-21v93H0Z" fill={palette.navy} opacity=".18" />
          <rect x="18" y="18" width="44" height="8" fill={palette.ink} />
        </svg>
      )
    case 'mobile':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.pinkPale} />
          <circle cx="120" cy="120" r="88" fill={palette.cyan} />
          <path d="M42 154c50-56 102-56 156 0" fill="none" stroke={palette.ink} strokeWidth="9" />
          <path d="M42 178c50-56 102-56 156 0" fill="none" stroke={palette.cream} strokeWidth="7" />
          <circle cx="120" cy="78" r="20" fill={palette.navy} />
          <path d="M32 32h44v8H32z" fill={palette.ink} />
        </svg>
      )
    case 'multiplayer':
    case 'impact':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={variant === 'impact' ? palette.mintPale : palette.cream} />
          <path d="M40 188V112c0-48 39-87 87-87s87 39 87 87v76Z" fill={palette.mint} />
          <circle cx="127" cy="126" r="52" fill={palette.navy} />
          <circle cx="127" cy="126" r="16" fill={palette.cream} />
          <path d="M24 204h192v12H24z" fill={palette.ink} />
          <path d="M176 32h36v36h-36z" fill={palette.pink} />
        </svg>
      )
    case 'debut':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.cream} />
          <circle cx="98" cy="122" r="64" fill={palette.cyan} />
          <circle cx="150" cy="122" r="64" fill="none" stroke={palette.navy} strokeWidth="8" />
          <circle cx="150" cy="122" r="20" fill={palette.pink} />
          <path d="M22 30h54v8H22z" fill={palette.ink} />
          <path d="M196 190h26v26h-26z" fill={palette.purple} />
        </svg>
      )
    case 'independent':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.pinkPale} />
          <path d="M20 210V118c0-54 44-98 98-98s98 44 98 98v92Z" fill={palette.purple} />
          <circle cx="120" cy="128" r="44" fill={palette.cream} />
          <circle cx="120" cy="128" r="14" fill={palette.navy} />
          <path d="M176 34h38v38h-38z" fill={palette.yellow} />
          <path d="M30 202h180v12H30z" fill={palette.ink} />
        </svg>
      )
    case 'art':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.mintPale} />
          <path d="M120 34 214 196H26Z" fill={palette.yellow} />
          <path d="M120 82 174 176H66Z" fill={palette.navy} />
          <path d="M120 126 146 172H94Z" fill={palette.cream} />
          <circle cx="120" cy="36" r="12" fill={palette.pink} />
        </svg>
      )
    case 'narrative':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.cream} />
          <circle cx="76" cy="88" r="48" fill={palette.pink} />
          <path d="M0 170c44-40 92-40 136 0s88 38 104 0v70H0Z" fill={palette.navy} />
          <path d="M0 170c44-40 92-40 136 0s88 38 104 0" fill="none" stroke={palette.cyan} strokeWidth="10" />
          <rect x="22" y="22" width="44" height="8" fill={palette.ink} />
        </svg>
      )
    case 'direction':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.pinkPale} />
          <circle cx="120" cy="104" r="60" fill={palette.gold} />
          <path d="M42 158h156v18H42zM72 176h96v18H72zM102 194h36v18h-36z" fill={palette.navy} />
          <path d="M120 44v120M60 104h120" stroke={palette.ink} strokeWidth="4" strokeDasharray="8 8" />
          <circle cx="120" cy="104" r="12" fill={palette.ink} />
        </svg>
      )
    case 'goty':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.cream} />
          <path d="M28 206h184v16H28z" fill={palette.navy} />
          <path d="M62 190h116v16H62z" fill={palette.gold} />
          <path d="M86 150h68v40H86z" fill={palette.orange} />
          <path d="M104 46h32v104h-32z" fill={palette.gold} />
          <path d="M84 66c0-28 18-46 36-46s36 18 36 46c0 28-16 44-36 44S84 94 84 66Z" fill={palette.orange} />
          <circle cx="120" cy="66" r="12" fill={palette.cream} />
          <path d="M28 32h44v8H28z" fill={palette.ink} />
        </svg>
      )
    case 'bioshock':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.cyan} />
          <circle cx="120" cy="126" r="78" fill={palette.navy} />
          <circle cx="120" cy="126" r="24" fill={palette.cream} />
          <path d="M0 190c50-26 94-26 132 0s78 26 108 0v50H0Z" fill={palette.ink} />
          <path d="M30 34h54v10H30z" fill={palette.cream} />
          <path d="M188 34h22v22h-22z" fill={palette.pink} />
        </svg>
      )
    case 'speech':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.ink} />
          <path d="M40 190V112c0-48 36-84 80-84s80 36 80 84v78Z" fill={palette.mint} />
          <circle cx="120" cy="126" r="44" fill={palette.cream} />
          <circle cx="120" cy="126" r="14" fill={palette.navy} />
          <path d="M40 200h160v8H40z" fill={palette.gold} />
          <path d="M184 34h20v20h-20z" fill={palette.pink} />
        </svg>
      )
    case 'witcher':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.yellow} />
          <path d="M26 212V128c0-56 42-98 94-98s94 42 94 98v84Z" fill={palette.purple} />
          <path d="M120 52 200 194H40Z" fill={palette.navy} />
          <circle cx="120" cy="146" r="26" fill={palette.cream} />
          <path d="M174 30h36v36h-36z" fill={palette.pink} />
        </svg>
      )
    case 'resident-evil':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.pink} />
          <circle cx="96" cy="102" r="54" fill={palette.cream} />
          <circle cx="150" cy="102" r="54" fill={palette.cream} opacity=".7" />
          <circle cx="123" cy="150" r="54" fill={palette.cream} opacity=".55" />
          <circle cx="123" cy="122" r="16" fill={palette.ink} />
          <rect x="24" y="204" width="192" height="10" fill={palette.ink} />
        </svg>
      )
    case 'social':
      return (
        <svg {...common}>
          <rect width="240" height="240" fill={palette.cream} />
          <path d="m48 48 144 144M192 48 48 192" stroke={palette.ink} strokeWidth="26" />
          <circle cx="120" cy="120" r="24" fill={palette.pink} />
          <path d="M24 24h30v8H24z" fill={palette.gold} />
        </svg>
      )
  }
}

export function MomentMark({ variant }: { variant: MarkVariant }) {
  return <GameMark variant={variant} className="moment-mark" />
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
