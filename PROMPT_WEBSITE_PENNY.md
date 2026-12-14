# Prompt & Panduan Lengkap Pembuatan Website Download Penny

Berkas ini berisi **prompt siap tempel** beserta seluruh detail produk, token desain, aset, tautan resmi, dan panduan instalasi untuk membangun website resmi pengunduhan aplikasi **Penny** (Android APK & iOS IPA).

---

## 1. Prompt Siap Pakai (Langsung Copy-Paste ke AI)

```text
Buatkan website landing page resmi untuk mengunduh aplikasi pencatat keuangan pribadi bernama **Penny** (versi v2.0.0, Android APK & iOS IPA).

### Bahasa & Gaya Penulisan
- Seluruh teks UI memakai **Bahasa Indonesia** yang natural, lugas, dan hangat.
- **Anti AI-Slop (WAJIB):**
  - JANGAN menulis angka/testimoni karangan (tidak ada "50.000+ pengguna", "4.9 bintang", atau review fiktif).
  - JANGAN memakai label ALL-CAPS ber-letter-spacing lebar (seperti "F E A T U R E S").
  - JANGAN memakai em-dash berlebihan, jargon klise ("revolusioner", "level berikutnya", "solusi all-in-one"), atau warna neon/ungu khas template AI.
  - JANGAN membuat tombol Login, Daftar, Pricing, atau Newsletter — Penny 100% gratis, offline, dan tanpa akun.

### Sistem Desain (Ikuti Persis Identitas Aplikasi Penny)
- **Font:** Poppins (Google Fonts — 400, 500, 600, 700), `tabular-nums` untuk angka, tracking sedikit rapat pada judul besar.
- **Palet Warna:**
  - Forest (zona hero / aksen gelap utama): `#243731`
  - Forest Card: `#27594E` | Forest Panel: `#1C2B26`
  - Teks lembut di atas gelap: `#9DB3AC`
  - Lime (HANYA untuk tombol interaktif / CTA utama): `#D3F85A` dengan teks `#141414`
  - Latar halaman terang: `#EFF1F3`
  - Kartu/permukaan putih: `#FFFFFF` | Garis pemisah tipis: `#E8EAED`
  - Teks utama: `#141414` | Teks sekunder: `#6B7280`
  - Hijau positif (indikator data/status): `#17A55B` | Merah lewat batas: `#E0523D`
- **Nuansa & Gerak:**
  - Minimalis, lega, modern seperti situs produk Apple/Linear/Figma versi Indonesia.
  - Animasi masuk halus (opacity + translateY ringan dengan kurva `cubic-bezier(0.22, 1, 0.36, 1)`), tombol terasa responsif saat ditekan (`scale(0.97)`), dan menghormati `prefers-reduced-motion`.

### Struktur Halaman (Ringkas, Fokus Konversi Download)
1. **Navbar Sticky Minimalis**
   - Kiri: Ikon Panda Penny (`penny_icon_rounded.png`) + teks `Penny`.
   - Kanan: Tautan `Fitur`, `Unduh`, `Panduan Pasang`, `Dukung`, serta 1 tombol pil lime `Unduh Gratis`.
2. **Hero Section (Berlatar `#243731` dengan teks putih)**
   - Kiri:
     - Badge kecil sopan: `v2.0.0 · 100% Offline & Gratis (MIT)`
     - Headline besar: `"Tahu jatah hari ini, dompet tetap aman."`
     - Subheadline: `"Pencatat keuangan pribadi 100% lokal di perangkatmu. Tanpa akun, tanpa server, tanpa iklan — semua data dan perhitungan berjalan langsung di SQLite."`
     - Dua tombol utama:
       - Tombol utama (pil `#D3F85A`, teks `#141414`): **Unduh Android (.apk)** — `60,7 MB`
       - Tombol sekunder (outline putih transparan / panel `#1C2B26`): **Unduh iOS (.ipa)** — `13,6 MB`
     - Teks kecil di bawah tombol: `Sumber terbuka di GitHub · Mulai dari Rp 0 bersih`
   - Kanan:
     - Mockup iPhone rapi menampilkan screenshot asli `beranda.png` (dengan bayangan lembut, tanpa dekorasi ramai).
3. **Bagian Fitur Inti (Latar `#EFF1F3`, kartu `#FFFFFF` bersudut `24px`)**
   Tampilkan 4 sorotan utama dengan screenshot asli (`beranda.png`, `analitik.png`, `preset.png`):
   - **Jatah Aman Hari Ini (Otomatis Refresh Tiap Hari):** Target anggaran siklusmu dibagi sisa hari tersisa. Kalau hari ini boros, besok otomatis menyesuaikan; lewat tengah malam (00:00) langsung segar sendiri.
   - **Catat dalam 5 Detik & 88+ Logo Merchant:** Numpad cepat, format angka bertitik otomatis (`100.000`), pilihan kebutuhan/keinginan, serta 88+ logo merchant Indonesia (Indomaret, Alfamart, Gojek, Grab, Fore, Kopi Kenangan, Shopee, PLN, dll) yang dibundel lokal.
   - **Analitik Bulanan & Rincian Per Hari:** Grafik batang 7 hari yang bisa diketuk untuk melihat nominal harian, rasio QRIS & keinginan, kategori teratas, serta rekap detail per bulan dan per hari.
   - **Multi-Dompet, Export & Privasi Penuh:** Rekening Utama, Dompet QRIS, E-Wallet, Tunai, plus dompet tambahan. Export ke PDF/CSV dan Cadangkan/Pulihkan JSON langsung dari HP tanpa pernah mengirim data ke internet.
4. **Bagian Unduh & Panduan Instalasi (`#unduh`)**
   Dua kartu sejajar (Android & iOS) yang sangat jelas untuk pengguna awam:
   - **Kartu Android (`Penny-v2.0.0-Android.apk`)**
     - Info: Versi `2.0.0`, Ukuran `60,7 MB`, Universal APK (ARM64/ARMv7), Paket `com.penny.app`.
     - Tombol pil lime: **Unduh APK Android**.
     - Tombol salin SHA-256: `06387ab0f144eec64531ef644579a420e7b5c795b607934352482a2fec9ec6e5`.
     - Panduan singkat 3 langkah:
       1. Unduh berkas `Penny-v2.0.0-Android.apk`.
       2. Buka berkas APK; jika diminta Android, aktifkan *"Izinkan dari sumber ini"*.
       3. Ketuk **Instal** — aplikasi langsung siap dipakai dengan data awal kosong (`Rp 0`).
   - **Kartu iOS (`Penny-v2.0.0-iOS.ipa`)**
     - Info: Versi `2.0.0`, Ukuran `13,6 MB`, Sideload iPhone (tanpa jailbreak).
     - Tombol gelap `#141414`: **Unduh IPA iOS**.
     - Panduan singkat 3 langkah:
       1. Unduh berkas `Penny-v2.0.0-iOS.ipa`.
       2. Pasang ke iPhone memakai `xtool install Penny-v2.0.0-iOS.ipa` (Linux/macOS), atau via AltStore / SideStore.
       3. Jika muncul pesan *"Pengembang Tidak Dipercaya"*, buka **Pengaturan → Umum → VPN & Manajemen Perangkat**, lalu ketuk **Percayai**.
5. **Bagian Privasi & Janji Lokal**
   - 1 kartu gelap `#141414` (`inkDeep`) yang tegas: menjelaskan bahwa Penny tidak punya server, tidak butuh login, tidak memasang analitik/pelacak, dan semua data keuangan hanya tersimpan di SQLite perangkat pengguna.
6. **Bagian Dukung Developer (`#dukung`)**
   - Copy sopan dan tulus: Penny dikembangkan gratis & sumber terbuka oleh `@Codift05`.
   - 3 tombol tautan eksternal (`target="_blank" rel="noopener noreferrer"`):
     - **Dukung via Saweria** → `https://saweria.co/mippp`
     - **Traktir Kopi di Ko-fi** → `https://ko-fi.com/mipmipp`
     - **Beri Star di GitHub** → `https://github.com/Codift05/penny-native`
7. **Footer Minimalis**
   - Nama aplikasi `Penny`, lisensi `MIT License`, tautan GitHub developer `https://github.com/Codift05`, dan catatan `100% lokal · Tanpa akun · Tanpa iklan`.

### Kebutuhan Teknis Website
- Responsif penuh (HP, tablet, desktop), skor Lighthouse tinggi, tanpa library berat yang tidak perlu.
- Gunakan HTML/CSS/JS bersih atau Next.js/Astro/Vite+Tailwind (pilih yang paling ringan & siap deploy ke GitHub Pages / Vercel / Cloudflare Pages).
- Sediakan konfigurasi 1 tempat di bagian atas kode (`DOWNLOAD_LINKS`) agar saya mudah menempelkan URL final Android APK dan iOS IPA dari GitHub Releases.
```

---

## 2. Fakta Produk & Fitur Nyata (Referensi Akurasi)

Gunakan daftar ini agar copy website tetap jujur dan sesuai aplikasi asli:

| Aspek | Detail Aktual |
|---|---|
| **Nama Aplikasi** | Penny |
| **Versi Rilis** | `v2.0.0` (build `2.0.0+3`) |
| **Application ID** | `com.penny.app` |
| **Platform** | Android (`.apk`) & iOS (`.ipa`) |
| **Penyimpanan** | 100% lokal di perangkat (SQLite v4), tanpa backend/cloud |
| **Data Awal Instalasi** | Bersih siap pakai: Onboarding 1 layar → semua dompet `Rp 0`, anggaran `Rp 0`, `0` transaksi, 6 kategori bawaan |
| **Fitur Utama** | Jatah Aman Hari Ini (auto-kalkulasi & auto-refresh tiap 00:00), Quick Add 5 detik + format titik ribuan, 88+ logo merchant lokal, Multi-dompet sinkron 2 arah, Analitik bulanan + grafik batang 7 hari interaktif + rincian per hari, Export PDF/CSV & Cadangkan/Pulihkan JSON |
| **Kualitas Kode** | 175 tes otomatis lulus (`flutter analyze` bersih), optimasi 60/120 fps |
| **Lisensi** | MIT License (gratis & sumber terbuka) |
| **Developer** | `@Codift05` |

---

## 3. Daftar Aset & File Installer di Folder Ini

Semua aset visual dan berkas installer sudah tersedia langsung di folder ini:

- **Ikon Aplikasi (Panda Penny):**
  - `assets/icon/penny_icon_rounded.png` (untuk logo navbar, favicon, dan hero badge)
  - `assets/icon/penny_icon.png` (versi kotak penuh)
- **Screenshot Resmi Aplikasi:**
  - `assets/screenshots/beranda.png` (Layar Beranda: Jatah harian, tumpukan kartu dompet, 3 ubin pintasan, transaksi hari ini)
  - `assets/screenshots/analitik.png` (Layar Analitik: Grafik 7 hari lime, % QRIS, % keinginan, kategori)
  - `assets/screenshots/preset.png` (Layar Pengeluaran rutin & lembar Catat)
- **Berkas Installer Rilis v2.0.0:**
  - Android: `downloads/Penny-v2.0.0-Android.apk` (`60,7 MB`)
    - SHA-256: `06387ab0f144eec64531ef644579a420e7b5c795b607934352482a2fec9ec6e5`
  - iOS: `downloads/Penny-v2.0.0-iOS.ipa` (`13,6 MB`)

---

## 4. Tautan Resmi untuk Dimasukkan ke Website

- **GitHub Developer:** `https://github.com/Codift05`
- **Repositori Penny:** `https://github.com/Codift05/penny-native`
- **Halaman Rilis v2.0.0:** `https://github.com/Codift05/penny-native/releases/tag/v2.0.0`
- **Link Direct Download (setelah file diunggah ke GitHub Release `v2.0.0`):**
  - Android APK: `https://github.com/Codift05/penny-native/releases/download/v2.0.0/Penny-v2.0.0-Android.apk`
  - iOS IPA: `https://github.com/Codift05/penny-native/releases/download/v2.0.0/Penny-v2.0.0-iOS.ipa`
- **Saweria:** `https://saweria.co/mippp`
- **Ko-fi:** `https://ko-fi.com/mipmipp`

---

## 5. Urutan Praktis Sebelum Website Live

1. Jalankan `git push origin main` dari terminal agar semua pembaruan terbaru naik ke GitHub.
2. Buka halaman **Releases → v2.0.0** di GitHub (`https://github.com/Codift05/penny-native/releases/tag/v2.0.0`), lalu unggah (drag & drop) kedua file dari folder `installer/`:
   - `Penny-v2.0.0-Android.apk`
   - `Penny-v2.0.0-iOS.ipa`
3. Salin blok **Prompt Siap Pakai** di Bagian 1 berkas ini dan gunakan untuk membangun website (pakai aset ikon & screenshot dari Bagian 3).
4. Deploy website ke **Vercel**, **Cloudflare Pages**, atau **GitHub Pages** — tombol download langsung terhubung ke GitHub Releases tanpa perlu bayar hosting file.
