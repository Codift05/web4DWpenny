# Penny — Website Unduhan Resmi

Website unduhan resmi untuk aplikasi pencatat keuangan pribadi **Penny** (Android APK & iOS IPA), dibangun dengan **Next.js 15 (App Router + TypeScript)** dan dioptimalkan untuk deploy instan di **Vercel**.

## Fitur Utama Website
- **Desain minimalis editorial** berlatar putih bersih dengan mockup 3D iPhone transparan (`Beranda` & `Analitik`).
- **Penghitung unduhan realtime** langsung dari GitHub Releases API (`/api/downloads`, revalidate 30 detik).
- **Deteksi perangkat otomatis** (Android / iOS) serta tombol salin cepat untuk checksum **SHA-256** dan perintah **`xtool`**.
- **Responsif & mobile-friendly** penuh dengan tipografi `Plus Jakarta Sans` + `JetBrains Mono`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser. Untuk verifikasi build produksi:

```bash
npm run build
npm run start
```

## Deploy ke Vercel

1. Hubungkan repositori `Codift05/web4DWpenny` di dashboard Vercel.
2. Vercel otomatis mendeteksi Next.js App Router — langsung klik **Deploy**.
3. *(Opsional)* Tambahkan environment variable `GITHUB_TOKEN` di Vercel bila ingin menaikkan batas rate-limit GitHub API.

## Konfigurasi Rilis & Tautan

Seluruh versi, ukuran berkas, checksum SHA-256, dan URL unduhan dikelola di satu tempat: [`src/config/downloads.ts`](src/config/downloads.ts).

- **Repositori Aplikasi:** https://github.com/Codift05/penny-native
- **Halaman Rilis:** https://github.com/Codift05/penny-native/releases/tag/v2.0.0
- **Saweria:** https://saweria.co/mippp
- **Ko-fi:** https://ko-fi.com/mipmipp
- **Lisensi:** [MIT](LICENSE)
