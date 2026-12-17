# Laporan Pengujian Fungsional — REXX CPNS ACADEMY 7.54.0

Tanggal pengujian: 17 Desember 2026
Sumber: ZIP yang diunggah pengguna, diperbaiki menjadi rilis 7.54.0.
Lingkungan: Chromium 144 headless, viewport desktop 1365×900 dan mobile 390×844.

## Ringkasan hasil

| Area | Hasil |
|---|---|
| Delapan menu utama | PASS — seluruh halaman terbuka |
| Seluruh 16 topik SKD | PASS — seluruh halaman topik dirender |
| Seluruh 12 modul SKB | PASS — seluruh halaman modul dirender |
| Bank soal | PASS — filter kategori, pencarian, buka soal, pilih jawaban, dan pembahasan |
| CAT fleksibel | PASS — sesi 10 soal selesai dan hasil tersimpan pada state uji |
| Adaptive CAT | PASS — 15 soal, timer 15:00 |
| Daily Coach | PASS — 12 soal, timer 12:00 |
| CAT penuh | PASS — sesi 110 soal, timer 100:00 |
| Ruang Praktik & Simulasi SKB | PASS setelah perbaikan 7.54.0 |
| Document Evidence Drill | PASS — 5 soal dirender dan hasil latihan tampil |
| SKB Professional Assessment | PASS — 33 soal dirender, sesi selesai, hasil per kompetensi dan review tampil |
| Kuis modul SKB | PASS — feedback dan pembahasan muncul |
| Draf studi kasus SKB | PASS — perubahan tersimpan pada state uji |
| Policy Brief, Technical Analyst, Interview | PASS — tombol simpan menyimpan data pada state uji |
| Ekspor backup | PASS — unduhan JSON dibuat |
| Impor/restore backup | PASS — melalui kontrol file, progres dan draf dipulihkan |
| Tampilan mobile | PASS — tidak ditemukan horizontal overflow pada 8 menu di viewport 390 px |
| Error runtime pada skenario yang diuji | Tidak ditemukan setelah perbaikan |

## Temuan dan perbaikan 7.54.0

Pengujian interaktif menemukan error runtime saat membuka `Ruang Praktik & Simulasi SKB`:

`TypeError: Cannot read properties of undefined (reading 'map')`

Akar masalah: objek studi kasus `policy-meeting-coordination` berada di dalam array `documentEvidenceQuestions`, padahal fungsi kuis mengharapkan setiap item memiliki `q`, `o`, `a`, dan `e`. Objek kasus memiliki `id`, `title`, `context`, dan `prompt`, sehingga `q.o.map(...)` gagal.

Perbaikan: objek kasus dipindahkan ke `policyBriefCases`. Document Evidence Drill kembali memiliki lima pertanyaan valid dan halaman praktik dapat dirender. Kasus rapat koordinasi tetap tersedia di dropdown Policy Review Studio.

## Catatan metodologi dan batasan

- Chromium menjalankan HTML, CSS, dan JavaScript aplikasi dan melakukan interaksi UI nyata pada DOM.
- Navigasi langsung ke alamat localhost/file diblokir kebijakan lingkungan uji. Karena itu halaman dimuat melalui DOM injection.
- Untuk pengujian penyimpanan, digunakan shim `localStorage` in-memory karena origin `about:blank` tidak memberikan akses native `localStorage`. Alur aplikasi `save`, ekspor, dan impor file diuji, tetapi ini bukan pengganti uji persistensi native pada domain hosting.
- Ekspor JSON dan impor file diuji melalui unduhan dan FileReader pada Chromium.
- PWA service-worker install/activate/cache/offline belum diuji pada origin HTTPS/localhost yang sah. Manifest dan file ikon diverifikasi secara statis.
- Tidak dilakukan pengujian pada ponsel Android fisik, iOS, Safari, Firefox, maupun hosting GitHub/Vercel/Netlify.
- Tidak dilakukan validasi substansi terhadap kisi-kisi resmi CPNS/BGN terbaru.

## Kesimpulan

Rilis 7.54.0 lulus rangkaian uji interaktif untuk navigasi, topik belajar, bank soal, mode CAT, praktik SKB, simpan draf, dan alur backup/restore berbasis state uji. Status ini belum berarti seluruh lingkungan produksi, native storage, PWA offline, dan semua perangkat telah tersertifikasi. Pengujian lanjutan di domain HTTPS dan perangkat pengguna tetap diperlukan.
