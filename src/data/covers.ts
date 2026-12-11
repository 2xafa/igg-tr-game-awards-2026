import bigWalk from '../assets/covers/big-walk.jpg'
import crimsonDesert from '../assets/covers/crimson-desert.jpg'
import gtaVi from '../assets/covers/gta-vi-portrait.jpg'
import minaTheHollower from '../assets/covers/mina-the-hollower.jpg'
import orbitals from '../assets/covers/orbitals.jpg'
import whereWindsMeet from '../assets/covers/where-winds-meet.jpg'
import zeldaOcarina from '../assets/covers/zelda-ocarina-portrait.jpg'

export interface GameCover {
  src: string
  alt: string
  position?: string
  aspect?: string
}

export const covers: Record<string, GameCover> = {
  'Big Walk': {
    src: bigWalk,
    alt: 'Big Walk kapak görseli',
    position: 'center 42%',
    aspect: '3 / 4',
  },
  'Crimson Desert': {
    src: crimsonDesert,
    alt: 'Crimson Desert kapak görseli',
    position: 'center 48%',
    aspect: '3 / 4',
  },
  'Grand Theft Auto VI': {
    src: gtaVi,
    alt: 'Grand Theft Auto VI ana görseli',
    position: 'center center',
    aspect: '9 / 16',
  },
  'Mina the Hollower': {
    src: minaTheHollower,
    alt: 'Mina the Hollower ana görseli',
    position: 'center center',
    aspect: '2 / 3',
  },
  Orbitals: {
    src: orbitals,
    alt: 'Orbitals ana görseli',
    position: 'center 48%',
    aspect: '3 / 4',
  },
  'The Legend of Zelda: Ocarina of Time': {
    src: zeldaOcarina,
    alt: 'The Legend of Zelda: Ocarina of Time ana görseli',
    position: 'center center',
    aspect: '3 / 4',
  },
  'Where Winds Meet': {
    src: whereWindsMeet,
    alt: 'Where Winds Meet kapak görseli',
    position: 'center 40%',
    aspect: '3 / 4',
  },
}
