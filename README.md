# SITTA — Sistem Informasi Tata Kelola Bahan Ajar UT

Aplikasi web front-end sederhana untuk simulasi pemesanan dan distribusi bahan ajar di **Universitas Terbuka (UT)**. Dibuat sebagai penyelesaian **Tugas Praktik 1 — STSI4209 Pemrograman Berbasis Web**.

| | |
|---|---|
| **Nama** | Arif Ilham Perdana |
| **NIM** | 053350228 |
| **Mata Kuliah** | STSI4209 — Pemrograman Berbasis Web |
| **Program Studi** | Universitas Terbuka |
| **Lisensi** | [MIT Non-Commercial](./LICENSE) — Tidak untuk keperluan komersial |

---

## 📁 Struktur File

```
STSI4209/
├── login.html          # Halaman login
├── dashboard.html      # Dashboard utama
├── tracking.html       # Tracking pengiriman DO
├── stok.html           # Informasi stok bahan ajar
├── laporan.html        # Laporan & monitoring
├── histori.html        # Histori transaksi
│
├── css/
│   └── style.css       # External stylesheet (UT branding)
│
├── js/
│   ├── data.js         # Semua data dummy
│   └── app.js          # Shared utilities (auth, modal, toast, dll)
│
└── assets/             # Gambar cover bahan ajar
    ├── pengantar_komunikasi.jpg
    ├── manajemen_keuangan.jpg
    ├── kepemimpinan.jpg
    ├── mikrobiologi.jpg
    └── paud_perkembangan.jpeg
```

---

## 🚀 Cara Menjalankan

Tidak memerlukan server atau instalasi apapun. Cukup buka file HTML langsung di browser:

```
login.html  →  klik dua kali, atau buka via browser (File > Open)
```

> **Rekomendasi browser:** Google Chrome atau Mozilla Firefox versi terbaru.

---

## 🔐 Akun Demo

| Nama           | Email              | Password   | Role            |
|----------------|--------------------|------------|-----------------|
| Rina Wulandari | rina@ut.ac.id      | rina123    | UPBJJ-UT        |
| Agus Pranoto   | agus@ut.ac.id      | agus123    | UPBJJ-UT        |
| Siti Marlina   | siti@ut.ac.id      | siti123    | Puslaba         |
| Doni Setiawan  | doni@ut.ac.id      | doni123    | Fakultas        |
| Admin SITTA    | admin@ut.ac.id     | admin123   | Administrator   |

---

## 📄 Halaman & Fitur

### 1. `login.html` — Login
- Validasi email & password (inline error + toast notification)
- Modal **"Email/Password Salah"** jika kredensial tidak cocok
- Modal **"Lupa Password"** (simulasi kirim email reset)
- Modal **"Daftar Akun"** dengan validasi form lengkap
- Session disimpan di `localStorage`

### 2. `dashboard.html` — Dashboard
- Greeting dinamis berdasarkan jam lokal (**Pagi / Siang / Sore / Malam**)
- Kartu statistik: total DO, bahan ajar, transaksi, ekspedisi
- Navigasi cepat ke semua halaman
- Tabel 5 transaksi terbaru

### 3. `tracking.html` — Tracking Pengiriman
- Cari berdasarkan **Nomor Delivery Order (DO)**
- Visualisasi **5-step progress bar** (Dipesan → Diproses → Dikemas → Dikirim → Diterima)
- Timeline detail pengiriman, ekspedisi, jenis paket, total pembayaran
- Auto-isi nomor DO jika diteruskan dari halaman Histori

### 4. `stok.html` — Stok Bahan Ajar
- Tabel dinamis dari `dataBahanAjar` di `js/data.js`
- **Tambah** baris baru via form (DOM manipulation)
- **Edit** data baris via modal
- **Hapus** baris dengan konfirmasi modal
- Pencarian & filter berdasarkan jenis
- Indikator warna stok (Aman / Terbatas / Kritis)
- Ekspor tabel ke **CSV**

### 5. `laporan.html` — Laporan
- **Tab 1 — Monitoring Progress DO:** progress bar per nomor DO
- **Tab 2 — Rekap Bahan Ajar:** bar chart (per UPBJJ, per Bahan Ajar, per Ekspedisi, per Stok) murni CSS tanpa library
- Tombol cetak (`window.print()`)

### 6. `histori.html` — Histori Transaksi
- Tabel seluruh transaksi dari `dataHistori`
- Pencarian, filter status, filter periode
- Sorting kolom (klik header)
- Modal detail transaksi lengkap
- Tombol **"Cek Tracking"** → redirect ke `tracking.html` dengan auto-fill nomor DO
- Ekspor ke **CSV**

---

## 🛠️ Teknologi

| Teknologi  | Penggunaan |
|------------|------------|
| HTML5      | Struktur semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) |
| CSS3       | External (`style.css`), Internal (`<style>`), Inline (`style="..."`) |
| JavaScript | Manipulasi DOM, validasi form, modal, toast, CSV export |
| localStorage | Manajemen sesi login antar halaman |

> Tidak menggunakan framework, library pihak ketiga, atau back-end.

---

## 📌 Catatan

- Seluruh data bersifat **dummy/simulasi** — tidak ada koneksi ke database atau server.
- Data tidak persisten antar sesi: perubahan di halaman Stok akan hilang saat halaman di-refresh.
- File `data.js` di root folder adalah file asli dari lampiran tugas (diabaikan); yang digunakan oleh aplikasi adalah `js/data.js`.

---

## ⚖️ Lisensi

Proyek ini dilisensikan di bawah **MIT Non-Commercial License**.
Kode boleh digunakan, dipelajari, dan dimodifikasi **hanya untuk keperluan pendidikan dan non-komersial**.
**Dilarang keras** menjual, memonetisasi, atau menggunakan proyek ini untuk kepentingan bisnis dalam bentuk apapun.

Lihat file [LICENSE](./LICENSE) untuk detail lengkap.

---

*© 2026 Arif Ilham Perdana (NIM 053350228) — Universitas Terbuka*
