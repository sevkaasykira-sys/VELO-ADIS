# ADIS (Adaptive Discovery System) di VELO

ADIS membantu penonton layanan streaming memilih tontonan dari mood. Pengguna memilih satu mood, bercerita, atau dua-duanya, lalu mendapat lima judul beserta alasannya.

- **Pengguna sasaran:** penonton streaming yang lama memilih tontonan.
- **Keputusan yang dibantu:** satu judul mana yang paling pas ditonton sekarang, sesuai mood?
- **Aplikasi:** https://sevkaasykira-sys.github.io/VELO-ADIS/
- **Video demo:** [isi tautan video]

Dibuat oleh Sevka Asykira Wujha untuk Tugas Akhir mata kuliah Product Development for Media Intelligence & OTT Media, Produksi Media, Vokasi Universitas Indonesia. VELO adalah platform fiktif.

## Data aktual dan simulasi

| Data | Jenis | Asal |
|---|---|---|
| Judul, tahun, pemeran, genre, durasi (40 film, 5 serial) | Aktual | Dimasukkan manual |
| Rating dan jumlah suara IMDb | Aktual | Disalin manual. Sumber dan tanggalnya tercatat per judul, bukan data langsung |
| 180 skor (45 judul x 4 variabel), alasan, dan buktinya | Penilaian peneliti | Satu penilai, di `data-skor.js` |
| Mood Match | Dihitung | Rumus tetap di `core.js` |
| Sinopsis dan ilustrasi | Dibuat untuk prototipe | Dibantu AI |
| Poster, foto film, dan trailer | Karya pihak lain | Milik pemegang hak masing-masing, dipakai untuk tugas kuliah |
| Platform VELO dan pemutaran film | Simulasi | Tidak ada film yang diputar |
| Contoh grafik SIM01 sampai SIM10 di mode peneliti | Simulasi | Dibuat oleh program, bukan hasil penelitian |

Data yang tidak ada ditulis "Tidak tersedia" atau "Belum ada", bukan nol. Judul dengan suara IMDb di bawah 10.000 ditandai "Sampel kecil".

Catatan: `films.js` masih menyimpan skor awal (`e`) dan catatan awal (`n`) yang dibuat dengan bantuan AI. Skor awal dipakai untuk bentuk ilustrasi, bukan untuk pencocokan. Sebagian catatan awal masih dipakai dalam kalimat alasan kalau skornya sama dengan skor peneliti.

## Cara kerja

```
Mood dan cerita -> target 4 variabel -> dibandingkan dengan skor 45 judul -> 5 judul teratas + alasan
```

1. Setiap mood punya rentang target untuk Cognitive Load, Pacing, Conflict Intensity, dan Visual Tone (skala 1 sampai 5).
2. Cerita dibaca dengan aturan kata kunci, bukan AI. Kata yang tertangkap tampil di layar dan bisa dihapus pengguna kalau salah.
3. `Mood Match = 100 x (1 - rata-rata selisih / 4)`. Selisihnya 0 di titik paling pas, paling besar 0,5 di dalam rentang. Di luar rentang, jarak ke batas terdekat ditambahkan.
4. Menu **Data** menampilkan hitungan, alasan, dan bukti untuk setiap judul. Datanya bisa diunduh sebagai CSV.

## Arsitektur

Web statis (HTML, CSS, JavaScript) tanpa server, tanpa kunci API, dan tanpa pustaka tambahan.

| Berkas | Isi |
|---|---|
| `index.html`, `style.css`, `publik.css` | Kerangka dan tampilan |
| `films.js`, `lang-en.js` | Fakta film dan teks dua bahasa |
| `data-skor.js` | Skor, alasan, dan bukti dari peneliti |
| `core.js` | Pembaca cerita dan rumus pencocokan |
| `app.js` | Halaman, rekam suara, navigasi |
| `publik.js` | Pengantar, halaman Data, dan penanda sumber |
| `research.js` | Mode peneliti untuk menilai film dan uji pengguna |
| `gambar.js` | Poster 45 judul dan foto beranda |
| `art.js`, `posters.js`, `compat.js` | Ilustrasi, daftar gambar, dukungan browser lama |

## Menjalankan

Buka `index.html` di browser. Supaya rekam suara jalan, pakai server lokal:

```
python -m http.server 8000
```

Lalu buka `http://localhost:8000` di Chrome.

## Privasi dan hak cipta

- Tidak ada data peserta di repositori ini. Pilihan pengunjung hanya tersimpan di browsernya sendiri.
- Rekam suara memakai layanan bawaan browser. Suaranya bisa diproses oleh pembuat browser.
- Poster dan foto film dipakai untuk tugas kuliah dan tidak dijual. Trailer diputar lewat YouTube.
- Poster, foto, judul, dan merek adalah milik pemegang haknya masing-masing.

## Keterbatasan

- Semua judul dinilai satu orang.
- Kata di luar aturan kata kunci tidak terbaca.
- Mood Match adalah skor buatan ADIS dan tidak menjamin pengguna akan suka filmnya.
- Katalognya baru 45 judul.
