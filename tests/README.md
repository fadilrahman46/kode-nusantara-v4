# Uji otomatis Kode Nusantara (v27)

Menjalankan halaman asli `../pwa/index.html` di Chromium headless (WebGL perangkat lunak/SwiftShader).
Harness hanya **menambahkan satu baris ekspor** (`window.__t`) agar logika internal bisa diperiksa; tidak ada kode game yang diubah.

## Menjalankan
```bash
npm ci                 # puppeteer-core, @sparticuz/chromium, three@0.128.0, path-to-regexp
# atau otomatis memakai Chrome lokal jika tersedia:  node t1_logika.js
node t1_logika.js              # logika: kelayakan stage (brute force), fuzzing interpreter
node t2_ui_desktop.js          # fungsional lewat UI (mouse + keyboard), 1280×720
node t3_layout.js              # tata letak 7 ukuran layar + kontras warna (+ screenshot ke evidence/)
node t3b_verifikasi_perbaikan_css.js   # menguji USULAN perbaikan CSS dengan menyuntikkannya (file asli tidak berubah)
node t3c_visibilitas_kontrol.js        # tombol kontrol mana yang keluar layar, menurut jumlah kartu
node t4_sentuh.js              # interaksi sentuh (emulasi HP 360×740 @2x)
node t5_sumberdaya.js          # draw call, kebocoran memori, storage ditolak, CDN gagal, sandbox, resize
node t1c_junior.js             # Junior J01–J06: acuan, program salah, tanpa-wadah tak bisa menang, penafsir bersarang
PART=1|2|3 node t2f_junior.js  # Junior lewat antarmuka (wadah, Selesai, syarat gabungan)
node t1d_junior2.js            # Junior J07–J14: Mesin, masukan, keluaran, rak, Untuk setiap
PART=1|2 node t2g_junior2.js   # J07–J14 lewat antarmuka
node t1e_middleA.js            # Middle A MA01–MA03: rekursi, titik berhenti, cara tanpa rekursi melebihi batas
node t2i_middleA.js            # MA01–MA03 lewat antarmuka
node t2h_progres.js            # progres pemain, kunci tahap, benih sesi, tautan ulang, unduh catatan
node t2e_c1.js                # label Indonesia, modal hasil tertunda, pesan ramah
node t1b_beginner_lengkap.js   # stage baru B02–B07, B11–B13: program acuan di semua keadaan acak, program salah, tanpa-Jika tak bisa menang
PART=1|2|3 node t2d_beginner_lengkap.js   # stage baru lewat antarmuka + penilaian lintas-keadaan + picker Jika
T3D_VP=360x740 node t3d_layout_stage_baru.js   # tata letak stage baru per layar (360x740, 390x844, 667x375, 844x390)
```
Hasil: `results/*.json` (ringkas per kasus uji) dan `results/*_data.json` (data mentah). Bukti visual: `evidence/`.

## Catatan
- Render WebGL perangkat lunak bisa sesekali macet di mesin lemah. Batas waktu protokol 60 dtk (`PROTO_TIMEOUT` untuk mengubah); T3 memakai browser baru per layar dan mengulang maksimal 3×. T3 juga bisa dijalankan per layar: `T3_VP=hp-portrait-360x740 node t3_layout.js` (ulangi untuk tiap layar), lalu `T3_MERGE=1 node t3_layout.js` untuk asersi.
- `TARGET=/path/lain.html` untuk menguji berkas lain; harness mencari pemanggilan `initThree(); loadStage(startStage());` untuk menyisipkan ekspor.
- Three.js r128 dan font `Baloo 2` (`fonts/baloo2-latin.woff2`) disematkan lokal tanpa dependensi jaringan eksternal.
- Skrip ini **tidak** mengukur FPS/GPU nyata dan **tidak** menggantikan uji di HP asli maupun playtest dengan siswa.

- `t2j_placement.js` : Placement Test 1 (Ujian Si Teka): 21 kunci diperiksa penafsir, penilaian, tes ulang, varian, data, papan ketik, HP.
- `t1f_middleA2.js` : MA04–MA10: acuan di semua keadaan, 16 cara pintas.
- `t2k_middleA2.js` : MA04–MA10 lewat antarmuka, panel pohon.
- `t1g_middleB.js` : MB01–MB03: acuan, 13 cara pintas, salinan atribut, kode semu kelas.
- `t2l_middleB.js` : MB01–MB03 lewat antarmuka, picker di HP.
- `t1h_middleB2.js` : MB04–MB10: acuan, 22 cara pintas, kode semu.
- `t2m_middleB2.js` : MB04/MB07/MB09 lewat picker, picker di HP.
- `t1i_gerbang.js` : Gerbang Si Teka: 12 jawaban dicek independen, pengecoh, aturan anti-blokir.
- `t2n_gerbang.js` : Gerbang lewat antarmuka, HP, mode gelap, simpan/muat ulang.
- `t1j_senior.js` : SE01–SE10: acuan di semua keadaan, 46 cara salah, perbaikan SE03, kode semu.
- `t1k_senior_ablasi.js` : Senior: pencarian ruang keadaan SE10, seluruh ruang SE09, batas panjang intro.
- `expert_model/` : `expert_sim.js` adalah model murni EX04–EX10 yang **tertanam identik** di halaman (diuji t1n/M1); skrip lain menghitung angka rancangan awal.
- `t2o_senior.js` : Senior lewat antarmuka: menu tab, SE02/SE03 dimainkan, dasbor, 4 layar, kontras teks dasbor terang dan gelap, pengumuman aria-live.
- `t1l_expert.js` : EX01–EX03 (aturan + detak): acuan, 14 cara salah, ablasi seluruh himpunan aturan.
- `t1m_expert2.js` : EX04–EX10 (setelan): acuan, 24 cara salah, ruang setelan dicari penuh.
- `t1n_expert10.js` : EX10: model Node identik dengan halaman, 133.293 susunan dalam anggaran, tepat 12 lulus, ablasi tiap bagian, halaman = Node pada 150 susunan.
- `t2p_expert.js` : Expert lewat antarmuka: menu, tabel detak, tombol 1×/4×/⏭, gerak berkurang, pindah tahap, HP, EX04 menang, EX09 urutan kartu, picker Rak.
- `t3e_kontras_expert.js` : kontras tabel dan catatan Expert setelah Jalankan (EX04, 07, 08, 09, 10), terang dan gelap.
- `t1o_ujian_senior_expert.js` : Gerbang Detak/Antrean dan butir Ujian Senior (10 × 3) / Ujian Expert (8 × 3): bentuk butir, kunci dihitung ulang terpisah, aturan kunci tahap, syarat dasar, data lama dan rusak.
- `t2q_ujian_senior_expert.js` : Ujian Senior dan Ujian Expert lewat antarmuka, tes ulang, hapus progres, papan ketik, Gerbang Detak/Antrean, tata letak 360×740 dan 667×375 untuk 54 soal.
- `t1p_pembuka.js` : halaman pembuka: validasi nama/PIN, daftar, cerita, masuk, tamu, pemisahan progres antar pemain, data rusak, tata letak 4 ukuran.
- `t2r_celah_ui.js` : celah liputan UI: MB05, MB06, MB08, MB10, EX05, EX06, EX08, EX10 dijalankan lewat tombol ▶.
- `t6_pwa.js` : PWA: manifest dan ikon, SW terdaftar dan aktif, luring (server dimatikan), alur pembaruan v1→v2, tombol pasang, penjaga webdriver/Capacitor/WebView/file://. Menyajikan `../pwa`.
- `t7_pembuka.js` : cutscene pembuka (urutan adegan, lewati/Escape/putar ulang, logika sesi, tata letak 5 layar) + kunci lanskap (manifest, AndroidManifest `sensorLandscape` tanpa izin `INTERNET`, `lock()`, layar putar).
- `t8_vercel.js` : kesiapan Vercel: validasi vercel.json, struktur repo, header ditiru dengan path-to-regexp, PWA + font lokal tetap jalan dan luring di bawah header itu.
