# Sistem Pakar Identifikasi Gangguan pada Smartphone (Forward Chaining)

Website statis (HTML, CSS, JavaScript) tanpa backend.

## Struktur
- `index.html` halaman utama
- `style.css` tampilan
- `js/data.js` basis pengetahuan (gejala, aturan, diagnosis)
- `js/app.js` mesin inferensi forward chaining dan antarmuka

## Hosting di GitHub Pages
1. Buat repository baru, unggah semua isi folder ini ke branch `main`.
2. Buka Settings > Pages, pilih Source: Deploy from a branch, Branch: `main` / `(root)`.
3. Tunggu beberapa menit, situs aktif di `https://USERNAME.github.io/NAMA-REPO/`.

## Menambah aturan
Edit `ATURAN` di `js/data.js` dengan format `["R23",["G01","G05"],"D04"]`.
