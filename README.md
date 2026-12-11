# Game Awards 2026 · Türkiye Değerlendirmesi

IGG Türkiye’nin The Game Awards 2026 canlı yayını için hazırlanmış, yayın sırasında ekrana yansıtılan tam ekran sunum destesi.

**Canlı:** https://2xafa.github.io/igg-tr-game-awards-2026/

![Game Awards 2026 Türkiye Değerlendirmesi](public/og.png)

## Ne var?

- 10 kategori: GOTY, Best Game Direction, Best Narrative, Best Art Direction, Games for Impact, Best Community Support, Best Independent Game, Best Debut Indie Game, Best Mobile Game, Best Multiplayer.
- 5 önemli an: **Indie sahnesi**, Big Walk konuşması, The Witcher 4 / Lady Gaga, duyuru duvarı ve sosyal medyadaki GTA VI tartışması. BioShock: Memento Mori, duyuru duvarında öne çıkan kart.
- 18 slayt. Süre etiketi yok; yalnızca slayt sayacı var.
- Indie sahnesinde 7 duyuru: Besiege Together, The Fall of Sil Myrrha, Veera, Ovates of the Wheel, Windblown 1.0, Nautus ve TankRat.
- Kazananlar doğrudan açık. Kazanan kartlarında ve aday listelerinde gerçek oyun kapakları / bannerları kullanılıyor.
- Best Game Direction’da yönetmenler, Best Art Direction’da sanat yönetmenleri yer alıyor.
- Her slayt 16:9 sunum ekranına tam sığacak şekilde tasarlandı; sayfa kaydırma yok, slaytlar arasında ok tuşlarıyla geçiliyor.
- İzleyici ekranında komut/buton yok. Sunucu paneli (`N`), akış (`R`) ve kontroller (`H`) varsayılan olarak kapalı.
- Kapanış slaytı, programın tamamını kategori ve an düğümleriyle gösteren bir özet şeması.

## Tasarım

Tasarım dili, `assets/IGG_Shapes.pdf` içindeki geometrik IGG şekilleri ve The Game Awards’ın altın / siyah / geometrik çerçeve dilinden türetildi. Giriş slaytında resmi The Game Awards 2026 ana görseli kullanılıyor. Oyun görselleri; Steam, Nintendo ve Rockstar’ın resmi sayfalarından alındı.

- Renkler: `#0A1430` ink, `#FFEEBE` krem, `#D9A441` altın; IGG paletinden cyan, mint, coral, violet ve yellow.
- Tipografi: Archivo Black + Archivo Variable; alıntılar için sistem serif; etiketler için monospace.
- Gradyan, blur, glassmorphism ve otomatik oynayan animasyon yok.
- İngilizce başlıklarda zorunlu büyük harf dönüşümü kullanılmıyor; `i → İ` sorunu oluşmuyor.

## Geliştirme

```bash
npm install
npm run dev
```

Yerel: http://localhost:5173

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Klavye kısayolları

| Tuş | İşlev |
| --- | --- |
| `←` / `→` | Önceki / sonraki slayt |
| `PageUp` / `PageDown` | Önceki / sonraki slayt |
| `Home` / `End` | İlk / son slayt |
| `R` | Sunum akışı |
| `N` | Sunucu notları |
| `H` | Sunum kontrolleri |
| `F` | Tam ekran |
| `Esc` | Açık paneli kapat |

## Yayın notları

- Sunucu paneli ve kontroller izleyici ekranında görünmemesi için varsayılan olarak kapalıdır. Notları ikinci bir ekranda veya yayın öncesi kullanın.
- Oyun görselleri yalnızca editoryal değerlendirme amacıyla kullanılmıştır; hakları ilgili oyun şirketlerine aittir.

## Yayın

Site GitHub Pages’te yayınlanır.

- Canlı: https://2xafa.github.io/igg-tr-game-awards-2026/
- Kaynak: `main`
- Yayın çıktısı: `gh-pages` (Vite build)
- Vite `base`: `/igg-tr-game-awards-2026/` (repo adıyla eşleşir)

Farklı bir repo adı veya custom domain kullanılırsa `vite.config.ts` içindeki `base` güncellenmelidir.

## İçerik kaynakları

- The Game Awards 2026 resmi site ve nominee/kazanan sayfaları
- NPR, VGC, Polygon, Variety, NBC News, PC Gamer, The Verge, Deadline
- Nintendo, Pearl Abyss, Big Walk ve Orbitals basın sayfaları
- Steam ve Rockstar resmi görsel arşivleri

Kazananlar 10 Aralık 2026 gecesi itibarıyla doğrulandı. Bu site IGG Türkiye’nin bağımsız yayın değerlendirmesidir; The Game Awards ile resmi bir bağlantısı yoktur. Oyun adları ve markalar ilgili sahiplerine aittir.
