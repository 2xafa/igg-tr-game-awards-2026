import type { Accent } from './data/show'

export const palette = {
  ink: '#0A1430',
  inkSoft: '#16224A',
  navy: '#0842A0',
  blue: '#1171D1',
  cyan: '#00C9DD',
  mint: '#80E9A4',
  mintPale: '#CCF6DB',
  cream: '#FFEEBE',
  paper: '#FFF8E8',
  pink: '#FF5B7F',
  pinkPale: '#FFDEE6',
  purple: '#BA98E2',
  yellow: '#FFD55C',
  orange: '#FF9F00',
  gold: '#D9A441',
  white: '#FFFDF7',
} as const

export const accentColor: Record<Accent, string> = {
  gold: palette.gold,
  cyan: palette.cyan,
  coral: palette.pink,
  violet: palette.purple,
  mint: palette.mint,
  orange: palette.orange,
  blue: palette.blue,
}
