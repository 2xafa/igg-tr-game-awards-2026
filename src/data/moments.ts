import bioshock from '../assets/moments/bioshock-memento-mori.jpg'
import witcher4 from '../assets/moments/witcher-4.jpg'

export interface MomentImage {
  src: string
  alt: string
  caption: string
}

export const momentImages: Record<string, MomentImage> = {
  bioshock: {
    src: bioshock,
    alt: 'BioShock: Memento Mori teaser görseli',
    caption: 'BioShock: Memento Mori · teaser',
  },
  'witcher-4': {
    src: witcher4,
    alt: 'The Witcher 4 fragman görseli',
    caption: 'The Witcher 4 · fragman',
  },
}
