# Panduan publikasi REXX CPNS ACADEMY 5.4.0

## Isi paket
Ekstrak seluruh isi ZIP. Pastikan `index.html`, `app.js`, `styles.css`, `manifest.webmanifest`, `service-worker.js`, `icons/`, `favicon.svg`, dan `vercel.json` berada pada root proyek sesuai struktur ZIP.

## Publikasi melalui GitHub dari HP
1. Buat repository baru di GitHub, misalnya `rexx-cpns-academy`.
2. Ekstrak ZIP di perangkat atau gunakan fitur unggah file GitHub melalui browser.
3. Unggah seluruh isi folder proyek, bukan file ZIP-nya saja. Pertahankan folder `icons/`.
4. Commit ke branch `main`.
5. Pastikan `index.html` terlihat di root repository, bukan di dalam folder bertingkat.

## Deploy melalui Vercel
1. Masuk Vercel dan pilih **Add New → Project**.
2. Impor repository GitHub yang baru dibuat.
3. Untuk Framework Preset pilih **Other**.
4. Build Command dikosongkan; Output Directory gunakan `.` (root proyek).
5. Deploy. Vercel akan menyajikan `index.html` sebagai halaman utama.
6. Setelah deploy, buka URL HTTPS dan cek dashboard, navigasi, bank soal, simulasi, backup, serta instalasi aplikasi.

## Penyimpanan dan privasi
- Progres disimpan di `localStorage` browser/perangkat yang digunakan.
- Tidak ada akun, backend, database cloud, atau sinkronisasi antarperangkat pada rilis ini.
- Hapus data browser dapat menghilangkan progres. Gunakan **Ekspor Cadangan** secara berkala dan simpan file JSON di tempat aman.
- Impor cadangan mengganti progres lokal pada browser tersebut; ekspor dahulu sebelum mengimpor.
- Jangan unggah file cadangan yang berisi data pribadi ke repository publik.
- Service worker menyimpan shell aplikasi untuk kunjungan berikutnya/offline setelah berhasil dimuat online. Perubahan versi dapat memerlukan satu kali reload untuk memperbarui cache.

## Batasan konten
Bank soal, komposisi simulasi, durasi, rubrik, dan indikator merupakan perangkat latihan internal. Ini bukan kanal resmi pemerintah, bukan bocoran soal, bukan passing grade, dan bukan jaminan kelulusan. Selalu ikuti pengumuman resmi BKN dan instansi untuk formasi, persyaratan, serta materi seleksi yang berlaku.


## Rilis 5.2.0
Pembaruan ini menambahkan telaah struktur jawaban untuk empat studi kasus SKB. Fitur berjalan di perangkat dan tidak mengirim jawaban ke server. Pemeriksaannya berbasis kata kunci, bukan penilaian semantik.


## Rilis 5.3.0
Knowledge & Regulation Desk menambahkan ringkasan belajar dan tautan sumber resmi untuk Perpres 83/2024 tentang BGN, UU 30/2014 tentang Administrasi Pemerintahan, UU 25/2009 tentang Pelayanan Publik, dan UU 14/2008 tentang Keterbukaan Informasi Publik. Modul juga memuat kuis pemahaman lima soal orisinal. Ringkasan bukan pengganti naskah hukum; cek status, perubahan, dan aturan pelaksana terbaru.


## Rilis 5.4.0
Latihan Technical Analyst menambahkan satu skenario sintetis dan tujuh bidang draf. Draf disimpan di localStorage dan disertakan dalam backup JSON. Jika memperbarui instalasi yang sudah digunakan, ekspor file cadangan terlebih dahulu. Setelah deploy, lakukan hard refresh/clear cache bila service worker masih menyajikan shell versi sebelumnya.

Pembaruan regulasi yang dicantumkan di Knowledge Desk: Peraturan BGN 1/2024 telah diubah dengan Peraturan BGN 8/2026 (berlaku 11 Mei 2026). Selalu cek status dan naskah resmi.


## Rilis 5.6.0
Simulator wawancara panel menambahkan tiga skenario dan menyimpan draf lokal dalam backup. Saat memperbarui instalasi yang sudah digunakan, ekspor backup terlebih dahulu. Setelah deploy, lakukan hard refresh atau clear cache jika service worker menyajikan versi sebelumnya.


## Rilis 5.7.0
Dashboard personal menambahkan indikator SKB dan rekomendasi aksi berbasis data lokal. Tidak ada skema penyimpanan baru. Setelah deploy, lakukan hard refresh/clear cache jika service worker menyajikan versi sebelumnya.


## Rilis 5.8.0
Final Preparation Intelligence menambahkan analisis sesi CAT penuh dan rencana belajar tujuh hari berbasis durasi harian Study Planner. Tidak ada perubahan skema penyimpanan. Setelah deploy, lakukan hard refresh atau clear cache bila service worker menyajikan shell versi sebelumnya.


## Rilis 5.9.0
Bank soal bertambah menjadi 122 soal. Soal baru ditempatkan setelah 110 soal sebelumnya agar indeks yang tersimpan pada localStorage tetap stabil. Service worker diperbarui ke cache 5.9.0; lakukan refresh bila aplikasi masih memuat versi lama.


## Rilis 6.0.0
Peta penguasaan submateri menggunakan data lokal yang sudah ada dan tidak mengubah skema penyimpanan. Service worker cache diperbarui ke 6.0.0. Lakukan refresh bila aplikasi masih menampilkan shell versi lama.


## Rilis 6.1.0
Penambahan kasus dokumen memakai penyimpanan Policy Brief yang sudah tersedia, tanpa perubahan skema. Service worker cache diperbarui ke 6.1.0. Refresh aplikasi jika shell versi lama masih tampil.


## Rilis 6.2.0
Kasus simulasi kerja memakai penyimpanan Policy Review Studio yang telah ada; tidak ada skema data baru. Service worker cache diperbarui ke 6.2.0. Refresh aplikasi bila versi sebelumnya masih tampil.


## Rilis 6.3.0
Kasus notulen memakai penyimpanan `policyBriefDrafts` yang sudah ada. Portofolio membaca ringkasan draf lokal dan mencetak melalui `window.print()`. Tidak ada sinkronisasi cloud atau unggah data.


## Rilis 6.4.0
Asesmen final berjalan di sisi browser, tidak menambah skema penyimpanan dan tidak mengirim jawaban ke server. Service worker cache diperbarui ke 6.4.0.


## Rilis 6.5.0
Coach membaca riwayat lokal yang telah ada dan tidak menambah skema data atau mengirim data ke server. Cache service worker diperbarui ke 6.5.0.


## Rilis 6.7.0
Laporan performa membaca data lokal yang sudah ada, tanpa layanan sinkronisasi atau skema data baru. Cetak laporan menggunakan `window.print()`. Service worker cache diperbarui ke 6.7.0.


## Rilis 6.8.0
Smart Learning membaca riwayat lokal yang sudah ada (`practiceHistory` dan `answers`). Tidak ada sinkronisasi server atau perubahan skema data. Service worker cache diperbarui ke 6.8.0.


## Rilis 6.9.0
Personal Training Engine membaca data lokal yang sudah tersedia dan tidak memerlukan backend/cloud. Cache service worker diperbarui ke 6.9.0.


## Rilis Final 7.0.0
Versi 7.0.0 mempertahankan penyimpanan lokal dan tidak memerlukan backend. Setelah mengganti aset di hosting statis, pastikan service worker memperbarui cache; bila tampilan lama masih muncul, lakukan refresh penuh atau bersihkan cache situs melalui browser.


## Rilis 7.1.0 — Mobile Navigation & Content Organization
- Delapan menu utama tetap dipertahankan, kini dikelompokkan secara visual menjadi Beranda, Perencanaan, Pusat Belajar, Latihan & Ujian, Progres, dan Bantuan.
- Halaman Materi SKD, SKB, Evaluasi, Panduan, dan Rencana Belajar memiliki bagian accordion berdasarkan judul bagian yang sudah ada; bagian pertama terbuka, bagian lain dapat dibuka sesuai kebutuhan.
- Perapihan jarak, ukuran judul, ringkasan bagian, dan kepadatan konten untuk layar ponsel.
- Tidak ada perubahan pada data latihan atau skema penyimpanan.


## Rilis 7.6.1 — Tombol Navigasi & Materi Hafalan TWK
- Navigasi menuju target di dalam accordion sekarang membuka kelompok terkait sebelum menggulir, agar tombol lompat ke bagian SKB/wawancara/simulasi tidak mengarah ke konten tersembunyi.
- Menambahkan materi hafalan lima sila Pancasila beserta lambang dan ringkasan makna.
- Menambahkan ringkasan Pembukaan UUD 1945, empat tujuan negara, serta pokok bahasan Pasal 1, 27, 28A–28J, 29, 30, 31, 33, dan 34.
- Menambahkan kuis interaktif empat soal untuk mengulang materi.
- Tautan ke naskah UUD 1945 JDIH MPR disediakan untuk membaca bunyi konstitusi lengkap.
- Tidak ada perubahan skema penyimpanan latihan lama.
- Pemeriksaan statis dan ZIP dilakukan; pengujian langsung Android tetap diperlukan.
