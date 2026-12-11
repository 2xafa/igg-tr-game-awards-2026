# Game Awards 2026 · Türkiye Değerlendirmesi

IGG Türkiye’nin The Game Awards 2026 canlı yayını için hazırlanmış, yayın sırasında ekrana yansıtılan interaktif rundown sitesi.

**Canlı:** https://2xafa.github.io/igg-tr-game-awards-2026/

## Ne var?

- 10 kategori: GOTY, Best Game Direction, Best Narrative, Best Art Direction, Games for Impact, Best Community Support, Best Independent Game, Best Debut Indie Game, Best Mobile Game, Best Multiplayer.
- 6 “önemli an”: BioShock duyurusu, Big Walk konuşması, The Witcher 4 / Lady Gaga, Resident Evil paketi, duyuru duvarı ve X’teki GTA VI tartışması.
- 86 dakikalık plan: 19 bölüm, 1:26’da biten akış + 4 dakika buffer.
- Kazananları yayında açmak için “Kazananı göster” paneli ve `W` kısayolu.
- Sunucu notları (`N`), yayın akışı (`R`), kronometre (`T`), tam ekran (`F`).
- Yazdırılabilir rundown: tüm kazananlar ve sunucu notları açık şekilde çıkar.

## Tasarım

Tasarım dili, `assets/IGG_Shapes.pdf` içindeki geometrik IGG şekilleri ve The Game Awards’ın altın / siyah / geometrik çerçeve dilinden türetildi. Oyun kapakları kullanılmadı; her kategori için özgün, düz renkli geometrik bir “game mark” üretildi.

- Renkler: `#0A1430` ink, `#FFEEBE` krem, `#D9A441` altın; IGG paletinden cyan, mint, coral, violet ve yellow.
- Tipografi: Archivo Black + Archivo Variable; zaman kodları için sistem monospace; alıntılar için sistem serif.
- Gradyan, blur, glassmorphism ve otomatik oynayan animasyon yok. Sadece canlı nokta, kazanan perdesi ve anlamlı geçişler var.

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
| `←` / `→` | Önceki / sonraki bölüm |
| `R` | Rundown’ı aç / kapat |
| `N` | Sunucu notlarını aç / kapat |
| `W` | Aktif kategorinin kazananını aç |
| `T` | Kronometreyi başlat / duraklat |
| `F` | Tam ekran |
| `Esc` | Açık paneli kapat |

## Yayın notları

- Kazanan açıklamaları sayfa yenilenince sıfırlanır; yayın boyunca ekranda kalır. `R` menüsünden “Kazananlar” ile sıfırlanabilir.
- Kronometre `localStorage`’da saklanır; sekme kapanıp açılsa bile duvar saatine göre devam eder. `R` menüsünden “Süre” ile sıfırlanır.
- “Yazdır” (tarayıcı yazdırma) tüm kazananları ve notları açar; sunucu için kağıt rundown üretir.

## Yayın

Site GitHub Pages’te yayınlanır.

- Canlı: https://2xafa.github.io/igg-tr-game-awards-2026/
- Kaynak: `main`
- Yayın çıktısı: `gh-pages` (Vite build)
- Vite `base`: `/igg-tr-game-awards-2026/` (repo adıyla eşleşir)
- `.github/workflows/deploy.yml`: otomatik deploy için hazır; `workflow` yetkisi olan bir token ile `main` dalına eklendiğinde push’larda çalışır.

Farklı bir repo adı veya custom domain kullanılırsa `vite.config.ts` içindeki `base` güncellenmelidir.

## İçerik kaynakları

- The Game Awards 2026 resmi site ve nominee/kazanan sayfaları
- NPR, VGC, Polygon, Variety, NBC News, PC Gamer, The Verge, Deadline
- Nintendo, Pearl Abyss, Big Walk ve Orbitals basın sayfaları

Kazananlar 10 Aralık 2026 gecesi itibarıyla doğrulandı. Bu site IGG Türkiye’nin bağımsız yayın değerlendirmesidir; The Game Awards ile resmi bir bağlantısı yoktur. Oyun adları ve markalar ilgili sahiplerine aittir.
