import b007 from '../assets/banners/007-first-light.jpg'
import aceAttorney from '../assets/banners/ace-attorney-next-chapter.jpg'
import arknights from '../assets/banners/arknights-endfield.jpg'
import armoredCore from '../assets/banners/armored-core-prisoners-vigil.jpg'
import bigWalk from '../assets/banners/big-walk.jpg'
import bioshock from '../assets/banners/bioshock-memento-mori.jpg'
import bloodDawnwalker from '../assets/banners/blood-of-dawnwalker.jpg'
import cairn from '../assets/banners/cairn.jpg'
import cod from '../assets/banners/cod-mw4.jpg'
import control from '../assets/banners/control-resonant.jpg'
import crimson from '../assets/banners/crimson-desert.jpg'
import denshattack from '../assets/banners/denshattack.jpg'
import dressmaker from '../assets/banners/dressmaker.jpg'
import esoteric from '../assets/banners/esoteric-ebb.jpg'
import ff7 from '../assets/banners/ff7-revelation.jpg'
import foreverAgo from '../assets/banners/forever-ago.jpg'
import gears from '../assets/banners/gears-e-day.jpg'
import gta from '../assets/banners/gta-vi.jpg'
import helldivers from '../assets/banners/helldivers-2.jpg'
import injustice from '../assets/banners/injustice-3.jpg'
import itTakes from '../assets/banners/it-takes-another-two.jpg'
import kingdomHearts from '../assets/banners/kingdom-hearts-4.jpg'
import kotor from '../assets/banners/kotor-remake.jpg'
import lifeIsStrange from '../assets/banners/life-is-strange-reunion.jpg'
import lilysWorld from '../assets/banners/lilys-world.jpg'
import marathon from '../assets/banners/marathon.jpg'
import meccha from '../assets/banners/meccha-chameleon.jpg'
import mewgenics from '../assets/banners/mewgenics.jpg'
import mina from '../assets/banners/mina-the-hollower.jpg'
import mixtape from '../assets/banners/mixtape.jpg'
import monsterHunter from '../assets/banners/monster-hunter-outlanders.jpg'
import mouse from '../assets/banners/mouse-pi.jpg'
import neverness from '../assets/banners/neverness-to-everness.jpg'
import noMansSky from '../assets/banners/no-mans-sky.jpg'
import orbitals from '../assets/banners/orbitals.jpg'
import persona from '../assets/banners/persona-6.jpg'
import phantomBlade from '../assets/banners/phantom-blade-zero.jpg'
import pokemon from '../assets/banners/pokemon-champions.jpg'
import pragmata from '../assets/banners/pragmata.jpg'
import replaced from '../assets/banners/replaced.jpg'
import residentEvil from '../assets/banners/resident-evil-requiem.jpg'
import silverPines from '../assets/banners/silver-pines.jpg'
import simpsons from '../assets/banners/simpsons-hit-and-run.jpg'
import spyro from '../assets/banners/spyro-realm-beyond.jpg'
import duskbloods from '../assets/banners/the-duskbloods.jpg'
import tombRaider from '../assets/banners/tomb-raider-atlantis.jpg'
import warframe from '../assets/banners/warframe.jpg'
import whereWinds from '../assets/banners/where-winds-meet.jpg'
import witcher3 from '../assets/banners/witcher-3.jpg'
import witcher4 from '../assets/banners/witcher-4.jpg'
import zelda from '../assets/banners/zelda-ocarina.jpg'

const bannerMap: Record<string, string> = {
  '007 first light': b007,
  'ace attorney: next chapter': aceAttorney,
  'arknights: endfield': arknights,
  "armored core: prisoner's vigil": armoredCore,
  'big walk': bigWalk,
  'bioshock: memento mori': bioshock,
  'the blood of dawnwalker': bloodDawnwalker,
  cairn: cairn,
  'call of duty: modern warfare 4': cod,
  'control resonant': control,
  'crimson desert': crimson,
  'denshattack!': denshattack,
  dressmaker: dressmaker,
  'esoteric ebb': esoteric,
  'final fantasy vii revelation': ff7,
  'forever ago': foreverAgo,
  'gears of war: e-day': gears,
  'grand theft auto vi': gta,
  'helldivers 2': helldivers,
  'injustice 3': injustice,
  'it takes another two': itTakes,
  'kingdom hearts 4': kingdomHearts,
  'star wars: knights of the old republic': kotor,
  'life is strange: reunion': lifeIsStrange,
  "lily's world xd": lilysWorld,
  marathon: marathon,
  'meccha chameleon': meccha,
  mewgenics: mewgenics,
  'mina the hollower': mina,
  mixtape: mixtape,
  'monster hunter outlanders': monsterHunter,
  'mouse: p.i. for hire': mouse,
  'neverness to everness': neverness,
  "no man's sky": noMansSky,
  orbitals: orbitals,
  'persona 6': persona,
  'phantom blade zero': phantomBlade,
  'pokémon champions': pokemon,
  pragmata: pragmata,
  replaced: replaced,
  'resident evil requiem': residentEvil,
  'silver pines': silverPines,
  'the simpsons: hit & run': simpsons,
  'spyro: a realm beyond': spyro,
  'the legend of zelda: ocarina of time': zelda,
  'the duskbloods': duskbloods,
  'tomb raider: legacy of atlantis': tombRaider,
  warframe: warframe,
  'where winds meet': whereWinds,
  'the witcher 3: wild hunt': witcher3,
  'the witcher 4': witcher4,
}

function normalize(title: string) {
  return title
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

export function getBanner(title: string) {
  return bannerMap[normalize(title)]
}
