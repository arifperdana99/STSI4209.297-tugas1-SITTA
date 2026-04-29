/* =====================================================
   SITTA - Data Dummy (data.js)
   Sistem Informasi Tata Kelola Bahan Ajar UT
   ===================================================== */

"use strict";

/* ---------- DATA PENGGUNA ---------- */
var dataPengguna = [
  { id: 1, nama: "Rina Wulandari",  email: "rina@ut.ac.id",  password: "rina123",  role: "UPBJJ-UT",       lokasi: "UPBJJ Jakarta"  },
  { id: 2, nama: "Agus Pranoto",    email: "agus@ut.ac.id",  password: "agus123",  role: "UPBJJ-UT",       lokasi: "UPBJJ Makassar" },
  { id: 3, nama: "Siti Marlina",    email: "siti@ut.ac.id",  password: "siti123",  role: "Puslaba",        lokasi: "Pusat"          },
  { id: 4, nama: "Doni Setiawan",   email: "doni@ut.ac.id",  password: "doni123",  role: "Fakultas",       lokasi: "FISIP"          },
  { id: 5, nama: "Admin SITTA",     email: "admin@ut.ac.id", password: "admin123", role: "Administrator",  lokasi: "Pusat"          }
];

/* ---------- DATA BAHAN AJAR ---------- */
var dataBahanAjar = [
  { kodeLokasi: "0TMP01",     kodeBarang: "ASIP4301", namaBarang: "Pengantar Ilmu Komunikasi",   jenisBarang: "BMP", edisi: "2", stok: 548, cover: "assets/pengantar_komunikasi.jpg"  },
  { kodeLokasi: "0JKT01",     kodeBarang: "EKMA4216", namaBarang: "Manajemen Keuangan",           jenisBarang: "BMP", edisi: "3", stok: 392, cover: "assets/manajemen_keuangan.jpg"    },
  { kodeLokasi: "0SBY02",     kodeBarang: "EKMA4310", namaBarang: "Kepemimpinan",                 jenisBarang: "BMP", edisi: "1", stok: 278, cover: "assets/kepemimpinan.jpg"           },
  { kodeLokasi: "0MLG01",     kodeBarang: "BIOL4211", namaBarang: "Mikrobiologi Dasar",           jenisBarang: "BMP", edisi: "2", stok: 165, cover: "assets/mikrobiologi.jpg"           },
  { kodeLokasi: "0UPBJJBDG",  kodeBarang: "PAUD4401", namaBarang: "Perkembangan Anak Usia Dini", jenisBarang: "BMP", edisi: "4", stok: 204, cover: "assets/paud_perkembangan.jpeg"      }
];

/* ---------- DATA TRACKING ---------- */
var dataTracking = {
  "2023001234": {
    nomorDO: "2023001234",
    nama: "Rina Wulandari",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE",
    tanggalKirim: "2025-08-25",
    paket: "0JKT01",
    total: "Rp 180.000",
    perjalanan: [
      { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka" },
      { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: TANGERANG SELATAN" },
      { waktu: "2025-08-25 18:32:10", keterangan: "Diteruskan ke Kantor Jakarta Selatan" }
    ]
  },
  "2023005678": {
    nomorDO: "2023005678",
    nama: "Agus Pranoto",
    status: "Terkirim",
    ekspedisi: "Pos Indonesia",
    tanggalKirim: "2025-08-25",
    paket: "0UPBJJBDG",
    total: "Rp 220.000",
    perjalanan: [
      { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka" },
      { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: TANGERANG SELATAN" },
      { waktu: "2025-08-25 16:30:10", keterangan: "Diteruskan ke Kantor Kota Bandung" },
      { waktu: "2025-08-26 12:15:33", keterangan: "Tiba di Hub: Kota BANDUNG" },
      { waktu: "2025-08-26 15:06:12", keterangan: "Proses antar ke Cimahi" },
      { waktu: "2025-08-26 20:00:00", keterangan: "Selesai Antar. Penerima: Agus Pranoto" }
    ]
  }
};

/* ---------- DATA HISTORI TRANSAKSI ---------- */
var dataHistori = [
  { id: 1, nomorDO: "2023001234", tanggal: "2025-08-25", upbjj: "UPBJJ Jakarta",   bahan: "Manajemen Keuangan (EKMA4216)",           jumlah: 50, ekspedisi: "JNE",          status: "Dalam Perjalanan", total: "Rp 180.000" },
  { id: 2, nomorDO: "2023005678", tanggal: "2025-08-25", upbjj: "UPBJJ Bandung",   bahan: "Perkembangan Anak Usia Dini (PAUD4401)", jumlah: 30, ekspedisi: "Pos Indonesia", status: "Terkirim",         total: "Rp 220.000" },
  { id: 3, nomorDO: "2022009876", tanggal: "2025-07-10", upbjj: "UPBJJ Surabaya",  bahan: "Kepemimpinan (EKMA4310)",                 jumlah: 45, ekspedisi: "TIKI",         status: "Terkirim",         total: "Rp 310.000" },
  { id: 4, nomorDO: "2022007654", tanggal: "2025-06-15", upbjj: "UPBJJ Malang",    bahan: "Mikrobiologi Dasar (BIOL4211)",            jumlah: 20, ekspedisi: "JNE",          status: "Terkirim",         total: "Rp 145.000" },
  { id: 5, nomorDO: "2022003210", tanggal: "2025-09-01", upbjj: "UPBJJ Makassar",  bahan: "Pengantar Ilmu Komunikasi (ASIP4301)",    jumlah: 60, ekspedisi: "Pos Indonesia", status: "Diproses",         total: "Rp 270.000" }
];

/* ---------- DATA LAPORAN ---------- */
var dataLaporan = [
  { nomorDO: "2023001234", upbjj: "UPBJJ Jakarta",  bahan: "Manajemen Keuangan",           kode: "EKMA4216", jumlah: 50, tanggalOrder: "2025-08-20", tanggalKirim: "2025-08-25", ekspedisi: "JNE",          progress: 60,  status: "Dalam Perjalanan" },
  { nomorDO: "2023005678", upbjj: "UPBJJ Bandung",  bahan: "Perkembangan Anak Usia Dini",  kode: "PAUD4401", jumlah: 30, tanggalOrder: "2025-08-20", tanggalKirim: "2025-08-25", ekspedisi: "Pos Indonesia", progress: 100, status: "Terkirim"         },
  { nomorDO: "2022009876", upbjj: "UPBJJ Surabaya", bahan: "Kepemimpinan",                  kode: "EKMA4310", jumlah: 45, tanggalOrder: "2025-07-05", tanggalKirim: "2025-07-10", ekspedisi: "TIKI",         progress: 100, status: "Terkirim"         },
  { nomorDO: "2022007654", upbjj: "UPBJJ Malang",   bahan: "Mikrobiologi Dasar",            kode: "BIOL4211", jumlah: 20, tanggalOrder: "2025-06-10", tanggalKirim: "2025-06-15", ekspedisi: "JNE",          progress: 100, status: "Terkirim"         },
  { nomorDO: "2022003210", upbjj: "UPBJJ Makassar", bahan: "Pengantar Ilmu Komunikasi",     kode: "ASIP4301", jumlah: 60, tanggalOrder: "2025-08-28", tanggalKirim: "-",          ekspedisi: "-",            progress: 20,  status: "Diproses"        }
];
