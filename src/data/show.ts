export type Accent =
  | 'gold'
  | 'cyan'
  | 'coral'
  | 'violet'
  | 'mint'
  | 'orange'
  | 'blue'

export interface Game {
  title: string
  studio: string
  credit?: string
}

export interface OpeningSegment {
  type: 'opening'
  id: string
  no: string
  start: string
  duration: number
  kicker: string
  title: string
  accent: Accent
}

export interface RecapStat {
  value: string
  label: string
  note: string
  accent: Accent
}

export interface RecapSegment {
  type: 'recap'
  id: string
  no: string
  start: string
  duration: number
  kicker: string
  title: string
  accent: Accent
  stats: RecapStat[]
  summary: string
  bullets: string[]
  social: {
    label: string
    text: string
    note: string
    reaction: string
  }
}

export interface CategorySegment {
  type: 'category'
  id: string
  no: string
  order: string
  start: string
  duration: number
  kicker: string
  title: string
  accent: Accent
  description: string
  winner: Game
  nominees: Game[]
  why: string
  prompts: string[]
  notes: string[]
  transition: string
}

export interface MomentSegment {
  type: 'moment'
  id: string
  no: string
  order: string
  start: string
  duration: number
  kicker: string
  title: string
  accent: Accent
  variant: 'announcement' | 'speech' | 'trailer' | 'social'
  contentNote?: string
  subtitle?: string
  quote?: {
    text: string
    by: string
  }
  body: string
  why: string
  prompts: string[]
  notes: string[]
  transition?: string
  camps?: {
    label: string
    items: string[]
  }[]
  timeline?: {
    label: string
    text: string
  }[]
}

export interface WallItem {
  title: string
  kind: string
  detail: string
  meta: string
  accent: Accent
}

export interface WallSegment {
  type: 'wall'
  id: string
  no: string
  order: string
  start: string
  duration: number
  kicker: string
  title: string
  accent: Accent
  intro: string
  items: WallItem[]
  note: string
  prompts: string[]
  notes: string[]
}

export interface ClosingSegment {
  type: 'closing'
  id: string
  no: string
  start: string
  duration: number
  kicker: string
  title: string
  accent: Accent
}

export type Segment =
  | OpeningSegment
  | RecapSegment
  | CategorySegment
  | MomentSegment
  | WallSegment
  | ClosingSegment

export const event = {
  name: 'The Game Awards 2026',
  localName: 'Game Awards 2026 · Türkiye Değerlendirmesi',
  date: '11 Aralık 2026',
  city: 'İstanbul',
  ceremonyDate: '10 Aralık 2026',
  ceremonyPlace: 'Peacock Theater, Los Angeles',
  people: '3–4 kişilik masa',
  categories: 10,
  moments: 5,
  youtube: 'https://www.youtube.com/@iggturkiye',
  instagram: 'https://instagram.com/igg_turkiye',
  community: 'https://kommunity.com/indie-games-groups-turkiye',
  repo: 'https://github.com/2xafa/igg-tr-game-awards-2026',
}

export const openingNotes = [
  'Hoş geldiniz: “IGG Türkiye’nin The Game Awards 2026 değerlendirmesine hoş geldiniz.” Masadaki herkes kendini kısaca tanıtsın.',
  'Çerçeve: 10 kategori ve 5 önemli an. Tüm kategorileri değil, geceyi ve indie tarafını konuşuyoruz.',
  'Sohbet: Yayın boyunca soruları toplayın; kategori aralarında ve kapanışta cevaplayın.',
  'İlk geçiş: “Dün gece Los Angeles’ta ne oldu? Birlikte bakalım.”',
]

export const openingTransition = 'Şimdi geceye birlikte bakalım.'

export const stats: RecapStat[] = [
  {
    value: '8/9',
    label: 'GTA VI',
    note: '9 adaylıkta 8 ödül. Rockstar’ın ilk GOTY’si.',
    accent: 'gold',
  },
  {
    value: '2',
    label: 'Big Walk',
    note: 'Games for Impact + Best Multiplayer. Savaşsız bir co-op.',
    accent: 'mint',
  },
  {
    value: '1',
    label: 'Zelda',
    note: 'Best Art Direction. GTA VI’nın gecedeki tek kaybı.',
    accent: 'violet',
  },
  {
    value: '1,6 M',
    label: 'YouTube',
    note: 'Big Walk konuşması sırasında ana yayında eşzamanlı izleyici.',
    accent: 'cyan',
  },
]

const rawSegments: Segment[] = [
  {
    type: 'opening',
    id: 'acilis',
    no: '01',
    start: '00:00',
    duration: 5,
    kicker: 'AÇILIŞ',
    title: 'Hoş geldiniz',
    accent: 'gold',
  },
  {
    type: 'recap',
    id: 'ozet',
    no: '02',
    start: '00:05',
    duration: 4,
    kicker: 'ÖZET',
    title: 'Gecede ne oldu?',
    accent: 'cyan',
    stats,
    summary:
      'The Game Awards 2026, 10 Aralık gecesi Los Angeles’taki Peacock Theater’da yapıldı. GTA VI damgasını vurdu; Big Walk iki ödülle çıktı; Zelda: Ocarina of Time sanat yönetiminde tek sürprizi yaptı.',
    bullets: [
      'GTA VI, 9 adaylıkta 8 ödül aldı; Rockstar’ın ilk GOTY’si.',
      'Big Walk iki ödül kazandı; konuşması geceyi ikiye böldü.',
      'Zelda: Ocarina of Time, Best Art Direction ile tek sürprizi yaptı.',
    ],
    social: {
      label: 'SOSYAL MEDYA',
      text: 'Açılışta GTA VI’nın final mission’ından bir klip gösterildi.',
      note: 'Oyuncuların bir kısmı “daha oyunu bitirmedim” diye tepki gösterdi; bir kısmı bunu “gecenin en büyük hatası” olarak nitelendirdi.',
      reaction: '“I’m livid man. This sucks. I’m taking my time.” Sosyal medyada öne çıkan bir tepki.',
    },
  },
  {
    type: 'category',
    id: 'community-support',
    no: '03',
    order: '01',
    start: '00:09',
    duration: 5,
    kicker: 'KATEGORİ',
    title: 'Best Community Support',
    accent: 'orange',
    description:
      'Toplulukla iletişim, şeffaflık, geri bildirim ve güncellemelerle oyunu ayakta tutmak.',
    winner: { title: 'Crimson Desert', studio: 'Pearl Abyss' },
    nominees: [
      { title: 'Crimson Desert', studio: 'Pearl Abyss' },
      { title: 'Helldivers 2', studio: 'Arrowhead / Sony Interactive' },
      { title: 'No Man’s Sky', studio: 'Hello Games' },
      { title: 'The Witcher 3: Wild Hunt', studio: 'CD Projekt Red' },
      { title: 'Warframe', studio: 'Digital Extremes' },
    ],
    why: 'Pearl Abyss, Mart 2026’da sorunlu bir lansmanla çıkan Crimson Desert’ı yıl boyunca güncelledi. Steam yorumları dört günde %51’den %80’e çıktı; yıl sonunda 26 güncelleme ve ücretsiz Enhanced 2.0 paketi vardı. Ödül, “çıkışta kötüydü” diye kapatılan bir oyunun toparlanma hikâyesi.',
    prompts: [
      'Kötü lansman sonrası toparlanma ödülü hak eder mi?',
      '26 güncelleme: destek mi, bitmeyen beta mı?',
      'Live-service desteği tek oyunculu bir oyunda nasıl okunur?',
    ],
    notes: [
      'Crimson Desert 19 Mart 2026’da çıktı. İlk 24 saatte 2 milyon, dört günde 3 milyon sattı.',
      'Steam’de ilk gün “Mixed” olan yorumlar, kontroller ve QoL yamaları sonrası dört günde “Very Positive”e döndü.',
      'Yıl içinde 20’den fazla güncelleme, ücretsiz Enhanced 2.0 ve Charting the Unknown genişlemesi geldi.',
      'Ödülü Helldivers 2, No Man’s Sky, The Witcher 3 ve Warframe gibi destek konusunda efsaneleşmiş oyunlara karşı aldı. Bu, jürinin “toparlanma”yı ödüllendirdiği bir yıl.',
      'Geçiş: “Şimdi mobilden devam edelim. Ama önce, gecenin ilk büyük duyurusu...”',
    ],
    transition:
      'Şimdi mobilden devam edelim. Ama önce, gecenin ilk büyük duyurusuna bakalım.',
  },
  {
    type: 'category',
    id: 'mobile',
    no: '04',
    order: '02',
    start: '00:14',
    duration: 4,
    kicker: 'KATEGORİ',
    title: 'Best Mobile Game',
    accent: 'cyan',
    description: 'Mobil cihazlarda oynanabilen en iyi oyun.',
    winner: {
      title: 'Where Winds Meet',
      studio: 'Everstone Studio / NetEase Games',
    },
    nominees: [
      {
        title: 'Arknights: Endfield',
        studio: 'Hypergryph / GRYPHLINE',
      },
      {
        title: 'Monster Hunter Outlanders',
        studio: 'TiMi Studio Group / Level Infinite',
      },
      {
        title: 'Neverness to Everness',
        studio: 'Hotta Studio / Perfect World Games',
      },
      {
        title: 'Pokémon Champions',
        studio: 'The Pokémon Works / The Pokémon Company',
      },
      {
        title: 'Where Winds Meet',
        studio: 'Everstone Studio / NetEase Games',
      },
    ],
    why: 'Where Winds Meet, wuxia açık dünyasını mobilde konsol ölçeğinde sunuyor. Ağustos 2026’da 100 milyon oyuncuya ulaştı ve Gamescom’da da Best Mobile Game aldı. Jüri, Pokémon Champions ve Monster Hunter Outlanders gibi güçlü rakipler yerine NetEase’in küresel iddiasını ödüllendirdi.',
    prompts: [
      'Mobil ödülü artık “cross-platform” mı demek?',
      'Pokémon Champions’ı geçmek ne anlatıyor?',
      'Türkiye’de mobil oyuncu profili bu kategoriden ne bekliyor?',
    ],
    notes: [
      'Where Winds Meet ilk olarak Kasım 2025’te PC ve PS5’te çıktı; mobil sürüm Aralık 2025’te geldi.',
      'Ağustos 2026’da 100 milyon oyuncuya ulaştı. Hidden Mountain Chapter 3, 16 Eylül 2026’da yayınlandı.',
      'Oyun ücretsiz; açık dünya, dövüş, meslekler ve co-op içeriyor. Mobil sürümdeki performans ve dosya boyutu tartışmaları hâlâ masada.',
      'Adaylar arasında Pokémon Champions ve Monster Hunter Outlanders gibi büyük markalar vardı. Jüri NetEase’in prodüksiyon ölçeğini ödüllendirdi.',
      'Geçiş: “Mobilde bu kadar büyük bir dünya varken, sırada su altında bir şehir var...”',
    ],
    transition:
      'Mobilde bu kadar büyük bir dünya varken, sırada su altında bir şehir var...',
  },
  {
    type: 'moment',
    id: 'bioshock',
    no: '05',
    order: 'AN 01',
    start: '00:18',
    duration: 3,
    kicker: 'AN',
    title: 'BioShock geri döndü: iki kez.',
    accent: 'cyan',
    variant: 'announcement',
    subtitle: 'Aynı gecede iki duyuru: Memento Mori ve orijinal oyunun remake’i.',
    body: 'Manni L. Perez’in Best Performance zaferinin hemen ardından BioShock: Memento Mori teaser’ı geldi. Ardından orijinal BioShock’ın remake’i duyuruldu. Remake 2028 başında PS5, PC ve Xbox Series X için çıkacak; Memento Mori’nin tarihi yok. Aynı gecede Ken Levine’ın Judas’ı da 2027 penceresiyle göründü.',
    why: '13 yıl aradan sonra serinin dönüşü; üstelik aynı gecede yeni oyun ve remake. BioShock mirası, iki farklı nesilde yeniden kuruluyor. Rapture’a dönüş, gecenin en net “nostalji + yeni nesil” hamlesi.',
    prompts: [
      'Remake + yeni oyun aynı gecede: heyecan mı, kafa karışıklığı mı?',
      'BioShock’u BioShock yapan şey neydi?',
      'Judas’ın gölgesi Memento Mori’yi etkiler mi?',
    ],
    notes: [
      'Memento Mori teaser’ı karlı bir deniz feneri ve ölü kâşiflerle açıldı; atmosferik ama hikâye vermedi.',
      'BioShock remake’i 2028 başında PS5, PC ve Xbox Series X’e geliyor. Orijinal oyunun yeniden yapımı.',
      'Judas, Ken Levine’ın yeni stüdyosu Ghost Story Games’ten; 2027 penceresi ve dallanan anlatı sistemiyle gösterildi.',
      'Konuşma notu: “Memento Mori ne anlatıyor?” sorusuna cevap yok. Elimizde sadece ton ve isim var. Bu yüzden hype’ı ölçmek için erken.',
    ],
    transition:
      'BioShock’tan sonra savaşsız birçok oyunculu deneyime geçiyoruz.',
  },
  {
    type: 'category',
    id: 'multiplayer',
    no: '06',
    order: '03',
    start: '00:21',
    duration: 5,
    kicker: 'KATEGORİ',
    title: 'Best Multiplayer',
    accent: 'violet',
    description:
      'Co-op ve devasa çok oyunculu deneyimler dahil, online oynanış ve tasarım.',
    winner: { title: 'Big Walk', studio: 'House House / Panic' },
    nominees: [
      { title: 'Big Walk', studio: 'House House / Panic' },
      { title: 'Call of Duty: Modern Warfare 4', studio: 'Infinity Ward / Activision' },
      { title: 'Gears of War: E-Day', studio: 'The Coalition / Xbox Game Studios' },
      { title: 'Marathon', studio: 'Bungie / Sony Interactive' },
      { title: 'Meccha Chameleon', studio: 'Lemorion_1224' },
      { title: 'Orbitals', studio: 'Shapefarm / Kepler Interactive' },
    ],
    why: 'Big Walk, silahı olmayan birçok oyunculu oyun. 2–12 kişilik gruplarla Avustralya’nın Wilsons Prom yarımadasında yürüyor, bulmaca çözüyor ve yakınlık sesli sohbetiyle iletişim kuruyorsunuz. Jüri, CoD, Gears, Marathon ve Orbitals’a karşı “birlikte var olma” tasarımını seçti.',
    prompts: [
      'Savaşsız multiplayer neden hâlâ nadir?',
      'Big Walk’ın iki ödülü tesadüf mü, aynı tasarımın sonucu mu?',
      'CoD, Gears ve Marathon neden kaybetti?',
    ],
    notes: [
      'Big Walk 4 Ağustos 2026’da PC, Mac, PS5 ve Switch 2 için çıktı; Xbox’ta yok.',
      'Oyun 2–12 oyunculu; yakınlık sesli sohbeti, walkie-talkie, düdük ve işaret dili gibi iletişim araçları var.',
      'House House, Untitled Goose Game’in stüdyosu. Big Walk altı yılda geliştirildi; Wilsons Prom National Park’tan esinlenen 1:20 ölçekli bir harita.',
      'Bu ödül, Big Walk’ın gecedeki ilk ödülü. Games for Impact ikincisi olacak; konuşma da o bölümde.',
      'Geçiş: “Big Walk’ın ikinci ödülüne, birazdan daha yakından bakacağız.”',
    ],
    transition:
      'Big Walk’ın ikinci ödülüne, birazdan daha yakından bakacağız.',
  },
  {
    type: 'category',
    id: 'games-for-impact',
    no: '07',
    order: '04',
    start: '00:26',
    duration: 6,
    kicker: 'KATEGORİ',
    title: 'Games for Impact',
    accent: 'mint',
    description:
      'Toplumsal bir mesaj taşıyan, oyuncuyu düşündüren ve etki yaratan oyun.',
    winner: { title: 'Big Walk', studio: 'House House / Panic' },
    nominees: [
      { title: 'Big Walk', studio: 'House House / Panic' },
      { title: 'Cairn', studio: 'The Game Bakers' },
      { title: 'Forever Ago', studio: 'Third Shift / Annapurna' },
      { title: 'Life is Strange: Reunion', studio: 'Deck Nine / Square Enix' },
      { title: 'Lily’s World XD', studio: 'SonderingEmily / Kwalee' },
      { title: 'Mixtape', studio: 'Beethoven & Dinosaur / Annapurna' },
    ],
    why: 'Big Walk “büyük ve ciddi bir mesaj” oyunu olmak için tasarlanmadı. Amaç, arkadaşlarla takılacak bir alan yaratmaktı. Oyuncuların oyunu aileleriyle, arkadaşlarıyla oynayıp kurdukları bağlar, etki tanımını genişletti. Jüri, mesajdan çok “alan açma” fikrini ödüllendirdi.',
    prompts: [
      'Etki = mesaj mı, yoksa oyuncuya açılan alan mı?',
      'Oyunun politik duruşu ödülü gölgeler mi?',
      'Küçük oyunların görünürlüğü için bu kategori ne yapıyor?',
    ],
    notes: [
      'Big Walk, 4 Ağustos 2026’da çıktı; 2–12 oyunculu, tamamen co-op bir yürüyüş-macera oyunu.',
      'House House’un kurucularından Jake Strasser ödülü aldı. Konuşmada oyunun etkisini oyunculara atfetti.',
      'Bu bölümde konuşmayı kısa tutun; bir sonraki “AN” bölümü tamamen konuşmaya ayrıldı.',
      'Rakipler: Cairn (tırmanış), Forever Ago (anlatı), Life is Strange: Reunion, Lily’s World XD, Mixtape.',
      'Geçiş: “Ve şimdi, geceyi ikiye bölen o konuşma...”',
    ],
    transition: 'Ve şimdi, geceyi ikiye bölen o konuşma...',
  },
  {
    type: 'moment',
    id: 'big-walk-speech',
    no: '08',
    order: 'AN 02',
    start: '00:32',
    duration: 5,
    kicker: 'AN',
    title: 'Big Walk konuşması: “Free Palestine”',
    accent: 'mint',
    variant: 'speech',
    quote: {
      text: 'We just set the table. It’s what players bring to it that makes Big Walk special.',
      by: 'Jake Strasser · House House',
    },
    body: 'Jake Strasser, Games for Impact ödülünü alırken oyunun etkisini oyunculara atfetti. Ardından Gazze’deki savaşı “soykırım” olarak nitelendirdi, “Free Palestine” dedi ve Game Pass aboneliklerini iptal edip Xbox oyunlarını boykot etmeye çağırdı. Salonda yaklaşık 25 saniyelik alkış aldı. Microsoft, insan haklarına saygı duyduklarını belirten bir açıklama yaptı.',
    why: 'Gecenin en çok konuşulan anı. Ödül konuşmasının sınırları, indie sahnesinin politikleşmesi ve platform ekonomisi aynı anda masaya geldi. House House, Untitled Goose Game’i Xbox’tan kaldırmış; Big Walk da Xbox’a hiç çıkmamıştı.',
    prompts: [
      'Bir ödül töreninde politik mesaj: sınır nerede?',
      'Oyunun kendisi mi, konuşma mı konuşulmalı?',
      'Boykot çağrısı indie ekosistemini nasıl etkiler?',
    ],
    timeline: [
      {
        label: 'Sahne',
        text: 'Jake Strasser, Games for Impact ödülünü aldı.',
      },
      {
        label: '25 saniye',
        text: 'Salon, “Free Palestine” cümlesinden sonra alkışladı.',
      },
      {
        label: 'Aynı gece',
        text: 'Microsoft, insan haklarına saygı vurgusu yapan bir açıklama yayınladı.',
      },
    ],
    notes: [
      'Strasser konuşmayı telefonundan okudu. “We just set the table...” cümlesinden sonra “Free Palestine” dedi; 25 saniye alkış aldı.',
      'Devamında: “Cancel your Game Pass subscription. Boycott Xbox games. Free Palestine.”',
      'House House, Untitled Goose Game’i Xbox’tan kaldırdığını ve BDS çağrısına uyduğunu açıklamıştı. Big Walk Xbox’a çıkmadı.',
      'Microsoft’un açıklaması: “We respect the right of creators and players to express their views...” ve insan hakları vurgusu.',
      'Sunucu notu: Bu bölümde taraf tutmadan, bağlamı netleştirin. Konuşmanın tam metnini okumayın; iki cümle alıntı yeterli. Soruları masaya bırakın.',
      'Geçiş: “Geceye dönersek, indie tarafında başka bir ilk var...”',
    ],
    transition: 'Geceye dönersek, indie tarafında başka bir ilk var...',
  },
  {
    type: 'category',
    id: 'debut-indie',
    no: '09',
    order: '05',
    start: '00:37',
    duration: 4,
    kicker: 'KATEGORİ',
    title: 'Best Debut Indie Game',
    accent: 'coral',
    description: 'Yeni bir bağımsız stüdyonun ilk oyunu.',
    winner: { title: 'Orbitals', studio: 'Shapefarm / Kepler Interactive' },
    nominees: [
      { title: 'Dressmaker', studio: 'Cozy Lives / Free Lives' },
      { title: 'Esoteric Ebb', studio: 'Christoffer Bodegård / Raw Fury' },
      { title: 'Orbitals', studio: 'Shapefarm / Kepler Interactive' },
      { title: 'Replaced', studio: 'Sad Cat Studios / Thunderful' },
      { title: 'Silver Pines', studio: 'Wych Elm / Team17' },
    ],
    why: 'Orbitals, Tokyo merkezli Shapefarm’ın ilk orijinal oyunu. 1980’ler anime estetiğini asimetrik iki kişilik co-op bulmacalarla birleştiriyor. Switch 2’ye özel çıktı; GameShare ve Friend’s Pass ile ikinci oyuncuyu ücretsiz içeri alıyor. Debut kategorisi, büyük stüdyolardan bağımsız ilk adımların vitrini.',
    prompts: [
      'Bir debut oyununu ödüllendirmek neyi değiştirir?',
      'Switch 2’ye özel çıkmak risk mi, strateji mi?',
      'Retro anime estetiği bir satış argümanı olabilir mi?',
    ],
    notes: [
      'Orbitals 3 Eylül 2026’da yalnızca Switch 2 için çıktı. Shapefarm, Kepler Interactive’in kurucu stüdyolarından.',
      'Oyun iki kişilik, asimetrik co-op; Maki ve Omura’yı yönetiyorsunuz. Yerel/online oynanıyor.',
      'Yönetmen Jakob Lundgren daha önce Hazelight’ta A Way Out, It Takes Two ve Split Fiction’da çalıştı.',
      'Debut kategorisi genelde “ilk oyun”un cesaretini ödüllendirir; bu yıl Orbitals, cilalı prodüksiyonuyla öne çıktı.',
      'Geçiş: “Stüdyonun ilk oyunundan, sektörün en büyük isimlerinden birine...”',
    ],
    transition:
      'Stüdyonun ilk oyunundan, sektörün en büyük isimlerinden birine...',
  },
  {
    type: 'moment',
    id: 'witcher-4',
    no: '10',
    order: 'AN 03',
    start: '00:41',
    duration: 4,
    kicker: 'AN',
    title: 'Lady Gaga, The Witcher 4’te.',
    accent: 'gold',
    variant: 'trailer',
    subtitle: 'Ciri, Geralt ve Lady Gaga; geceye damga vuran fragman.',
    body: 'CD Projekt Red, Ciri’nin yeni sinematik fragmanını gösterdi; Geralt kısa bir an göründü. Lady Gaga’nın oyunda bir kötü karakteri oynayacağı açıklandı ve Gaga kostümüyle sahneye çıktı. Matthew Lewis ve Travis Fimmel de kadroda. Oyun 2028’de bekleniyor; net bir çıkış tarihi yok. The Witcher 4, gecede Most Anticipated ödülünü de kazandı.',
    why: 'Gece, sadece oyun değil yıldız ekonomisi de konuştu. Lady Gaga’nın sahneye çıkışı, CDPR’ın sinematik fragman geleneğini yeni bir seviyeye taşıdı. Ama 2028 penceresi, hype ile gerçeklik arasındaki mesafeyi de hatırlatıyor.',
    prompts: [
      'Oyunlarda ünlü oyuncu cast’i: pazarlama mı, sanat mı?',
      'Geralt’sız bir Witcher nasıl hissettiriyor?',
      '2028 penceresi gerçekçi mi, yoksa yeni bir “soon” mu?',
    ],
    notes: [
      'Fragmanda Ciri ve Geralt vardı. Lady Gaga’nın bir kötü karakteri oynayacağı doğrulandı; Gaga sahneye kostümle çıktı.',
      'Matthew Lewis (Neville Longbottom) bir kralı, Travis Fimmel yeni bir Witcher karakterini oynuyor.',
      'Oyun 2028’de bekleniyor; çıkış tarihi yok. Most Anticipated ödülünü kazandı.',
      'CDPR, geçen yıl da The Witcher 4 ile gündemdeydi. Bu yılki fark, sinematik fragmanın oyun içi görüntüyle desteklenmesi.',
      'Geçiş: “Witcher’dan sonra bağımsızlara dönelim...”',
    ],
    transition: 'Witcher’dan sonra bağımsızlara dönelim...',
  },
  {
    type: 'category',
    id: 'independent',
    no: '11',
    order: '06',
    start: '00:45',
    duration: 5,
    kicker: 'KATEGORİ',
    title: 'Best Independent Game',
    accent: 'mint',
    description:
      'Bağımsız oyun alanında yaratıcı ve teknik başarı.',
    winner: { title: 'Mina the Hollower', studio: 'Yacht Club Games' },
    nominees: [
      { title: 'Big Walk', studio: 'House House / Panic' },
      { title: 'Cairn', studio: 'The Game Bakers' },
      { title: 'Denshattack!', studio: 'Undercoders / Fireshine Games' },
      { title: 'Mewgenics', studio: 'Edmund McMillen and Tyler Glaiel' },
      { title: 'Mina the Hollower', studio: 'Yacht Club Games' },
    ],
    why: 'Yacht Club Games, Shovel Knight’tan sonra kendi “Zelda”sını yaptı: Game Boy Color estetiğinde, top-down bir aksiyon-macera. Mina the Hollower, yıllar süren gecikmelerin ardından 29 Mayıs 2026’da çıktı ve 19,99 dolarlık fiyatıyla beklentiyi karşıladı. Jüri, büyük bir indie’nin olgunlaşmış işçiliğini ödüllendirdi.',
    prompts: [
      'Yacht Club’ın “Zelda” iddiası ne kadar karşılık buldu?',
      'Retro estetik, güvenli liman mı yoksa yaratıcı tercih mi?',
      'Big Walk ve Mina: iki farklı indie başarısı.',
    ],
    notes: [
      'Mina the Hollower 29 Mayıs 2026’da PS5, Xbox Series, Switch, Switch 2 ve PC’ye çıktı; 19,99 dolar.',
      'Oyun 2022’de duyuruldu, Kickstarter’da fonlandı ve birkaç kez ertelendi. Yacht Club bunu “son çıkış tarihi” diye duyurdu.',
      'Game Boy Color estetiği, 8-bit görseller, whip ve burrow mekaniği; müzik Jake Kaufman.',
      'Yacht Club, Shovel Knight sonrası yeni bir IP kurmayı deniyor. Bu ödül, stüdyonun tek oyunluk bir başarı olmadığını gösteriyor.',
      'Geçiş: “Sanat tarafına geçelim. Çünkü gece burada bir sürpriz oldu...”',
    ],
    transition:
      'Sanat tarafına geçelim. Çünkü gece burada bir sürpriz oldu...',
  },
  {
    type: 'category',
    id: 'art-direction',
    no: '12',
    order: '07',
    start: '00:50',
    duration: 5,
    kicker: 'KATEGORİ',
    title: 'Best Art Direction',
    accent: 'violet',
    description:
      'Sanat tasarımı ve animasyonda yaratıcı ve/veya teknik başarı.',
    winner: {
      title: 'The Legend of Zelda: Ocarina of Time',
      studio: 'Nintendo',
      credit: 'Sanat yönetmeni: Aya Shida',
    },
    nominees: [
      {
        title: 'Control Resonant',
        studio: 'Remedy / Annapurna',
        credit: 'Sanat yönetmeni: Elmeri Raitanen',
      },
      {
        title: 'Grand Theft Auto VI',
        studio: 'Rockstar Games',
        credit: 'Sanat yönetmeni: Aaron Garbut',
      },
      {
        title: 'MOUSE: P.I. for Hire',
        studio: 'Fumi / PlaySide',
        credit: 'Sanat yönetmeni: Michał Rostek',
      },
      {
        title: 'Phantom Blade Zero',
        studio: 'S-GAME',
        credit: 'Sanat yönetmeni: Michael Chang',
      },
      {
        title: 'The Legend of Zelda: Ocarina of Time',
        studio: 'Nintendo',
        credit: 'Sanat yönetmeni: Aya Shida',
      },
    ],
    why: 'Zelda: Ocarina of Time, Switch 2 için sıfırdan yeniden yapıldı: tamamen yenilenen görseller, seslendirilmiş sahneler, senfonik müzik ve modern kamera. 1998’in Hyrule’su, 2026’nın teknik standartlarıyla yeniden yorumlandı. Bu ödül, GTA VI’nın gecedeki tek kaybı oldu.',
    prompts: [
      'Bir remake, sanat yönetimi ödülünü hak eder mi?',
      'Nostalji mi, yeniden yorum mu?',
      'GTA VI’nın tek kaybı: Zelda’nın gecesi.',
    ],
    notes: [
      'Ocarina of Time remake’i 5 Kasım 2026’da Switch 2’ye özel çıktı; 1998 orijinalinin tam remake’i.',
      'Yenilikler: tamamen yenilenen görseller, seslendirilmiş cutscene’ler, senfonik müzik, yeni kamera ve hareket, “Threads of Time” ilerleme ekranı.',
      'Oyun 40. yıl kutlamalarının parçası. Nintendo, 2026’nın en çok aday gösterilen yayıncısıydı (12 adaylık).',
      'GTA VI, dokuz adaylıkta sekiz ödül aldı; tek kaybı bu kategoriydi. Bu, jürinin “remake de sanattır” mesajı olarak okunabilir.',
      'Geçiş: “Sanat ödülünden sonra hikâye kategorisine geçelim...”',
    ],
    transition:
      'Sanat ödülünden sonra hikâye kategorisine geçelim...',
  },
  {
    type: 'moment',
    id: 'resident-evil',
    no: '13',
    order: 'AN 04',
    start: '00:55',
    duration: 3,
    kicker: 'AN',
    title: 'Capcom’dan tam paket: Requiem, Fragments, Veronica.',
    accent: 'coral',
    variant: 'trailer',
    subtitle: 'Requiem DLC’si, Fragments ve Veronica; Capcom’dan tam paket.',
    body: 'Resident Evil Requiem: Echoes of Spencer DLC’si 19 Mart 2027’de çıkıyor. Resident Evil Fragments adlı animasyon antolojisi 2027’de geliyor. Resident Evil Veronica, sonbahar 2027 penceresiyle yeni bir hikâye fragmanı aldı. Ayrıca Resident Evil filmi Best Adaptation ödülünü kazandı.',
    why: 'Capcom, oyun + DLC + anime + film ile seriyi tek gecede bir franchise şovuna çevirdi. Requiem Best Narrative’de yarışıyor; Veronica ise Most Anticipated listesinde. Resident Evil, 2026’nın en geniş transmedya hamlesi.',
    prompts: [
      'Transmedya stratejisi oyunun önüne mi geçiyor?',
      'Requiem DLC’si ana hikâyeyi tamamlıyor mu?',
      'Veronica remake’i hangi beklentiyi taşıyor?',
    ],
    notes: [
      'Requiem: Echoes of Spencer, 19 Mart 2027’de çıkacak; Umbrella’nın kurucusunu avladığınız bir “prelude”.',
      'Resident Evil Fragments, her bölümü farklı bir animasyon stüdyosundan gelen antoloji; 2027.',
      'Resident Evil Veronica, sonbahar 2027; Claire ve Chris Redfield’ın zombi salgınıyla mücadelesi.',
      'Resident Evil filmi (Zach Cregger) Best Adaptation’ı kazandı. Capcom’un sinema tarafı da gecede ödül aldı.',
      'Geçiş: “Şimdi ana hikâye kategorisine geçelim...”',
    ],
    transition: 'Şimdi ana hikâye kategorisine geçelim...',
  },
  {
    type: 'category',
    id: 'narrative',
    no: '14',
    order: '08',
    start: '00:58',
    duration: 5,
    kicker: 'KATEGORİ',
    title: 'Best Narrative',
    accent: 'coral',
    description: 'Hikâye anlatımı ve anlatı gelişiminde olağanüstü başarı.',
    winner: { title: 'Grand Theft Auto VI', studio: 'Rockstar Games' },
    nominees: [
      { title: '007 First Light', studio: 'IO Interactive' },
      { title: 'The Blood of Dawnwalker', studio: 'Rebel Wolves / Bandai Namco' },
      { title: 'Control Resonant', studio: 'Remedy / Annapurna' },
      { title: 'Grand Theft Auto VI', studio: 'Rockstar Games' },
      { title: 'Resident Evil Requiem', studio: 'Capcom' },
    ],
    why: 'GTA VI, Jason ve Lucia’nın Leonida’daki hikâyesini serinin en kişisel anlatısına çeviriyor. Çift protagonist yapısı, ilişki sistemleri ve Manni L. Perez’in Lucia performansı jüriyi ikna etti. Ancak açılıştaki final mission montajı, anlatının kendisi kadar törenin spoiler politikasını da tartıştırdı.',
    prompts: [
      'GTA VI’nın hikâyesi gameplay’e hizmet ediyor mu?',
      'Lucia/Jason ilişkisi seriyi değiştiriyor mu?',
      'Spoiler tartışması haklı mı?',
    ],
    notes: [
      'GTA VI, 19 Kasım 2026’da çıktı; bu yılın en büyük lansmanı ve 3,79 milyar dolarlık ilk 24 saat satışı.',
      'Hikâye Jason ve Lucia’nın Leonida’daki suç ortaklığına odaklanıyor; çift protagonist ve ilişki sistemleri seri için yeni.',
      'Manni L. Perez, Lucia performansıyla Best Performance’ı kazandı. Rockstar’ın Roger Clark’tan sonra ikinci oyunculuk ödülü.',
      'Törenin açılış montajı bir final mission klibi gösterdi; sosyal medyada spoiler tepkisi büyüdü. Bu, anlatı tartışmasının gölgesi.',
      'Spoiler vermeyin: oyunun sonunu, karakter kaderlerini veya final mission’ı anlatmayın.',
      'Geçiş: “Hikâyeden yönetime geçelim...”',
    ],
    transition: 'Hikâyeden yönetime geçelim...',
  },
  {
    type: 'category',
    id: 'game-direction',
    no: '15',
    order: '09',
    start: '01:03',
    duration: 5,
    kicker: 'KATEGORİ',
    title: 'Best Game Direction',
    accent: 'blue',
    description:
      'Oyun yönetimi ve tasarımında vizyon, yenilik ve tutarlılık.',
    winner: {
      title: 'Grand Theft Auto VI',
      studio: 'Rockstar Games',
      credit: 'Yönetmen: Rob Nelson',
    },
    nominees: [
      {
        title: 'Control Resonant',
        studio: 'Remedy / Annapurna',
        credit: 'Yönetmen: Mikael Kasurinen',
      },
      {
        title: 'Grand Theft Auto VI',
        studio: 'Rockstar Games',
        credit: 'Yönetmen: Rob Nelson',
      },
      {
        title: 'Phantom Blade Zero',
        studio: 'S-GAME',
        credit: 'Yönetmen: Soulframe Liang',
      },
      {
        title: 'Pragmata',
        studio: 'Capcom',
        credit: 'Yönetmen: Yonghee Cho',
      },
      {
        title: 'Resident Evil Requiem',
        studio: 'Capcom',
        credit: 'Yönetmen: Koshi Nakanishi',
      },
    ],
    why: 'Rockstar, GTA VI’da ölçek ile detayı aynı yönetim altında birleştirdi. Şehir simülasyonu, anlatı ve sistemler birbirini besliyor. Bu, Rockstar’ın ilk Best Game Direction ödülü ve ilk GOTY’siyle aynı gecede geldi. Jüri, “daha büyük” olanı değil, “daha tutarlı” olanı ödüllendirdi.',
    prompts: [
      'Yönetim ödülü stüdyoya mı, oyuna mı verilir?',
      'Rockstar’ın ölçeği taklit edilebilir mi?',
      'Control Resonant ve Phantom Blade Zero’nun yönetmenlik iddiası neydi?',
    ],
    notes: [
      'GTA VI, Rockstar’ın ilk GOTY’si ve ilk Best Game Direction ödülü. 2018’de RDR2, GOTY’yi God of War’a kaptırmıştı.',
      'Oyun, 9 adaylıkta 8 ödül aldı. Yönetim kategorisi, teknik ölçek ile anlatıyı birleştiren prodüksiyona verildi.',
      'Control Resonant (Remedy), Phantom Blade Zero (S-GAME), Pragmata ve Resident Evil Requiem (Capcom) adaylardı.',
      'Konuşma notu: “Yönetim”i sadece bütçeyle açıklamayın; sistem tasarımı, tempo ve tutarlılık üzerinden gidin.',
      'Geçiş: “Ve şimdi, gecenin son duyuru duvarı...”',
    ],
    transition: 'Ve şimdi, gecenin son duyuru duvarı...',
  },
  {
    type: 'wall',
    id: 'duyurular',
    no: '16',
    order: 'AN 04',
    start: '01:08',
    duration: 4,
    kicker: 'AN',
    title: 'Gecede ne duyuruldu?',
    accent: 'gold',
    intro:
      'KOTOR’dan Persona 6’ya, Injustice 3’ten Ace Attorney’ye: tek slayta sığdıramayacağımız ama konuşmadan geçemeyeceğimiz duyurular.',
    items: [
      {
        title: 'Star Wars: Knights of the Old Republic',
        kind: 'REMAKE',
        detail:
          'Sızıntıdan saatler sonra resmen geldi. Protagonist artık seslendiriliyor; dövüş sistemi yenilendi.',
        meta: '2027 · Switch 2 / PS5 / PC / Xbox Series X',
        accent: 'gold',
      },
      {
        title: 'Injustice 3',
        kind: 'YENİ OYUN',
        detail:
          'NetherRealm’den. Batwoman, Beast Boy, Static, Plastic Man, Killer Croc ve Constantine kadroda.',
        meta: '27 Nisan 2027',
        accent: 'coral',
      },
      {
        title: 'Persona 6',
        kind: 'TEASER',
        detail:
          'Yeni teaser’da protagonist bir yansımada göründü. 30. yıl konseri geceye damga vurdu.',
        meta: 'Tarih yok',
        accent: 'violet',
      },
      {
        title: 'Armored Core: Prisoner’s Vigil',
        kind: 'YENİ OYUN',
        detail:
          'FromSoftware’in yeni Armored Core’u. Seride ilk kez cross-play var; dev mech’ler ve klasik AC’ler.',
        meta: 'Tarih yok',
        accent: 'cyan',
      },
      {
        title: 'The Duskbloods',
        kind: 'TARİH',
        detail:
          'FromSoftware’in Switch 2’ye özel çok oyunculu oyunu. Kanlı, kriptik ve sonunda tarihli.',
        meta: '18 Mart 2027',
        accent: 'mint',
      },
      {
        title: 'Ace Attorney: Next Chapter',
        kind: 'YENİ OYUN',
        detail:
          'Gecenin “one more thing”i. Capcom’dan yeni Phoenix Wright; Switch 2, PS5, PC ve Xbox Series X.',
        meta: 'Tarih yok',
        accent: 'orange',
      },
      {
        title: 'The Simpsons: Hit & Run',
        kind: 'REMASTER',
        detail:
          'İptal söylentilerine rağmen gerçek oldu. Fragman Keighley’e göndermelerle doluydu.',
        meta: 'Yaz 2027',
        accent: 'gold',
      },
      {
        title: 'Spyro: A Realm Beyond',
        kind: 'YENİ OYUN',
        detail:
          '18 yıl sonra ilk orijinal Spyro macerası. Açık dünya, uçarak keşif ve yeni biyomlar.',
        meta: '2 Nisan 2027',
        accent: 'violet',
      },
      {
        title: 'It Takes Another Two',
        kind: 'YENİ OYUN',
        detail:
          'Hazelight’tan It Takes Two devamı. Cody ve kızı Rose’un hikâyesi; yine iki kişilik.',
        meta: '2028',
        accent: 'coral',
      },
      {
        title: 'Tomb Raider: Legacy of Atlantis',
        kind: 'REMAKE',
        detail:
          'İlk Tomb Raider’ın yeniden yorumu. Croft Manor’da geçen yeni bir çerçeve hikâye var.',
        meta: 'Tarih yok',
        accent: 'mint',
      },
      {
        title: 'Final Fantasy VII Revelation',
        kind: 'TARİH',
        detail:
          'Üçlemenin finali. Yeni fragman Sephiroth ve açık dünyayı gösterdi; Tifa, Honkai Star Rail’e de geliyor.',
        meta: '8 Nisan 2027',
        accent: 'cyan',
      },
      {
        title: 'Kingdom Hearts 4',
        kind: 'FRAGMAN',
        detail:
          'Zootopia ve Haunted Mansion dünyaları doğrulandı. Sora’nın yolculuğu 2027 sonunda sürüyor.',
        meta: '2027 sonu',
        accent: 'blue',
      },
    ],
    note: 'KOTOR remake’i ve Injustice 3, gösteriden önce sızdı. Yine de geceye damga vurdular. Sızıntı kültürü artık duyuruların bir parçası: heyecanı öldürüyor mu, yoksa beklentiyi mi büyütüyor?',
    prompts: [
      'Sızıntılar heyecanı öldürüyor mu?',
      'Hangi duyuru en çok konuşuldu?',
      'Remake/remaster dalgası yaratıcılığı besliyor mu?',
    ],
    notes: [
      'BioShock ve The Witcher 4 ayrı “AN” bölümlerinde; bu duvarda diğer duyurular var.',
      'KOTOR remake’i ve Injustice 3 sızdı; Persona 6 teaser’ı çok kısaydı; Ace Attorney ise “one more thing” olarak GOTY’den hemen önce geldi.',
      'FromSoftware gecesi: Armored Core: Prisoner’s Vigil (cross-play) + The Duskbloods (18 Mart 2027).',
      'Remake/remaster dalgası: KOTOR, Tomb Raider, Simpsons, BioShock, Resident Evil Veronica. Orijinal IP’ler: Armored Core, Persona 6, Ace Attorney, Spyro.',
      'Geçiş: “Ve şimdi, gecenin finali...”',
    ],
  },
  {
    type: 'category',
    id: 'goty',
    no: '17',
    order: '10',
    start: '01:12',
    duration: 7,
    kicker: 'KATEGORİ',
    title: 'Game of the Year',
    accent: 'gold',
    description:
      'Yılın tüm yaratıcı ve teknik alanlarında en iyi deneyimi sunan oyun.',
    winner: { title: 'Grand Theft Auto VI', studio: 'Rockstar Games' },
    nominees: [
      { title: '007 First Light', studio: 'IO Interactive' },
      { title: 'Control Resonant', studio: 'Remedy / Annapurna' },
      { title: 'Grand Theft Auto VI', studio: 'Rockstar Games' },
      { title: 'Phantom Blade Zero', studio: 'S-GAME' },
      { title: 'Resident Evil Requiem', studio: 'Capcom' },
      {
        title: 'The Legend of Zelda: Ocarina of Time',
        studio: 'Nintendo',
      },
    ],
    why: 'GTA VI, 9 adaylıkta 8 ödül alarak The Game Awards tarihinin en çok ödül kazanan oyunlarından biri oldu. Rockstar’ın ilk GOTY’si; kariyer toplamında 10 TGA ödülü. 3,79 milyar dolarlık ilk 24 saat satışı ve 19 Kasım çıkışıyla yılın kültürel olayı. Tek kaybı Best Art Direction’dı.',
    prompts: [
      'Bir ayda GOTY: hak edilmiş mi, kaçınılmaz mı?',
      'GTA VI endüstriyi nasıl etkiler?',
      'Zelda’nın sanat zaferi geceyi nasıl dengeledi?',
    ],
    notes: [
      'GTA VI, 9 adaylıkta 8 ödül aldı: GOTY, Game Direction, Narrative, Action/Adventure, Performance, Score & Music, Audio Design, Players’ Voice. Tek kayıp: Art Direction.',
      'Rockstar’ın ilk GOTY’si. 2018’de RDR2, God of War’a kaybetmişti. GTA VI’nın kariyer toplamı 10 TGA ödülü (2024 ve 2025 Most Anticipated dahil).',
      'İlk 24 saatte 3,79 milyar dolar; 19 Kasım 2026 çıkışı. TGA 2026’nın en çok aday gösterilen oyunu.',
      'Clair Obscur: Expedition 33, geçen yıl 9 ödülle rekor kırmıştı. GTA VI 8 ödülle ikinci sırada; tek gecede en çok ödül rekorunu egale edemedi.',
      'Kapanış cümlesi: “GTA VI kazandı; ama gece sadece GTA VI değildi. Big Walk, Zelda ve Capcom da kendi hikâyelerini yazdı.”',
    ],
    transition:
      'GTA VI kazandı. Şimdi sosyal medyada gece nasıl kapandı, ona bakalım...',
  },
  {
    type: 'moment',
    id: 'social-reactions',
    no: '18',
    order: 'AN 05',
    start: '01:19',
    duration: 3,
    kicker: 'AN',
    title: 'GTA VI: 8 ödül, ikiye bölünen oyuncular.',
    accent: 'coral',
    variant: 'social',
    body: 'GTA VI, 9 adaylıkta 8 ödül aldı; Rockstar’ın ilk GOTY’si. Sosyal medyada bir kesim “on yılın oyunu” ve “tarih yazdı” derken, bir kesim “bir ayda GOTY olur mu?” ve “ödüller satın alındı” eleştirileri yaptı. Açılıştaki final mission montajı da spoiler tartışmasını büyüttü.',
    why: 'Ödül tartışması artık oyunun kendisi kadar büyük. Geceyi kapatmadan önce sosyal medyadaki iki kampı ve ödül kültürünü konuşuyoruz.',
    camps: [
      {
        label: '“Tarih yazdı.”',
        items: [
          'GTA VI, 9 adaylıkta 8 ödül aldı; Rockstar’ın ilk GOTY’si.',
          '“On yılın oyunu”, “GAME OF THE DECADE” gibi yorumlar öne çıktı.',
          'Oyuncular, Lucia ve Jason’ın hikâyesini savundu.',
        ],
      },
      {
        label: '“Bu bir ödül şovu değil.”',
        items: [
          '“Bir aylık oyun nasıl GOTY olur?” sorusu tekrar gündeme geldi.',
          '“Rockstar checkbook” ve “satın alınmış ödüller” eleştirileri dolaştı.',
          'Açılıştaki final mission spoiler’ı tepkileri büyüttü.',
        ],
      },
    ],
    prompts: [
      'GTA VI’nın zaferi sürpriz miydi, kaçınılmaz mı?',
      'Ödül törenleri büyük yayıncılara karşı adil mi?',
      'Spoiler montajı kimin hatasıydı?',
    ],
    notes: [
      'Sosyal medyada öne çıkan iki kamp: “GAME OF THE DECADE” / “tarih yazdı” ve “Rockstar checkbook” / “bir aylık oyun nasıl GOTY olur?”.',
      'Açılış montajındaki final mission klibi, “I’m livid” gibi tepkilerle spoiler tartışması başlattı. TGA tarafından bir özür gelmedi.',
      'Big Walk konuşması, gece boyunca en güçlü an olarak kaldı; 25 saniyelik alkış sosyal medyada da dolaştı.',
      'Kapanış için: “Sizce GTA VI hak etti mi?” sorusunu sohbete bırakın; yayını bu soruyla kapatın.',
    ],
  },
  {
    type: 'closing',
    id: 'kapanis',
    no: '19',
    start: '01:22',
    duration: 4,
    kicker: 'KAPANIŞ',
    title: 'Kapanış',
    accent: 'gold',
  },
]

export const segments = rawSegments.filter(
  (segment) => segment.id !== 'resident-evil',
)

export const sources = [
  {
    label: 'The Game Awards 2026: resmi site',
    href: 'https://thegameawards.com/',
  },
  {
    label: 'NPR: 2026 kazananları ve adayları',
    href: 'https://www.npr.org/2026/12/10/g-s1-158848/game-awards-2026-winners-nominees',
  },
  {
    label: 'VGC: kazananlar listesi',
    href: 'https://www.videogameschronicle.com/news/the-game-awards-2026-complete-list-of-winners-as-gta-6-wins-game-of-the-year-and-7-more-awards/',
  },
  {
    label: 'Polygon: tüm kazananlar',
    href: 'https://www.polygon.com/the-game-awards-2026-all-winners/',
  },
  {
    label: 'PC Gamer: Big Walk konuşması',
    href: 'https://www.pcgamer.com/games/puzzle/big-walk-developer-sounds-off-at-the-game-awards-free-palestine-cancel-your-game-pass-subscription-boycott-xbox-games/',
  },
  {
    label: 'The Verge: gece ve konuşma',
    href: 'https://www.theverge.com/news/1054482/big-walk-developer-says-free-palestine-and-calls-for-xbox-boycott-at-the-game-awards',
  },
  {
    label: 'Variety: GTA VI rekoru',
    href: 'https://variety.com/2026/gaming/awards/gta-6-game-of-the-year-game-awards-2026-all-time-record-1236972111/',
  },
  {
    label: 'Nintendo: Ocarina of Time remake',
    href: 'https://www.nintendo.com/us/whatsnew/its-time-experience-the-legend-of-zelda-ocarina-of-time-reborn-exclusively-for-nintendo-switch-2/',
  },
]
