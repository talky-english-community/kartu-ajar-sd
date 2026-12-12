# Petunjuk: membuat repo GitHub dan mengunggah modul

Repo adalah folder di internet. Isinya file kamu. Setiap perubahan disimpan, jadi kamu bisa kembali ke versi lama.

Biaya: gratis. Batas repo gratis: 1 GB. Modul ini 30 MB.

Ada dua cara. Untuk 362 file, **Cara A lebih cepat dan lebih aman**. Cara B lewat browser ada batas 100 file per unggah, jadi kamu harus mengunggah berkali-kali.

---

## Yang perlu disiapkan

1. Akun GitHub (gratis). Buka `github.com` lalu klik **Sign up**.
2. Folder `repo-modul-speaking-sd`. Ekstrak dulu dari zip.

Isi folder itu:

```
repo-modul-speaking-sd/
├── README.md          penjelasan singkat
├── petunjuk-github.md file ini
├── modul/             modul .md, 10 PDF kartu, 144 gambar, skrip
└── docs/              aplikasi web siap tampil (untuk GitHub Pages)
```

---

## Langkah 1 — Buat repo kosong

Sama untuk kedua cara.

1. Buka `github.com/new`.
2. **Repository name:** `modul-speaking-sd`
3. Pilih **Public**. Ini wajib supaya situs gratis dari GitHub bisa hidup.
4. Jangan centang apa pun di bagian "Initialize this repository".
5. Klik **Create repository**.

Biarkan halaman itu terbuka. Kamu butuh alamat repo-nya, bentuknya:
`https://github.com/NAMA-AKUN/modul-speaking-sd`

---

## Cara A — GitHub Desktop (disarankan)

1. Unduh dari `desktop.github.com`, pasang, lalu masuk dengan akun GitHub kamu.
2. Klik **File > Add local repository**.
3. Pilih folder `repo-modul-speaking-sd`. Kalau muncul "not a git repository", klik **create a repository** di jendela itu juga.
4. Di kolom kiri bawah, tulis pesan: `Isi awal modul speaking SD`.
5. Klik **Commit to main**.
6. Klik **Publish repository** di bagian atas. Pastikan **Keep this code private** tidak dicentang.
7. Selesai. Semua 362 file naik sekaligus.

---

## Cara B — lewat browser

Batasnya 100 file sekali unggah. Jadi lakukan per bagian, dan commit setiap bagian.

1. Buka halaman repo, klik **uploading an existing file**.
2. Tarik isi folder `repo-modul-speaking-sd` **tanpa** folder `docs` dan `modul` dulu: yaitu `README.md`, `petunjuk-github.md`, dan file `.gitignore`. Commit.
3. Tarik folder `docs` (isi + gambar, sekitar 160 file) satu kali. Commit.
4. Tarik folder `modul`, tetapi pecah per subfolder: `modul/gambar/body`, `modul/gambar/animals`, dan seterusnya. Satu tema 16 file, jadi aman. Commit setiap kali.
5. Terakhir tarik file `.md`, `.pdf`, dan `.py` yang ada langsung di dalam `modul/`. Commit.

Kesalahan paling sering: orang mengunggah file `.zip`. GitHub tidak membuka zip. Yang diunggah harus **isi** folder.

---

## Langkah 2 — Nyalakan situs

Tanpa langkah ini, repo hanya menyimpan file. Dengan langkah ini, aplikasi web punya link tetap.

1. Buka tab **Settings** di repo.
2. Di menu kiri, klik **Pages**.
3. Bagian **Source**: pilih **Deploy from a branch**.
4. **Branch:** `main`. **Folder:** `/docs`. Klik **Save**.
5. Tunggu 1–2 menit, lalu muat ulang halaman itu. Akan muncul tulisan "Your site is live at ...".

Link kamu: `https://NAMA-AKUN.github.io/modul-speaking-sd/`

Simpan link itu. Bagikan ke guru-guru. Aplikasi ini juga bisa dipasang di HP lewat menu browser "Add to Home screen".

---

## Langkah 3 — Ganti satu gambar nanti

1. Siapkan gambar baru. Nama file harus sama persis, misal `08-finger.jpg`.
2. Ganti file di `modul/gambar/body/08-finger.jpg`.
3. Ganti juga file di `docs/img/body/08-finger.jpg`.
4. Commit, lalu tekan **Push** (Cara A) atau unggah ulang lewat browser (Cara B).

Kalau isi modul `.md` yang kamu ubah, aplikasi web tidak berubah sendiri. Aplikasi dibuat dari modul dengan skrip. Minta saya jalankan, atau jalankan sendiri:

```
cd modul-sd-web
python3 build.py
```

Lalu salin isi `dist/` ke folder `docs/`.

---

## Aturan penting

- Repo **Public** berarti semua orang bisa melihat file. Jangan taruh data pribadi anak, nomor telepon, atau foto murid.
- Jangan hapus repo kalau hanya ingin mengubah file. Cukup unggah versi baru.
- File yang terhapus masih bisa dikembalikan selama 90 hari lewat tab **Settings > Deleted files** (hanya untuk repo milik akun sendiri).
- Jangan pakai nama file dengan spasi. GitHub menanganinya, tetapi link jadi jelek dan mudah rusak.
