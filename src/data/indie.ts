import besiege from '../assets/indie/besiege-together.jpg'
import silMyrrha from '../assets/indie/fall-of-sil-myrrha.jpg'
import nautus from '../assets/indie/nautus.jpg'
import ovates from '../assets/indie/ovates-of-the-wheel.jpg'
import tankrat from '../assets/indie/tankrat.jpg'
import veera from '../assets/indie/veera.jpg'
import windblown from '../assets/indie/windblown.jpg'
import type { Accent } from './show'

export interface IndieGame {
  title: string
  studio: string
  country: string
  publisher: string
  story: string
  meta: string
  image: string
  accent: Accent
}

export const indieGames: IndieGame[] = [
  {
    title: 'Besiege Together',
    studio: 'Spiderling Studios',
    country: 'Birleşik Krallık',
    publisher: 'Spiderling Studios',
    story:
      'Tek bir kuşatma makinesini birlikte inşa edin, sonra dört kişi olarak aynı makineyi kullanmaya çalışın. Kaos garanti.',
    meta: 'PC · 2027 sonu',
    image: besiege,
    accent: 'gold',
  },
  {
    title: 'The Fall of Sil Myrrha',
    studio: 'Rundisc',
    country: 'Fransa',
    publisher: 'Focus Entertainment',
    story:
      'Chants of Sennaar’ın evreninde geçen, bir gün içinde kesişen dört yabancının hikâyesi. Şehir çökerken bağlantı yine merkezde.',
    meta: 'PS5 · Xbox Series · Switch 2 · PC',
    image: silMyrrha,
    accent: 'coral',
  },
  {
    title: 'Veera',
    studio: 'Visai Games',
    country: 'Kanada',
    publisher: 'Visai Games / Outersloth',
    story:
      'Venba’nın ardından Visai Games, Tamilce bir aksiyon-macera ile geliyor: üç çocuk, köylerinin duasını yerine getirmek için yola çıkıyor.',
    meta: 'PC · TBA',
    image: veera,
    accent: 'orange',
  },
  {
    title: 'Ovates of the Wheel',
    studio: 'Sabotage Studio',
    country: 'Kanada',
    publisher: 'Sabotage Studio',
    story:
      'Sea of Stars ve The Messenger’ın stüdyosu, bu kez düşük poligonlu 3D bir dünyada dört mevsimin büyüsünü kullanıyor.',
    meta: 'PC · TBA',
    image: ovates,
    accent: 'mint',
  },
  {
    title: 'Windblown 1.0',
    studio: 'Motion Twin',
    country: 'Fransa',
    publisher: 'Motion Twin',
    story:
      'Dead Cells’in yaratıcılarından hızlı, co-op roguelike. 1.0 güncellemesi yeni bölge ve boss ile geliyor.',
    meta: 'PC · 4 Mart 2027',
    image: windblown,
    accent: 'cyan',
  },
  {
    title: 'Nautus',
    studio: 'Magic Design Studios',
    country: 'Fransa',
    publisher: 'Arc Games',
    story:
      'Have a Nice Death ekibinden, üstü sakin ada altı kaotik okyanus olan bir denizaltı macerası. Dört kişiye kadar co-op.',
    meta: 'Steam Early Access · 11 Mart 2027',
    image: nautus,
    accent: 'blue',
  },
  {
    title: 'TankRat',
    studio: 'Alpha Channel Inc.',
    country: 'Kanada',
    publisher: 'Kepler Interactive',
    story:
      'Tank-robot aksiyon-macerası: ölü bölgede hayatta kal, parçaları topla ve kendini yeniden kur. Tek oyunculu bir yolculuk.',
    meta: 'PS5 · PC · 15 Ocak 2027',
    image: tankrat,
    accent: 'violet',
  },
]
