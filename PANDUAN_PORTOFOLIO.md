# 📁 PANDUAN MENAMBAHKAN VIDEO PORTOFOLIO
## BORN A-GAIN — Motion Graphic Studio

---

## 📂 STRUKTUR FOLDER PORTOFOLIO

```
portofolio/
├── BUMPER EVENT/           → Video bumper untuk acara/event
├── IKLAN DIGITAL BILLBOARD/→ Video iklan videotron/billboard
├── LOOP VIDEOTRONE EVENT/  → Video loop untuk videotron event
├── OPENING EVENT/          → Video opening/launching acara
├── PUBLIKASI SOSMED/       → Video publikasi media sosial
├── VIDEO EDITING/          → Video editing & dokumentasi
└── [KATEGORI BARU]/        → Buat folder baru jika perlu kategori lain
```

---

## ✅ CARA MENAMBAHKAN VIDEO BARU

### LANGKAH 1 — Salin File Video
Masukkan file video `.mp4` ke dalam folder kategori yang sesuai.

**Contoh:**
```
portofolio/BUMPER EVENT/NAMA VIDEO BARU.mp4
```

> ⚠️ **Tips Penamaan File:**
> - Gunakan HURUF KAPITAL untuk nama file
> - Hindari karakter spesial selain spasi dan tanda kurung
> - Format yang disarankan: `NAMA PROYEK TAHUN.mp4`
> - Contoh: `BUMPER WISUDA UNAIR 2025.mp4`

---

### LANGKAH 2 — Tambahkan Kode HTML di `index.html`

Buka file `index.html`, cari bagian komentar kategori yang sesuai, lalu **copy-paste** template di bawah ini:

---

#### 🔴 Template untuk **BUMPER EVENT**
```html
<div class="portfolio-item" data-category="bumper" data-video="portofolio/BUMPER EVENT/NAMA FILE.mp4" data-title="Judul Video">
  <div class="portfolio-thumb t-bumper">
    <span class="pf-cat-badge">Bumper Event</span>
    <div class="pf-play-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg></div>
    <div class="portfolio-overlay"><div class="portfolio-info"><h4>Judul Video</h4><p>Bumper Event</p></div></div>
  </div>
</div>
```

---

#### 🟠 Template untuk **LOOP VIDEOTRON EVENT**
```html
<div class="portfolio-item" data-category="loop" data-video="portofolio/LOOP VIDEOTRONE EVENT/NAMA FILE.mp4" data-title="Judul Video">
  <div class="portfolio-thumb t-loop">
    <span class="pf-cat-badge">Loop Videotron</span>
    <div class="pf-play-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg></div>
    <div class="portfolio-overlay"><div class="portfolio-info"><h4>Judul Video</h4><p>Loop Videotron Event</p></div></div>
  </div>
</div>
```

---

#### 🟡 Template untuk **OPENING EVENT**
```html
<div class="portfolio-item" data-category="opening" data-video="portofolio/OPENING EVENT/NAMA FILE.mp4" data-title="Judul Video">
  <div class="portfolio-thumb t-opening">
    <span class="pf-cat-badge">Opening Event</span>
    <div class="pf-play-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg></div>
    <div class="portfolio-overlay"><div class="portfolio-info"><h4>Judul Video</h4><p>Opening Event</p></div></div>
  </div>
</div>
```

---

#### 🟢 Template untuk **PUBLIKASI SOSMED**
```html
<div class="portfolio-item" data-category="sosmed" data-video="portofolio/PUBLIKASI SOSMED/NAMA FILE.mp4" data-title="Judul Video">
  <div class="portfolio-thumb t-sosmed">
    <span class="pf-cat-badge">Publikasi Sosmed</span>
    <div class="pf-play-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg></div>
    <div class="portfolio-overlay"><div class="portfolio-info"><h4>Judul Video</h4><p>Publikasi Sosmed</p></div></div>
  </div>
</div>
```

---

#### 🔵 Template untuk **VIDEO EDITING**
```html
<div class="portfolio-item" data-category="editing" data-video="portofolio/VIDEO EDITING/NAMA FILE.mp4" data-title="Judul Video">
  <div class="portfolio-thumb t-editing">
    <span class="pf-cat-badge">Video Editing</span>
    <div class="pf-play-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg></div>
    <div class="portfolio-overlay"><div class="portfolio-info"><h4>Judul Video</h4><p>Video Editing</p></div></div>
  </div>
</div>
```

---

#### 🟣 Template untuk **IKLAN DIGITAL BILLBOARD**
```html
<div class="portfolio-item" data-category="billboard" data-video="portofolio/IKLAN DIGITAL BILLBOARD/NAMA FILE.mp4" data-title="Judul Video">
  <div class="portfolio-thumb t-billboard">
    <span class="pf-cat-badge">Iklan Billboard</span>
    <div class="pf-play-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg></div>
    <div class="portfolio-overlay"><div class="portfolio-info"><h4>Judul Video</h4><p>Iklan Digital Billboard</p></div></div>
  </div>
</div>
```

---

## ➕ CARA MENAMBAHKAN KATEGORI BARU

Jika Anda ingin menambahkan kategori baru (misalnya: **"Motion Graphic"**), ikuti langkah berikut:

### Langkah 1 — Buat Folder Baru
```
portofolio/MOTION GRAPHIC/
```

### Langkah 2 — Tambahkan Tombol Filter di `index.html`
Cari bagian `<!-- FILTER -->` di `index.html`, lalu tambahkan tombol baru:
```html
<button class="filter-btn" data-filter="motion">Motion Graphic</button>
```

### Langkah 3 — Tambahkan Item Portfolio
Gunakan template berikut (ganti `motion` dan `t-motion` sesuai nama kategori):
```html
<div class="portfolio-item" data-category="motion" data-video="portofolio/MOTION GRAPHIC/NAMA FILE.mp4" data-title="Judul Video">
  <div class="portfolio-thumb t-bumper">
    <span class="pf-cat-badge">Motion Graphic</span>
    <div class="pf-play-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg></div>
    <div class="portfolio-overlay"><div class="portfolio-info"><h4>Judul Video</h4><p>Motion Graphic</p></div></div>
  </div>
</div>
```

> 💡 Untuk warna thumbnail kategori baru, Anda bisa menggunakan salah satu class yang sudah ada:
> `t-bumper` | `t-loop` | `t-opening` | `t-sosmed` | `t-editing` | `t-billboard`

---

## 📍 LOKASI PENAMBAHAN KODE DI `index.html`

Cari komentar berikut di dalam file `index.html` untuk menemukan tempat yang tepat:

| Kategori              | Cari Komentar di index.html              |
|-----------------------|------------------------------------------|
| Bumper Event          | `<!-- ===== BUMPER EVENT =====`          |
| Iklan Billboard       | `<!-- ===== IKLAN DIGITAL BILLBOARD =====` |
| Loop Videotron        | `<!-- ===== LOOP VIDEOTRON EVENT =====`  |
| Opening Event         | `<!-- ===== OPENING EVENT =====`         |
| Publikasi Sosmed      | `<!-- ===== PUBLIKASI SOSMED =====`      |
| Video Editing         | `<!-- ===== VIDEO EDITING =====`         |

Tambahkan kode HTML **setelah** item terakhir di dalam kategori tersebut.

---

## ⚠️ CATATAN PENTING

1. **Format video yang didukung:** `.mp4` (direkomendasikan), `.webm`, `.ogg`
2. **Ukuran file:** Usahakan di bawah **50MB** per video agar website tidak lambat
3. **Nama file:** Pastikan nama file di HTML **sama persis** dengan nama file di folder (termasuk spasi dan huruf kapital)
4. **Path video:** Selalu mulai dengan `portofolio/NAMA FOLDER/NAMA FILE.mp4`
5. **Test:** Setelah menambahkan, buka `index.html` di browser untuk memastikan video bisa diputar

---

## 🗂️ DAFTAR KATEGORI & FILTER

| Nama Kategori          | Nilai `data-category` | Nilai `data-filter` |
|------------------------|-----------------------|---------------------|
| Bumper Event           | `bumper`              | `bumper`            |
| Loop Videotron Event   | `loop`                | `loop`              |
| Opening Event          | `opening`             | `opening`           |
| Publikasi Sosmed       | `sosmed`              | `sosmed`            |
| Video Editing          | `editing`             | `editing`           |
| Iklan Digital Billboard| `billboard`           | `billboard`         |

---

*Panduan ini dibuat untuk memudahkan pengelolaan portofolio BORN A-GAIN.*
*Jika ada pertanyaan, hubungi: gbusro@gmail.com | WA: 089666384206*
