# Kode Nusantara

Game puzzle edukasi logika pemrograman dan sistem berbahasa Indonesia untuk pelajar SD kelas 4 sampai SMA (versi `v27`). Aplikasi berjalan 100% luring di peramban dan Android tanpa akun, tanpa iklan, dan tanpa server, dengan Three.js r128 serta font variabel `Baloo 2` (`fonts/baloo2-latin.woff2`, 33.188 byte) tertanam lokal.

Cakupan permainan saat ini terdiri dari 63 tahap di 6 tingkat (`Beginner` 13, `Junior` 14, `Middle A` 10, `Middle B` 10, `Senior` 10, `Expert` 10), 6 Gerbang Si Teka, 3 ujian penempatan (`Ujian Si Teka`, `Ujian Senior`, `Ujian Expert`), serta pilihan tema tampilan (`Ikuti perangkat`, `Terang`, `Gelap`).

## Struktur Repositori

| Folder / Berkas | Fungsi |
|---|---|
| `pwa/` | Sumber utama game `v27` (`index.html`, `sw.js` cache `kn-v27-1`, `manifest.webmanifest`, `fonts/baloo2-latin.woff2`, `icons/`, `vercel.json`, `_headers`). Panduan lengkap ada di [pwa/README_PWA.md](pwa/README_PWA.md). |
| `android/` | Proyek pembungkus Android memakai Capacitor 8.6.2 (`versionName "1.27.0"`, `versionCode 2`, orientasi `sensorLandscape`, tanpa izin `android.permission.INTERNET`). Panduan bangun APK/AAB ada di [android/README_BUILD.md](android/README_BUILD.md). |
| `game/` | Salinan mandiri (`kode-nusantara-prototipe.html`) beserta `fonts/`, `icons/`, dan `manifest.webmanifest`. |
| `scripts/sync-build.js` | Skrip penyalin satu sumber dari `pwa/` ke `game/` dan `android/www/` dengan verifikasi hash SHA-256. |
| `tests/` | 42 suite uji regresi otomatis (Puppeteer/Chromium headless dan simulator model murni Node). Panduan ada di [tests/README.md](tests/README.md). |
| `docs/` | Status proyek ([PROJECT_STATE.md](docs/PROJECT_STATE.md)), dokumen rancangan ([GDD_MVP.md](docs/GDD_MVP.md), [Kurikulum_Stage_v0.3.md](docs/Kurikulum_Stage_v0.3.md), [Spesifikasi_Expert.md](docs/Spesifikasi_Expert.md)), perangkat playtest, dan catatan pengujian ([Dokumentasi_Testing_Prototipe.md](docs/Dokumentasi_Testing_Prototipe.md)). |

## Menjalankan dan Memperbarui Secara Lokal

1. Untuk menjalankan versi PWA secara lokal, sajikan folder `pwa/` melalui server HTTP statis (misalnya `npx serve pwa`) atau buka langsung [game/kode-nusantara-prototipe.html](game/kode-nusantara-prototipe.html).
2. Alur pembaruan satu sumber:
   - Ubah `pwa/index.html` (atau aset di `pwa/`).
   - Jalankan `node scripts/sync-build.js` dari akar repositori untuk menyalin ke `game/` dan `android/www/`.
   - Naikkan `CACHE_VERSION` di `pwa/sw.js` agar pembaruan PWA terbaca oleh peramban.
   - Untuk memperbarui aset native Android, masuk ke `android/` lalu jalankan `npx cap sync android`.

## Uji Otomatis

Pasang dependensi uji terlebih dahulu lalu jalankan skrip suite yang diperlukan:

```bash
cd tests
npm ci
node t1_logika.js
node t6_pwa.js
node t7_pembuka.js
node t8_vercel.js
```

Status terverifikasi pada `v27`: seluruh 42 suite regresi otomatis lulus tanpa kegagalan (`1.026` kasus lulus pada 41 berkas JSON hasil uji ditambah `t3e_kontras_expert.js` 10/10 lulus).

## Penerbitan Web (Vercel) dan Status Uji Lapangan

`vercel.json` di akar repositori mengarahkan `outputDirectory` ke `pwa` tanpa langkah build dan tanpa pengalihan URL agar cache service worker tetap valid saat luring.

Catatan batasan: seluruh verifikasi saat ini berasal dari uji otomatis Chromium headless dan simulator Node. Playtest dengan siswa nyata, pembangunan APK melalui Android SDK/Gradle pada HP fisik, serta deploy langsung ke akun Vercel belum dijalankan dari lingkungan pengembangan ini.
