# REXX CPNS ACADEMY — Version 7.54.0

## 7.54.0 — Perbaikan alur latihan Materi SKD
- Tombol "Mulai latihan soal" pada halaman topik sekarang membuka soal kategori terkait secara langsung.
- Sesi TIU adaptif dan simulasi TIU berwaktu mempertahankan panel latihan tetap terbuka setelah mulai, serta diarahkan ke area soal.
- Menambahkan CTA latihan pada topik SKD yang sebelumnya hanya menampilkan refleksi umum karena belum memiliki kuis khusus.
- Penyimpanan progres, jawaban, dan pembahasan tetap menggunakan mekanisme lokal yang sudah ada.


Platform belajar CPNS mandiri berbasis web.

## Fokus rilis
- Audit statis seluruh aplikasi dan normalisasi tipe tombol dinamis.
- Semua tombol non-submit yang dibuat dari template kini menetapkan `type="button"` secara eksplisit untuk mencegah submit formulir yang tidak disengaja.
- Mempertahankan delapan menu utama, penyimpanan lokal, alur simulasi, dan format cadangan JSON.

## Batasan
- Soal dan skenario adalah latihan orisinal, bukan bocoran atau soal resmi.
- Materi BGN/KPPG merupakan kerangka belajar, bukan SOP atau kisi-kisi resmi.
- Data disimpan di browser/perangkat; ekspor cadangan sebelum berpindah perangkat.
- Belum ada akun atau sinkronisasi cloud.

## Menjalankan
Buka `index.html` melalui server statis lokal atau hosting statis. PWA/service worker memerlukan HTTPS atau localhost.


## 7.44.0 — Penyederhanaan Materi SKD
Halaman Materi SKD ditata ulang agar alur belajar lebih jelas, progres kategori mudah dibaca, dan alat bantu tambahan dibuka secara opsional. Navigasi serta penyimpanan progres yang sudah ada dipertahankan.


## 7.44.0 — Perapian panduan alur belajar
Bagian alur belajar kini memiliki judul dan penjelasan terpisah serta empat kartu tahap dengan keterangan singkat. Tampilan responsif untuk ponsel.


## 7.44.0 — Penyegaran tampilan Persiapan SKB
Menu Persiapan SKB kini menampilkan progres keseluruhan, alur belajar, empat kelompok kompetensi sebagai panel terpisah, kartu modul yang lebih jelas, dan akses khusus ke Ruang Praktik. Struktur 12 modul serta penyimpanan progres dipertahankan.


## 7.44.0 — Penyegaran Bank Soal
Bank Soal ditata menjadi pusat latihan dengan ringkasan progres, pilihan kategori TWK/TIU/TKP, pencarian dan filter yang lebih terstruktur, kartu soal ringkas, serta tombol tampilkan semua soal. Logika pengerjaan, favorit, pembahasan, dan penyimpanan jawaban dipertahankan.


## 7.44.0 — Penyegaran Simulasi CAT
Halaman persiapan CAT ditata ulang menjadi pengantar ruang ujian, pengaturan mode/kategori/jumlah soal, ringkasan ketersediaan bank, dan tips sebelum memulai. ID kontrol yang digunakan mesin ujian dipertahankan.


## 7.44.0 — Penyegaran Evaluasi
Halaman evaluasi mendapat hierarki visual baru, pengantar analisis progres, kartu ringkasan yang lebih konsisten, serta penyempurnaan tampilan tren, riwayat, dan pembahasan jawaban. Logika hasil dan penyimpanan tetap dipertahankan.


## 7.44.0 — Perbaikan Sidebar
Memperbaiki teks navigasi yang bertumpuk melalui pengaturan tinggi item otomatis, pembungkusan teks yang aman, jarak antargrup yang konsisten, serta scroll sidebar untuk layar pendek. Delapan menu dan aksi navigasi tidak diubah.


## 7.44.0 — Penyegaran Panduan CPNS
Menu Panduan CPNS ditata menjadi Guide Center dengan empat kartu tahapan, ringkasan target jabatan, akses ekspor/pemulihan data, disclaimer, dan halaman detail yang lebih terstruktur. ID navigasi panduan serta fungsi backup tetap dipertahankan.


## 7.54.0 — Dedicated TIU Practice Routes
- TIU Mastery dan Simulasi TIU Berwaktu sekarang berpindah ke halaman pengerjaan mandiri, bukan tetap berada di dropdown alat bantu Materi SKD.
- Tombol kembali membawa pengguna ke Materi SKD.


## 7.54.0 — SKD Learning Content Expansion
- Melengkapi 16 topik TWK, TIU, dan TKP dengan tujuan, uraian konsep, contoh, jebakan umum, ringkasan, dan kuis.
- Menambahkan strategi cepat numerik, logika, figural, verbal, dan manajemen waktu pada topik TIU terkait.


## 7.54.0 — SKB Complete Learning Materials
- Melengkapi 12 modul SKB dengan tujuan kompetensi, uraian materi, contoh kerja, jebakan umum, ringkasan, dan kuis.
- Menambahkan pemeriksaan jawaban kuis pada setiap modul.
- Materi mutu/keamanan pangan ditegaskan sebagai kerangka belajar, bukan SOP operasional.


## Rilis 7.54.0 — Studi Kasus Terapan SKB
- Menambahkan satu studi kasus kontekstual pada masing-masing dari 12 modul SKB.
- Setiap kasus memiliki instruksi analisis dan keluaran kerja yang diharapkan.
- Draf jawaban dapat disimpan per modul pada perangkat melalui penyimpanan lokal browser.
- Kasus bersifat sintetis dan bukan data operasional, soal bocoran, atau SOP resmi.


## Rilis 7.54.0 — Rubrik & Contoh Jawaban SKB
- Setiap studi kasus SKB kini dilengkapi contoh arah jawaban yang dapat dijadikan pembanding belajar.
- Ditambahkan rubrik penilaian mandiri 100 poin dengan lima dimensi kompetensi.
- Contoh jawaban bukan kunci tunggal; peserta tetap harus menguji dasar, sumber, dan kewenangan pada dokumen resmi.


## Rilis 7.54.0 — Assessment Review & Competency Insights
- Hasil simulasi SKB kini menyimpan snapshot soal, opsi, jawaban peserta, kunci, dan pembahasan.
- Laporan menampilkan capaian per kompetensi serta rekomendasi topik prioritas belajar.
- Riwayat lama yang belum memiliki snapshot tetap ditampilkan dengan informasi yang tersedia.


## Rilis 7.54.0 — Backup Integrity & PWA Asset Repair
- Pemulihan backup mempertahankan snapshot detail SKB Professional Assessment: topik, soal, opsi, jawaban, kunci, dan pembahasan.
- Draf studi kasus SKB mendapat default state dan validasi impor yang eksplisit.
- Menambahkan ikon PWA 192×192 dan 512×512 sesuai referensi manifest dan service worker.
- Menambahkan laporan audit fitur; pengujian browser end-to-end tetap perlu dilakukan pada perangkat pengguna.


## Rilis 7.54.0 — SKB Practice Room Runtime Fix
- Memperbaiki error runtime pada Ruang Praktik & Simulasi SKB: satu objek studi kasus rapat koordinasi sebelumnya tersisip ke bank soal Document Evidence Drill sehingga halaman praktik gagal dirender.
- Memindahkan studi kasus rapat koordinasi ke registry Policy Brief Cases dan memulihkan struktur lima soal Document Evidence Drill.
- Perbaikan ditemukan melalui pengujian Chromium interaktif.


## Rilis 7.54.0 — Full Functionality Verification
- Memperbaiki error render Ruang Praktik SKB yang ditemukan melalui Chromium.
- Menambahkan laporan pengujian fungsional dan audit fitur 7.54.0.
- Pengujian Chromium mencakup seluruh menu, seluruh topik SKD, seluruh modul SKB, beberapa mode CAT, latihan SKB, backup/restore UI, dan viewport mobile.
- Batasan: native localStorage pada origin hosting, PWA offline/instalasi, perangkat fisik, dan deployment masih perlu diuji.
