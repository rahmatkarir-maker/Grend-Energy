# GREEN ENERGY - Platform Penjualan, CRM & Manajemen Proyek PLTS

**GREEN ENERGY** adalah platform digital *production-ready* terintegrasi yang dibangun untuk memenuhi seluruh siklus bisnis energi surya (Pembangkit Listrik Tenaga Surya - PLTS), mulai dari katalog produk & paket, kalkulator teknis & finansial PLTS, penangkapan prospek (CRM Leads), survei teknis lokasi, pembuatan Quotation otomatis, penerbitan Order & Invoice, verifikasi pembayaran bertahap (DP & Pelunasan), hingga pelacakan progres instalasi lapangan oleh tim teknisi.

---

## 1. Arsitektur & Teknologi (Tech Stack)

### Frontend
- **Framework & Runtime:** React 18 + TypeScript + Vite
- **Styling & UI:** Tailwind CSS + Desain Sistem Brand Green Energy (#14532D, #16A34A, #86EFAC)
- **Komponen & Ikon:** Lucide React
- **Routing:** React Router DOM (v7) dengan *Role-based Protected Routes*
- **Visualisasi & Grafik:** Recharts (Trend Omzet & Leads Bulanan, Distribusi Sistem PLTS)
- **Ekspor Dokumen:**
  - **PDF:** jsPDF + jspdf-autotable (Cetak Surat Penawaran Resmi / Quotation)
  - **Excel:** SheetJS (xlsx) (Ekspor Rekap Laporan Finansial & Proyek)

### Backend & Database (Supabase PostgreSQL)
- **PostgreSQL Database:** Skema relasional terstruktur dengan UUIDv4, trigger otomatis `updated_at`, dan sequence penomoran dokumen unik (`CUST-`, `LEAD-`, `QUO-`, `ORD-`, `INV-`, `PAY-`, `PRJ-`, `TECH-`).
- **Supabase Authentication:** Manajemen user dengan Role-Based Access Control (Super Admin, Admin, Sales, Finance, Project Manager, Technician, Customer).
- **Row Level Security (RLS):** Kebijakan isolasi data ketat di level PostgreSQL (Customer hanya dapat melihat data miliknya; Staff memiliki akses sesuai peran).
- **Supabase Storage:** Konfigurasi 8 bucket terisolasi (*product-images*, *package-images*, *article-images*, *company-assets*, *customer-documents*, *payment-proofs*, *survey-documents*, *project-documents*).

---

## 2. Struktur Modul & Fitur

### A. Public Website (`/`)
1. **Beranda (`/`):** Hero section, nilai keunggulan surya, paket terpopuler, alur kerja 4 tahap, dan CTA konsultasi.
2. **Kalkulator PLTS (`/kalkulator`):** Perhitungan interaktif estimasi kapasitas (kWp), jumlah modul panel surya 550Wp, kapasitas inverter, estimasi penghematan bulanan (Rp), estimasi balik modal (BEP dalam tahun), dan reduksi emisi CO2 (Ton/Tahun).
3. **Formulir Konsultasi & Survei (`/konsultasi`):** Pengajuan data kelistrikan atap secara online, otomatis menghasilkan kode tiket lead CRM unik dan integrasi tombol WhatsApp Click-to-Chat otomatis.
4. **Katalog Produk (`/produk`):** Pencarian & filter komponen resmi (Panel Surya, Inverter On-Grid/Hybrid, Baterai LiFePO4).
5. **Paket PLTS Siap Pasang (`/paket-plts`):** Paket lengkap On-Grid, Hybrid, dan Komersial 3-Phasa termasuk jasa instalasi & sertifikasi laik operasi (SLO).
6. **Edukasi & Artikel (`/artikel`):** Panduan regulasi dan teknis PLTS atap.
7. **Tentang Kami (`/tentang-kami`) & Kontak (`/kontak`):** Profil legalitas, alamat kantor, dan saluran komunikasi resmi.

### B. Otentikasi & Hak Akses
1. **Halaman Masuk (`/login`):** Otentikasi Supabase dengan pengalihan otomatis berdasarkan peran pengguna. Disediakan tombol jalan pintas akun demonstrasi (*Super Admin* & *Pelanggan*).
2. **Halaman Pendaftaran (`/register`):** Pendaftaran mandiri pelanggan terverifikasi.

### C. Customer Portal (`/customer/*`)
1. **Ringkasan Dashboard (`/customer/dashboard`):** Informasi status penawaran, pesanan aktif, ringkasan tagihan, dan kemajuan instalasi atap secara langsung.
2. **Penawaran Saya (`/customer/quotations`):** Tinjau rincian biaya penawaran, setujui penawaran, dan unduh dokumen Quotation resmi dalam format PDF.
3. **Konfirmasi Pembayaran (`/customer/payments`):** Panduan rekening giro resmi dan pengunggahan bukti transfer uang muka / pelunasan ke Finance.
4. **Pelacakan Proyek Lapangan (`/customer/projects`):** Pemantauan tahapan milestone (Survei -> Material -> Instalasi -> Commissioning & SLO) dan pembaruan catatan teknisi.

### D. Admin & Operational Console (`/admin/*`)
1. **Dashboard Eksekutif (`/admin/dashboard`):** Grafik bar omzet penjualan & prospek bulanan, chart donat distribusi tipe PLTS, dan kartu KPI bisnis.
2. **Manajemen Produk (`/admin/products`):** Operasi CRUD lengkap dengan modal dialog untuk menambah, mengedit, dan menghapus komponen & harga.
3. **CRM & Leads (`/admin/leads`):** Manajemen prospek calon pelanggan baru, penjadwalan survei, dan pembaruan status prospek (Won/Lost).
4. **Surat Penawaran (`/admin/quotations`):** Pembuatan penawaran harga dan cetak PDF langsung.
5. **Verifikasi Pembayaran (`/admin/payments`):** Otorisasi bukti transfer perbankan sebelum pengerjaan proyek dimulai.
6. **Laporan & Ekspor (`/admin/reports`):** Rekapitulasi finansial dan ekspor file spreadsheet Excel (`.xlsx`).

---

## 3. Menjalankan Aplikasi Secara Lokal

### Prasyarat
- Node.js (versi 18 ke atas) & npm

### Langkah Instalasi
```bash
# 1. Pasang seluruh dependensi proyek
npm install

# 2. Atur environment variables (file .env)
# Salin contoh .env.example
cp .env.example .env

# 3. Jalankan server pengembangan Vite
npm run dev
```
Akses aplikasi melalui browser di `http://localhost:5173`.

---

## 4. Konfigurasi Database Supabase

Seluruh migrasi skema database tersedia di direktori `supabase/`:
- `supabase/migrations/20260226000001_initial_schema.sql` (Seluruh tabel utama, tipe ENUM, dan index)
- `supabase/migrations/20260226000002_functions_and_triggers.sql` (Sequence & Trigger pembuatan kode otomatis)
- `supabase/migrations/20260226000003_row_level_security.sql` (Row Level Security / RLS policies untuk semua role)
- `supabase/migrations/20260226000004_storage_policies.sql` (Bucket dan storage policy)
- `supabase/seed.sql` (Data inisialisasi awal produk, paket, kategori, artikel, dan pengaturan)

Untuk menerapkan migrasi ke project Supabase Anda:
1. Buka dashboard proyek Supabase Anda di [supabase.com](https://supabase.com).
2. Buka menu **SQL Editor**.
3. Jalankan file migrasi secara berurutan mulai dari `000001` hingga `000004`, lalu jalankan `seed.sql`.

---

## 5. Deployment ke Vercel

Proyek ini telah dikonfigurasi siap pakai untuk Vercel melalui file `vercel.json` dengan penanganan fallback routing SPA.

### Perintah Build Produksi
```bash
npm run build
```
Hasil build berada di direktori `dist/` dan telah diverifikasi lulus kompilasi TypeScript dan Vite tanpa error.
