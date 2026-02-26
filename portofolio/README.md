# 📂 FOLDER PORTOFOLIO — BORN A-GAIN

Folder ini berisi semua video portofolio yang ditampilkan di website.

---

## 📁 STRUKTUR FOLDER

```
portofolio/
├── BUMPER EVENT/            → Taruh video bumper event di sini
├── IKLAN DIGITAL BILLBOARD/ → Taruh video iklan billboard di sini
├── LOOP VIDEOTRONE EVENT/   → Taruh video loop videotron di sini
├── OPENING EVENT/           → Taruh video opening event di sini
├── PUBLIKASI SOSMED/        → Taruh video publikasi sosmed di sini
└── VIDEO EDITING/           → Taruh video editing & dokumentasi di sini
```

---

## ✅ CARA CEPAT MENAMBAHKAN VIDEO

### 1. Salin file `.mp4` ke folder yang sesuai
### 2. Buka `index.html` dan tambahkan kode berikut (sesuaikan nama file & judul):

**Contoh untuk BUMPER EVENT:**
```html
<div class="portfolio-item" data-category="bumper" data-video="portofolio/BUMPER EVENT/NAMA FILE.mp4" data-title="Judul Video">
  <div class="portfolio-thumb t-bumper">
    <span class="pf-cat-badge">Bumper Event</span>
    <div class="pf-play-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg></div>
    <div class="portfolio-overlay"><div class="portfolio-info"><h4>Judul Video</h4><p>Bumper Event</p></div></div>
  </div>
</div>
```

> 📖 Untuk panduan lengkap, baca file **`PANDUAN_PORTOFOLIO.md`** di folder utama project.

---

## ⚠️ PENTING
- Gunakan format **`.mp4`**
- Nama file harus **sama persis** dengan yang ditulis di `index.html`
- Usahakan ukuran file **di bawah 50MB**
