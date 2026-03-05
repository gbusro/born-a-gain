# TODO — Replace Videos with YouTube Embeds

## Steps

- [x] Analyze files and create plan
- [x] Update `index.html`:
  - [x] Replace `data-video` → `data-youtube` for 20 items with YouTube links
  - [x] Remove portfolio items without YouTube links
  - [x] Update event highlight items (data-youtube + remove items without links)
  - [x] Update event highlight counts (KSF→1, KKM→7, FIN FEST→3, FESYAR→2)
  - [x] Replace `<video id="modalVideo">` with `<iframe id="modalYoutubeFrame">`
- [x] Update `js/main.js`:
  - [x] Remove portfolio lazy-video IntersectionObserver
  - [x] Add YouTube thumbnail loading (img with hqdefault.jpg)
  - [x] Update modal open/close to use iframe
  - [x] Remove ehcObserver (event highlights video lazy-load)
  - [x] Update buildStageThumb() to use YouTube thumbnails
  - [x] Update all click handlers to read data-youtube
- [x] Update `css/sections.css`:
  - [x] Update modal player styles for iframe
  - [x] Add .pf-thumb-img and .ehc-thumb-img styles
- [ ] Test in browser
  - [x] Smoke test via CLI (syntax + mapping YouTube + struktur data)
  - [ ] Jalankan via local server (bukan `file://`) contoh: `python -m http.server 5500`
  - [ ] Buka `http://localhost:5500` lalu pastikan video YouTube bisa diputar tanpa Error 153
  - [ ] Desktop: buka homepage, pastikan semua section tampil (Intro, Event, Portfolio, Contact)
  - [ ] Desktop: klik filter portfolio (`Semua/Bumper/Loop/Opening/Billboard`) dan pastikan item berubah sesuai kategori
  - [ ] Desktop: klik item portfolio saat filter kategori aktif, pastikan modal YouTube terbuka dan video autoplay
  - [ ] Desktop: tutup modal (tombol X, klik backdrop, tombol Esc), pastikan modal tertutup normal
  - [ ] Desktop: klik item Event Highlights (stage + grid), pastikan semua membuka modal YouTube dengan title/kategori benar
  - [ ] Desktop: toggle light/dark mode, pastikan thumbnail dan modal tetap terlihat normal
  - [ ] Mobile (responsive): buka menu hamburger, pilih kategori portfolio dari menu mobile, pastikan filter berpindah
  - [ ] Mobile (responsive): buka 1 video dari Event + 1 video dari Portfolio, pastikan modal responsive dan bisa ditutup
  - [ ] Mobile (responsive): pastikan scroll tetap normal setelah modal ditutup (body overflow kembali normal)

## Update Sementara — YouTube Portofolio (Sudah Upload)

- ACT FASHION KKM 2024 https://youtu.be/AxS2qSBdNJU
- BUMPER FESYAR 2023 https://youtu.be/wi1CRbyB2CM
- BUMPER FINFEST 2024 https://youtu.be/jRovOjKeTDE
- BUMPER FINFEST UTAMA 2023 https://youtu.be/ld5YcqjZ2qQ
- BUMPER GEBYAR HADIAH 2023 https://youtu.be/KCmRySnmjpE
- BUMPER KKM 2023 https://youtu.be/dzbvWA-tt-M
- BUMPER KKM 2024 https://youtu.be/7lAcF7oLDS0
- BUMPER NARASUMBER KKM 2024 https://youtu.be/Ho4T6ixOPuI
- PUBLIKASI KSF 7 VIDEOTRON OUTDOOR https://youtu.be/jvdpaPAIIL0
- LOOP BAWASLU KABUPATEN KEDIRI 2024 https://youtu.be/Ee79R-r0WDk
- LOOP EXPLORASA 2023 https://youtu.be/-7IiYHpipdE
- LOOP FESYAR 2023 https://youtu.be/ydUV5_tb5wM
- LOOP KKM 2023 https://youtu.be/kB_q_uPCRYs
- LOOP KKM 2024 https://youtu.be/5dVxlx2DqrI
- LOOP UNDIAN LUNAS PBB 2024 https://youtu.be/kNW0Qu7b-WA
- LOOP WISUDA LTE https://youtu.be/Je6W77O8Q-s
- LOOP WISUDA STIKES NGANJUK https://youtu.be/u9B-tY-UKmo
- LOOP WISUDA UNISKA https://youtu.be/Qbq-gL2Zjjw
- BUMPER OPENING FINFEST 2023 https://youtu.be/of2vOXxnWP0
- BUMPER OPENING KKM 2024 https://youtu.be/3b5sW7vxGoA
- BUMPER OPENING PERESMIAN GEDUNG POLDA JATIM https://youtu.be/Tx27NQ-2SRE
- BUMPER OPENING STIKES NGANJUK https://youtu.be/8WOW6ws8z6M
- BUMPER OPENING UNDIAN LUNAS  PBB 2024 https://youtu.be/KPxHKSBMTbg
