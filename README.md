# Game Awards 2026 · Türkiye Değerlendirmesi

IGG Türkiye’nin The Game Awards 2026 canlı yayını için hazırlanan tam ekran sunum destesi. Geceyi 10 kategori ve 5 önemli an üzerinden değerlendirir; kazananları, duyuruları ve indie sahnesini tek bir akışta bir araya getirir.

**Canlı yayın:** https://2xafa.github.io/igg-tr-game-awards-2026/

![Game Awards 2026 Türkiye Değerlendirmesi](public/og.png)

## İçerik

- 10 kategori: GOTY, Best Game Direction, Best Narrative, Best Art Direction, Games for Impact, Best Community Support, Best Independent Game, Best Debut Indie Game, Best Mobile Game, Best Multiplayer.
- 5 önemli an: Indie sahnesi, Big Walk konuşması, The Witcher 4 / Lady Gaga, duyuru duvarı ve sosyal medyadaki GTA VI tartışması.
- BioShock: Memento Mori, duyuru duvarının öne çıkan kartı.
- Indie sahnesinde 7 duyuru: Besiege Together, The Fall of Sil Myrrha, Veera, Ovates of the Wheel, Windblown 1.0, Nautus ve TankRat. Her kartta ekip, yayıncı, platform ve çıkış bilgisi yer alıyor.
- Kazananlar doğrudan açık. Kazanan ve aday görsellerinde gerçek oyun kapakları / bannerları kullanılıyor.
- Best Game Direction’da yönetmenler, Best Art Direction’da sanat yönetmenleri yer alıyor.
- 18 slayt; her biri 16:9 sunum ekranına tam sığacak şekilde tasarlandı. Kaydırma yok, slaytlar ok tuşlarıyla ilerliyor.
- İzleyici ekranında sunucu paneli, notlar ve kontroller yok; üstte kanal bilgisi ve sağ üstte slayt sayacı görünüyor.
- Kapanış slaytı, programın tamamını kategori ve an düğümleriyle gösteren bir özet şeması.

## Tasarım

Tasarım dili, `assets/IGG_Shapes.pdf` içindeki geometrik IGG şekilleri ve The Game Awards’ın altın / siyah / geometrik çerçeve dilinden türetildi. Giriş slaytında resmi The Game Awards 2026 ana görseli kullanılıyor. Oyun görselleri; Steam, Nintendo, Rockstar ve Yacht Club Games’in resmi sayfalarından alındı.

- Renkler: `#0A1430` ink, `#FFEEBE` krem, `#D9A441` altın; IGG paletinden cyan, mint, coral, violet ve yellow.
- Tipografi: Archivo Black + Archivo Variable; alıntılar için sistem serif; etiketler için monospace.
- Gradyan, blur, glassmorphism ve otomatik oynayan animasyon yok.
- İngilizce başlıklarda zorunlu büyük harf dönüşümü kullanılmıyor; `i → İ` sorunu oluşmuyor.

## Yayın

Site GitHub Pages’te yayınlanır. Kaynak `main`; aktif yayın çıktısı `gh-pages` dalındaki Vite build’idir. Vite `base` değeri repo adıyla eşleşir: `/igg-tr-game-awards-2026/`.

## Kaynaklar

- The Game Awards 2026 resmi site ve nominee/kazanan sayfaları
- NPR, VGC, Polygon, Variety, NBC News, PC Gamer, The Verge, Deadline
- Nintendo, Pearl Abyss, Big Walk ve Orbitals basın sayfaları
- Steam, Rockstar ve Yacht Club Games resmi görsel arşivleri

Kazananlar 10 Aralık 2026 gecesi itibarıyla doğrulandı. Bu site IGG Türkiye’nin bağımsız yayın değerlendirmesidir; The Game Awards ile resmi bir bağlantısı yoktur. Oyun adları ve markalar ilgili sahiplerine aittir.
