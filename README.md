# 🍜 Mie Ayam Solo Wonogiri Mas Bejo — Landing Page

Landing page statis untuk warung **Mie Ayam Solo Wonogiri Mas Bejo** di Jl. Pabean No. 120, Bintaro, Ampenan, Mataram.

Dibangun dengan **HTML + Tailwind CSS v4 + JavaScript modul** (tanpa framework), cepat, mobile-first, dan siap di-deploy gratis ke Vercel.

[![Live](https://img.shields.io/badge/🌐_Live-mie--ayam--mas--bejo.vercel.app-123b2a)](https://mie-ayam-mas-bejo.vercel.app)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

![Preview halaman](docs/preview-desktop.png)

---

## ✨ Fitur

- **Status Buka / Tutup otomatis** — dihitung dari jam buka di `SCHEDULE`, mendukung shift yang lewat tengah malam (mis. 18.00 → 02.00). Diperbarui tiap menit.
- **Pesan via WhatsApp** — semua tombol pesan membuka `wa.me` dengan pesan yang sudah terisi (termasuk nama menu yang diklik).
- **Tombol Rute & Telepon** — langsung membuka Google Maps directions dan aplikasi telepon.
- **Tabel jam buka** — hari ini otomatis di-highlight.
- **Embed Google Maps** tanpa API key.
- **Animasi hover** — tombol naik + shadow, kartu menu lift, zoom foto galeri, underline navigasi. Murni CSS, hanya aktif di perangkat ber-kursor, dan otomatis mati saat `prefers-reduced-motion`.
- **Animasi masuk & reveal saat scroll** — hero muncul bertahap, section tampil halus saat digulir. Nonaktif otomatis di `prefers-reduced-motion` dan aman tanpa JS.
- **FAQ & info praktis** — jam buka, alamat, cara pesan, pembayaran tunai, dan harga kisaran dalam `<details>` native.
- **Sticky bottom bar** di HP: Pesan / Rute / Telepon selalu terjangkau jempol.
- **SEO lokal** — meta description, Open Graph, JSON-LD `Restaurant` (alamat, rating, jam buka).
- **Section ulasan opsional** — tersembunyi sampai `CONFIG.reviews` diisi ulasan asli.
- **Aksesibel** — skip link, `aria-label`, `focus-visible`, kontras warna terjaga.

## 🧱 Tech Stack

| Bagian | Tools |
| --- | --- |
| Markup | HTML5 semantik |
| Styling | Tailwind CSS v4 (`@tailwindcss/cli`) + komponen kustom di `src/input.css` |
| Interaksi | JavaScript ES Modules (vanilla, tanpa dependency runtime) |
| Font | Fraunces (display) + Plus Jakarta Sans (body) via Google Fonts |
| Testing | `node --test` bawaan Node.js |
| Hosting | Vercel (statis) |

## 📁 Struktur Proyek

```text
.
├── index.html               # seluruh konten halaman + JSON-LD
├── src/
│   └── input.css            # tema Tailwind (@theme) + komponen (.btn, .card-lift, dll.)
├── public/
│   ├── style.css            # hasil build Tailwind (jangan diedit manual)
│   ├── js/
│   │   ├── status.js        # logika murni: jam buka, link WA, link rute
│   │   └── app.js           # DATA (CONFIG, SCHEDULE) + wiring DOM
│   └── images/              # ilustrasi SVG (ganti dengan foto asli)
├── tests/
│   └── status.test.mjs      # 10 tes logika status buka/tutup & link
├── docs/
│   └── preview-desktop.png  # screenshot untuk README
├── vercel.json              # konfigurasi deploy
└── package.json
```

## 🚀 Menjalankan Lokal

Prasyarat: **Node.js 20+**.

```bash
npm install
npm run dev        # http://localhost:4173
```

Perintah lain:

```bash
npm run watch:css  # rebuild public/style.css otomatis saat file berubah
npm run build:css  # build CSS versi minified
npm test           # jalankan tes logika (node --test)
```

> Halaman memakai ES Modules, jadi harus dibuka lewat server lokal (`npm run dev`), bukan langsung `file://`.

## ⚙️ Konfigurasi — Data yang Wajib Diganti

Semua data bisnis terkumpul di bagian atas **`public/js/app.js`**:

| Konstanta | Isi | Status |
| --- | --- | --- |
| `CONFIG.waNumber` | Nomor WhatsApp, format `62…` | ⚠️ placeholder — tombol WA menampilkan alert sampai diganti |
| `CONFIG.phone` | Nomor telepon | ⚠️ placeholder |
| `SCHEDULE` | Jam buka per hari (menit dari 00.00, `1440` = 00.00, `null` = tutup) | ⚠️ asumsi 10.00–00.00 |
| `CONFIG.reviews` | Array `{ author, rating, text }` | kosong → section Ulasan tersembunyi |
| `CONFIG.destination` | Tujuan Google Maps untuk tombol Rute | sudah sesuai alamat |

Lainnya di **`index.html`**:

- JSON-LD `Restaurant` — sesuaikan `telephone` dan `openingHoursSpecification`.
- `og:image` — ganti dengan URL absolut setelah deploy.
- Daftar menu — nama, deskripsi, dan pesan WA; harga per item belum ditampilkan.

Di **`public/images/`**: ganti ilustrasi SVG dengan foto asli berformat WebP (maks ±1600px, target < 200 KB per foto).

### Logika jam buka

```js
isOpen(date, schedule) // -> { open: boolean, at: number }
```

- `at` = jam tutup jika sedang buka, atau jam buka berikutnya jika sedang tutup.
- `close <= open` diperlakukan sebagai shift lewat tengah malam.
- `nextOpen()` melewati hari tutup dan mengembalikan `null` jika tidak ada jadwal.

## 📦 Deploy

Proyek ini sudah terhubung ke Vercel dan tayang di
**[mie-ayam-mas-bejo.vercel.app](https://mie-ayam-mas-bejo.vercel.app)**.

Deploy ulang manual:

```bash
npm run build:css
git add -A && git commit -m "Update konten"
vercel deploy --prod
```

Atau import repo GitHub ini ke [Vercel](https://vercel.com/new) / [Netlify](https://app.netlify.com/start) / Cloudflare Pages — semuanya gratis. `vercel.json` sudah mengatur build command (`npm run build:css`) dan output di root.

## ✅ Testing

```bash
npm test
```

Mencakup: format jam, buka di tengah jam operasional, tutup sebelum jam buka, tepat pukul 00.00, shift lewat tengah malam, hari tutup, pencarian jadwal buka berikutnya, encoding link WhatsApp, dan link rute.

## 📌 Catatan

- Rating **4.6 ★ (9 ulasan)** dan kisaran harga **Rp 1.250 – 25.000** bersumber dari listing Google Maps.
- Ilustrasi di halaman galeri dan hero adalah placeholder sementara, ditandai jelas di bagian Galeri.
- Pembayaran di warung hanya menerima **tunai**.

---

Dibuat dengan ❤️ untuk Mas Bejo — rasa Solo yang bikin kangen, di Bintaro.
