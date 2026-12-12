# Modul Speaking SD — Level Basic

Modul speaking Bahasa Inggris untuk kelas 1–3 SD. 3 pertemuan per minggu, 60 menit, 24 minggu.

## Isi

| Folder | Isi |
|---|---|
| `modul/` | Modul tiap tema (.md), 10 PDF kartu A6, 144 gambar, skrip pembuat |
| `docs/` | Aplikasi web untuk guru (bisa dibuka di HP). Ini yang tampil di GitHub Pages |

## Mulai dari mana

1. Baca `modul/README-cara-pakai.md` untuk cara cetak kartu.
2. Baca `modul/rencana-semester.md` untuk urutan 24 minggu.
3. Buka aplikasi web di `https://NAMA-AKUN.github.io/modul-speaking-sd/`.

## Cetak kartu

1. Buka PDF tema, misal `modul/kartu-B03-my-body-a6.pdf`.
2. Cetak dua sisi, pilih **flip on long edge**.
3. Kertas 100–120 gsm, warna.
4. Potong di garis putus-putus. Hasil: 16 kartu A6 per tema.

## Mengubah isi

- Gambar: ganti file di `modul/gambar/<tema>/` **dan** `docs/img/<tema>/` dengan nama yang sama.
- Teks modul: ubah file `.md` di `modul/`. Aplikasi web perlu dibuat ulang dengan `python3 build.py` (lihat `petunjuk-github.md`).

## Aturan kelas

- Guru bicara 100% Bahasa Inggris.
- Anak menjawab 1 kata dulu, lalu 1 kalimat.
- 1 set kartu untuk 1 kelompok berisi 4 anak.
