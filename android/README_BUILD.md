# Kode Nusantara: proyek Android (Capacitor)

Game v27 (`www/index.html` beserta `www/fonts/` dan `www/icons/`) dibungkus WebView Android memakai Capacitor 8.6.2.
**Proyek ini belum pernah dibangun atau dijalankan** (lingkungan penyusunnya tidak bisa mengunduh Android SDK). Yang sudah diperiksa hanya struktur berkas, XML, dan isi `www/`.

Identitas bawaan (ganti sebelum dipublikasikan, ID aplikasi tidak bisa diubah setelah diterbitkan):
- Nama: `Kode Nusantara`
- ID aplikasi: `id.kodenusantara.app` (placeholder)
- minSdk 24 (Android 7.0), targetSdk 36

## Cara A: tanpa Android Studio (GitHub Actions)
1. Buat repositori GitHub baru (boleh privat), unggah seluruh isi folder ini.
2. Buka tab **Actions** → **Bangun APK debug** → **Run workflow** (atau cukup push ke cabang `main`).
3. Setelah hijau (sekitar 5–10 menit), unduh artefak **kode-nusantara-debug-apk** → `app-debug.apk`.

## Cara B: di komputer sendiri
Syarat: Node 22+, JDK 21, Android Studio (atau Android SDK platform 36 + build-tools).
```bash
npm ci
npx cap sync android
cd android && ./gradlew assembleDebug      # Windows: gradlew.bat assembleDebug
# hasil: android/app/build/outputs/apk/debug/app-debug.apk
```
Atau `npx cap open android` lalu Build → Build APK(s) di Android Studio.

## Memasang di HP
Salin `app-debug.apk` ke HP, buka, izinkan “pasang dari sumber ini”. APK debug ditandatangani kunci debug: cukup untuk uji coba, **tidak untuk Google Play**.

## Memperbarui game
Dari akar repositori, jalankan `node scripts/sync-build.js` untuk menyalin `pwa/index.html`, `fonts/`, `icons/`, dan `manifest.webmanifest` ke `android/www/` serta `game/`, atau jalankan:
```bash
./salin-game.sh ../pwa/index.html
```
lalu bangun ulang. Naikkan `versionCode` dan `versionName` di `android/app/build.gradle` untuk tiap pembaruan yang dibagikan.

## Rilis (Google Play)
- Buat kunci rilis sendiri (`keytool -genkey -v -keystore rilis.jks -alias kn -keyalg RSA -keysize 2048 -validity 10000`), simpan di luar repositori, **jangan hilang** (tanpa kunci ini pembaruan tidak bisa diterbitkan).
- Play meminta AAB: `./gradlew bundleRelease` dengan `signingConfig` rilis.
- Aplikasi untuk anak (SD) masuk kebijakan Play untuk keluarga: isi formulir keamanan data dan sediakan kebijakan privasi. Game ini 100% luring: font Baloo 2 sudah disematkan lokal dan `AndroidManifest.xml` tidak meminta izin `android.permission.INTERNET`.

## Perilaku yang perlu dicek di HP nyata
- Tombol Kembali Android menutup dialog/menu yang sedang terbuka lebih dulu sebelum keluar dari aplikasi; progres tahap yang sedang dimainkan dan belum menang tidak tersimpan.
- Progres ada di penyimpanan WebView aplikasi: hapus data aplikasi atau copot pasang = progres hilang.
- Area layar Android 15+ (status bar, navigasi gestur) ditangani lewat `viewport-fit=cover` dan `env(safe-area-inset-*)` yang sudah dipakai game.
- Kinerja Three.js di HP murah (WebGL di WebView lama, kini memakai render-on-demand sehingga hemat baterai saat diam).

Orientasi: MainActivity dikunci mendatar dua arah (`android:screenOrientation="sensorLandscape"`). Cutscene pembuka diputar tiap peluncuran aplikasi (sekali per sesi WebView) dan memiliki tombol Jeda serta Lewati.
