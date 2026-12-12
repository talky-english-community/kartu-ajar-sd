# Modul Speaking SD — Level Basic (kelas 1–3)

Isi folder ini: rencana mengajar 12 tema, kartu A6 siap cetak, dan semua gambar.

**Kursus, 3× seminggu. 1 semester = 24 minggu = 72 pertemuan = 8 tema isi + 1 Show Time.** Semester 1 memakai tema 1–8, ditutup acara tampil. Kalender per minggu ada di [rencana-semester.md](rencana-semester.md).

---

## 1. Rencana mengajar

| # | File | Tema | Kartu |
|---|---|---|---|
| 1 | [tema-01-hello-me.md](tema-01-hello-me.md) | Hello & Me | tidak ada kartu |
| 2 | [tema-02-numbers-colors.md](tema-02-numbers-colors.md) | Numbers & Colors | 16 (digambar di PDF) |
| 3 | [tema-03-my-body.md](tema-03-my-body.md) | My Body | 16 |
| 4 | [tema-04-my-family.md](tema-04-my-family.md) | My Family | 16 |
| 5 | [tema-05-animals.md](tema-05-animals.md) | Animals | 16 |
| 6 | [tema-06-food-drink.md](tema-06-food-drink.md) | Food & Drink | 16 |
| 7 | [tema-07-toys-things.md](tema-07-toys-things.md) | Toys & Things | 16 |
| 8 | [tema-08-clothes.md](tema-08-clothes.md) | Clothes | 16 |
| 9 | [tema-09-my-house.md](tema-09-my-house.md) | My House | 16 |
| 10 | [tema-10-activities.md](tema-10-activities.md) | Activities | 16 |
| 11 | [tema-11-weather-feelings.md](tema-11-weather-feelings.md) | Weather & Feelings | 16 |
| 12 | [tema-12-review-show.md](tema-12-review-show.md) | Review & Show Time (semester 2) | tidak ada kartu |
| — | [tema-12a-show-time-semester-1.md](tema-12a-show-time-semester-1.md) | Show Time (penutup semester 1) | tidak ada kartu |

Setiap file berisi 8 pertemuan menit per menit, skrip guru dalam bahasa Inggris, game, dan lembar asesmen.

---

## 2. File kartu siap cetak

| Tema | File PDF | Halaman A4 |
|---|---|---|
| B02 Numbers & Colors | `kartu-B02-numbers-colors-a6.pdf` | 8 |
| B03 My Body | `kartu-B03-my-body-a6.pdf` | 8 |
| B04 My Family | `kartu-B04-my-family-a6.pdf` | 8 |
| B05 Animals | `kartu-B05-animals-a6.pdf` | 8 |
| B06 Food & Drink | `kartu-B06-food-drink-a6.pdf` | 8 |
| B07 Toys & Things | `kartu-B07-toys-things-a6.pdf` | 8 |
| B08 Clothes | `kartu-B08-clothes-a6.pdf` | 8 |
| B09 My House | `kartu-B09-my-house-a6.pdf` | 8 |
| B10 Activities | `kartu-B10-activities-a6.pdf` | 8 |
| B11 Weather & Feelings | `kartu-B11-weather-feelings-a6.pdf` | 8 |

Total: **80 halaman A4**, menghasilkan **160 kartu** ukuran A6.

**Untuk 1 semester cukup 7 PDF:** B02–B08. Itu 28 lembar A4 dan 112 kartu. Tema 9–11 disimpan untuk semester 2.

### Cara cetak

1. Buka 1 file PDF tema.
2. Cetak **dua sisi**, pilih **flip on long edge**.
3. Kertas 100–120 gsm, warna.
4. Potong di garis putus-putus. Hasil: 16 kartu A6 (105 × 148 mm).
5. Simpan di amplop bertanda kode tema, misal **B09 — My House**.

Halaman 1–4 adalah sisi depan. Halaman 5–8 adalah sisi belakang, sudah disusun mengikuti posisi duplex. Jangan acak urutannya.

### Isi tiap kartu

- Depan: gambar kartun + kata besar.
- Belakang: 1 kalimat contoh, 1 pertanyaan guru, 1 gerakan, nomor kartu, dan pertemuan tempat kartu dipakai.

---

## 3. Pratinjau tanpa cetak

Setiap tema punya 1 file PNG `pratinjau-B0x-....png` berisi 16 gambar dalam 4×4. Buka di HP untuk lihat isi kartu sebelum cetak.

---

## 4. Gambar asli

Folder `gambar/` berisi 9 subfolder: `activity`, `animals`, `body`, `clothes`, `family`, `food`, `house`, `toys`, `weather`. Semuanya 1024 × 1024 JPEG, gaya sama. Folder `_arsip/` berisi gambar yang tidak dipakai lagi.

Tema 2 (angka dan warna) tidak punya gambar karena kartunya digambar langsung di PDF.

---

## 5. Alat yang perlu disiapkan

| Tema | Alat |
|---|---|
| 1 | 2 boneka tangan, bola, papan nama, kartu YES / NO |
| 2 | kancing atau potongan kertas, lakban lantai |
| 3 | cermin |
| 4 | foto keluarga guru, boneka bayi |
| 5 | bola, lakban lantai |
| 6 | piring dan gelas kertas, sendok |
| 7 | bola, boneka, tas, buku, pensil, kotak kardus |
| 8 | topi, jaket, payung, kain lap |
| 9 | bantal, kursi |
| 10 | kursi, tali, peluit |
| 11 | payung, kain, cermin |
| 12 | semua kartu, mikrofon mainan, sertifikat |

Semua alat muat dalam 1 kotak.

---

## 6. Cara membuat ulang kartu

Kalau ada gambar yang mau diganti:

1. Ganti file di `gambar/`.
2. Jalankan `python3 gen-kartu.py B03` (ganti B03 dengan kode tema).
3. PDF dan pratinjau tema itu dibuat ulang.

Data semua kartu ada di `kartu_data.py`. Satu baris = satu kartu: kata, kalimat, pertanyaan, gerakan, pertemuan, file gambar.

---

## 7. Yang belum selesai

- Level **Upper Elementary** (kelas 3–6, 20 kata per tema). Belum dibuat.
- Suara digital untuk tab. Belum diputuskan.
- Uji ke anak. Ini yang paling penting: 160 kartu ini baru benar kalau anak mengenali gambarnya.
