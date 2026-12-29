# Mie Ayam Solo Wonogiri Mas Bejo — Landing Page

Halaman statis (HTML + Tailwind CSS v4 + JS modul) untuk warung Mie Ayam Solo Wonogiri Mas Bejo, Bintaro, Mataram.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:4173
npm run build:css  # build ulang public/style.css setelah mengubah kelas Tailwind di index.html / src/input.css
npm test           # tes logika jam buka & link (node --test)
```

## Struktur

```
index.html              # seluruh konten halaman
src/input.css           # tema Tailwind + komponen (tombol, kartu, hover, status)
public/style.css        # hasil build CSS (jangan diedit manual)
public/js/status.js     # logika murni: jam buka/tutup, link WA, link rute
public/js/app.js        # DATA (CONFIG, SCHEDULE) + wiring DOM
public/images/          # ilustrasi SVG sementara
tests/status.test.mjs   # tes logika status buka/tutup
```

## Data yang WAJIB diganti sebelum deploy

Semua ada di bagian atas `public/js/app.js`:

- `CONFIG.waNumber` — nomor WhatsApp asli (format `62…`). Saat masih placeholder, tombol WA menampilkan peringatan dan tidak membuka chat.
- `CONFIG.phone` — nomor telepon asli.
- `SCHEDULE` — jam buka asli per hari (menit dari 00.00; `1440` = pukul 00.00; `null` = tutup).
- `CONFIG.reviews` — isi dengan ulasan asli agar section "Ulasan" muncul (default: kosong & tersembunyi).
- `CONFIG.destination` — tujuan Google Maps untuk tombol Rute.

Lainnya:

- `index.html` — JSON-LD (`telephone`, `openingHoursSpecification`), `og:image` (pakai URL absolut setelah deploy), dan daftar menu (nama, deskripsi, pesan WA; harga per item belum ada).
- `public/images/` — ganti ilustrasi SVG dengan foto asli (WebP, maks ±1600px, target < 200 KB). Ganti juga `og:image`.

## Deploy

Push ke GitHub → import ke Vercel / Netlify / Cloudflare Pages (tanpa build command, output = root). Setelah dapat URL, pasang link ke Google Business Profile.
