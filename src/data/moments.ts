import witcher4 from '../assets/moments/witcher-4.jpg'

export interface MomentImage {
  src: string
  alt: string
  caption: string
}

export const momentImages: Record<string, MomentImage> = {
  'witcher-4': {
    src: witcher4,
    alt: 'The Witcher 4 fragman görseli',
    caption: 'The Witcher 4 · fragman',
  },
}
