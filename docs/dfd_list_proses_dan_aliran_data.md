# Panduan & List Komponen DFD: Sistem Distribusi Buku

Disusun selaras dengan [erd_tabel_dan_field.md](file:///C:/Users/sandi/.gemini/antigravity/brain/910c6265-c825-46f9-ae32-1182e3a5c92c/erd_tabel_dan_field.md) (35 tabel). Bisa langsung dipakai untuk menggambar di draw.io, Lucidchart, StarUML, atau Figma.

---

## 1. Entitas Eksternal (External Entities)

| Kode | Nama Entitas | Peran |
|---|---|---|
| E1 | **Partner** | Toko/reseller yang mendaftar, memesan buku (e-commerce pakai resi atau offline ke alamat usaha), bayar tagihan, retur, dan chat. |
| E2 | **Admin Gudang** | Kelola katalog buku, variasi, gambar, stok per buku, cetak resi, serah terima ambil di toko, inspeksi retur, dan laporan gudang. |
| E3 | **Admin Keuangan** | Verifikasi bukti pembayaran, kelola batas kredit, piutang, penanganan tagihan, dan potongan tagihan. |
| E4 | **Super Admin / CS** | Menyetujui akun partner, mengatur role/hak akses, serta mengambil alih sesi chat (*handoff*) dari chatbot. |
| E5 | **Chatbot / Mesin AI** | Menjawab pesan awal partner secara otomatis dan meneruskan ke CS/Admin saat butuh bantuan manusia. |
| E6 | **Layanan Notifikasi** | Gateway Email / WhatsApp / SMS untuk mengirim pengingat tagihan. |

---

## 2. Data Store (Dipetakan ke Tabel ERD)

Pengelompokan ini menjaga DFD tetap rapi namun tetap konsisten dengan 35 tabel di ERD.

| Kode | Nama Data Store | Tabel ERD Terkait |
|---|---|---|
| D1 | Data Akun & Hak Akses | `users`, `roles`, `permissions`, `role_permissions`, `notification_preferences` |
| D2 | Data Partner & Kredit | `partners`, `partner_credits` |
| D3 | Data Katalog Buku | `books`, `categories`, `publishers`, `authors`, `book_authors`, `book_images`, `book_variation_groups`, `book_variation_options`, `book_variants` |
| D4 | Data Stok & Mutasi | `stocks`, `stock_movements` |
| D5 | Data Keranjang | `carts`, `cart_items` |
| D6 | Data Pesanan | `orders`, `order_items` |
| D7 | Data Pengiriman / Resi | `shipments` |
| D8 | Data Invoice & Pembayaran | `invoices`, `payments`, `payment_methods` |
| D9 | Data Buku Besar Piutang | `ar_ledger_entries` |
| D10 | Data Penagihan & Pengingat | `collection_cases`, `billing_reminders` |
| D11 | Data Retur & Potongan | `return_requests`, `return_items`, `credit_notes` |
| D12 | Data Ekspor Laporan | `report_exports` |
| D13 | Data Chat & Pesan | `chat_sessions`, `messages` |

---

## 3. DFD Level 0 (Diagram Konteks)

**Sistem Utama:** `0.0 Sistem Distribusi Buku & Portal Partner`

| Dari / Ke Entitas | Aliran Data Masuk (Input ke Sistem) | Aliran Data Keluar (Output dari Sistem) |
|---|---|---|
| **Partner** | Data pendaftaran, data login, pembaruan profil & data usaha, permintaan ganti password, pilihan buku/variasi & keranjang, checkout pesanan (cara bayar, metode terima, resi unggahan/catatan), bukti pembayaran, permintaan batal (≤24 jam), pengajuan retur, preferensi notifikasi, pesan chat | Status persetujuan akun, info katalog & stok tersedia, rincian kredit, ringkasan keranjang, status & detail pesanan, invoice & PDF + QR kode pengambilan, rincian tagihan & riwayat bayar, pengingat tagihan, status retur & potongan tagihan, balasan chat/chatbot |
| **Admin Gudang** | Data buku (judul, HPP, harga, metadata, variasi, gambar), penyesuaian stok & batas minimum, konfirmasi cetak resi, konfirmasi "Sudah Diambil" (scan QR), hasil inspeksi retur, filter & permintaan ekspor laporan | Daftar buku & peringatan stok rendah/habis, riwayat mutasi stok, daftar resi belum dicetak & histori, label pengiriman/resi, laporan stok & persediaan, file laporan (XLSX/CSV/PDF) |
| **Admin Keuangan** | Keputusan verifikasi/tolak bukti bayar & nominal aktual, pembaruan batas kredit, data penanganan tagihan & janji bayar, penerbitan potongan tagihan (*credit note*) | Bukti pembayaran masuk, rincian invoice & jatuh tempo, buku besar piutang (`AR`), daftar kasus tagihan, laporan penjualan & piutang |
| **Super Admin / CS** | Persetujuan/penolakan akun partner, pengaturan role & permission, balasan chat pasca *handoff*, penutupan sesi chat | Daftar akun partner menunggu persetujuan, daftar sesi chat menunggu agen (`waiting_agent`), riwayat percakapan, ringkasan operasional |
| **Chatbot / Mesin AI** | Balasan otomatis, sinyal permintaan *handoff* | Pesan masuk dari partner, konteks sesi chat |
| **Layanan Notifikasi** | Status pengiriman (`sent`/`failed`/`read`) | Permintaan kirim pengingat (Email/WA/SMS) |

---

## 4. DFD Level 1 (9 Proses Utama)

| No | Nama Proses | Input (dari → data) | Data Store | Output (ke → data) |
|---|---|---|---|---|
| **1.0** | **Manajemen Akun, Profil & Hak Akses** | Partner → data daftar, login, edit profil/usaha, ganti password, preferensi notif<br>Super Admin → persetujuan akun, konfigurasi role & permission | D1 (R/W), D2 (R/W) | Partner → status akun, sesi login, profil usaha<br>Super Admin → daftar pendaftar pending, matriks hak akses |
| **2.0** | **Manajemen Katalog & Variasi Buku** | Admin Gudang → tambah/edit buku, HPP, harga, kategori, penerbit, penulis, variasi, gambar<br>Partner → kata kunci pencarian / filter katalog | D3 (R/W), D4 (R) | Admin Gudang → status simpan katalog<br>Partner → daftar & detail buku beserta stok tersedia |
| **3.0** | **Manajemen Stok Gudang** | Admin Gudang → adjustment stok masuk/keluar/koreksi, update minimum stok<br>Proses 4.0 → sinyal reservasi/pelepasan/pengurangan stok | D3 (R), D4 (R/W) | Admin Gudang → status stok aman/rendah/habis, riwayat mutasi (`stock_movements`) |
| **4.0** | **Keranjang, Pesanan & Pengiriman/Resi** | Partner → tambah/ubah/kosongkan keranjang, periksa keranjang, checkout (pickup / delivery pakai resi atau alamat usaha), unggah resi, batal ≤24 jam<br>Admin Gudang → konfirmasi cetak resi, scan QR "Sudah Diambil" | D2 (R), D3 (R), D4 (R/W), D5 (R/W), D6 (R/W), D7 (R/W) | Partner → ringkasan keranjang, nomor & status pesanan (`ORD-...`)<br>Admin Gudang → daftar resi belum dicetak, label pengiriman<br>Proses 5.0 → data pesanan baru untuk pembuatan invoice |
| **5.0** | **Invoice, Pembayaran & Kredit** | Proses 4.0 → pesanan baru<br>Partner → unggah bukti bayar, unduh PDF invoice<br>Admin Keuangan → verifikasi/tolak bukti bayar, nominal terverifikasi, atur batas kredit | D2 (R/W), D6 (R/W), D8 (R/W), D9 (W) | Partner → invoice (`INV-...`), QR kode pengambilan, sisa kredit, status bayar<br>Admin Keuangan → antrian bukti bayar<br>Proses 6.0 → status jatuh tempo & pelunasan |
| **6.0** | **Piutang, Penanganan & Pengingat Tagihan** | Proses 5.0 → update invoice & pelunasan<br>Admin Keuangan → update kasus penanganan, janji bayar<br>Layanan Notifikasi → status kirim pesan | D1 (R), D2 (R), D8 (R), D9 (R), D10 (R/W) | Layanan Notifikasi → instruksi kirim pengingat (Email/WA/SMS)<br>Partner → rincian perubahan tagihan, status penanganan, riwayat pengingat |
| **7.0** | **Retur & Potongan Tagihan** | Partner → pengajuan retur & alasan<br>Admin Gudang → hasil inspeksi barang (baik/rusak, qty diterima)<br>Admin Keuangan → persetujuan potongan/refund | D4 (R/W), D6 (R), D9 (W), D11 (R/W) | Partner → status retur, nilai potongan/sisa *credit note*<br>Admin Gudang → daftar retur masuk |
| **8.0** | **Laporan & Ekspor Data** | Partner / Admin Gudang / Admin Keuangan → jenis laporan, rentang tanggal, filter, format (XLSX/CSV/PDF) | D1 (R), D4 (R), D6 (R), D8 (R), D9 (R), D10 (R), D11 (R), D12 (R/W) | Peminta laporan → tampilan ringkasan laporan, status & tautan unduh file laporan |
| **9.0** | **Layanan Chat & Chatbot** | Partner → buka sesi, kirim pesan/lampiran<br>Chatbot → balasan otomatis, sinyal *handoff*<br>CS/Admin → ambil alih sesi, balas pesan, tutup sesi | D1 (R), D2 (R), D13 (R/W) | Partner → balasan bot/CS, status baca & sesi<br>Chatbot → pesan masuk & konteks<br>CS/Admin → daftar sesi `waiting_agent`, riwayat pesan |

*(Keterangan: R = Read, W = Write)*

### Contoh DFD
```mermaid
flowchart LR
    P["Partner"] --> P1["1.0 Akun & Profil"]
    P --> P4["4.0 Keranjang & Pesanan"]
    P --> P5["5.0 Invoice & Pembayaran"]
    P --> P9["9.0 Chat & Chatbot"]

    AG["Admin Gudang"] --> P2["2.0 Katalog Buku"]
    AG --> P3["3.0 Stok Gudang"]
    AG --> P4
    AG --> P8["8.0 Laporan & Ekspor"]

    AK["Admin Keuangan"] --> P5
    AK --> P6["6.0 Piutang & Pengingat"]
    AK --> P7["7.0 Retur & Potongan"]

    SA["Super Admin / CS"] --> P1
    SA --> P9

    BOT["Chatbot / AI"] <--> P9
    NOTIF["Layanan Notifikasi"] <-- P6

    P4 -->|"Pesanan baru"| P5
    P4 <-->|"Reserve / release stok"| P3
    P5 -->|"Status tagihan"| P6
    P7 -->|"Restok barang baik"| P3
    P7 -->|"Credit note"| P6
```

---

## 5. Rincian DFD Level 2 (Untuk Proses Inti)

Jika proyek/skripsi kamu membutuhkan Level 2, 3 proses ini paling cocok untuk dipecah:

### Level 2 — Proses 4.0 (Keranjang, Pesanan & Resi)
- **4.1 Kelola Keranjang** — tambah/ubah/hapus item, validasi harga & stok terbaru (`D3`, `D4`, `D5`).
- **4.2 Buat Pesanan & Reservasi Stok** — buat `orders` & `order_items`, tahan stok (`reserved_qty` di `D4`), tahan kredit (`D2`), kosongkan keranjang (`D5`).
- **4.3 Buat Data Pengiriman / Resi** — bedakan skenario:
  - `pickup` (Ambil di Toko) → tanpa alamat kirim, tunggu scan QR di `5.0`.
  - `auto` / `partner_upload` (resi e-commerce) → simpan data pembeli e-commerce & file resi di `D7`.
  - `partner_address` (offline/tanpa resi) → snapshot alamat usaha dari `D2` ke `D7`.
- **4.4 Cetak & Serah Terima** — tandai resi dicetak (`D7`) atau scan QR "Sudah Diambil" (`D8`).
- **4.5 Pembatalan Pesanan (≤24 jam)** — cek syarat belum diproses gudang & pembayaran belum diverifikasi, lalu lepas stok & kredit.

### Level 2 — Proses 5.0 (Invoice, Pembayaran & Kredit)
- **5.1 Terbitkan Invoice & QR Pengambilan** — buat `invoices` (`INV-...`), catat debit di `ar_ledger_entries` (`D9`).
- **5.2 Unggah Bukti Pembayaran** — simpan file bukti (`payments`) dengan status `pending_verification`.
- **5.3 Verifikasi Pembayaran & Update Kredit** — Admin Keuangan isi `verified_amount`; update `paid_amount`, `outstanding_amount`, status invoice (`partial`/`paid`), kurangi `used_amount` kredit (`D2`), dan catat kredit di `D9`.
- **5.4 Unduh PDF Invoice** — generate PDF dari `D6` & `D8`.

### Level 2 — Proses 9.0 (Layanan Chat & Chatbot)
- **9.1 Mulai & Kelola Sesi Chat** — buat `chat_sessions` (`handled_by = bot`, `status = open`) di `D13`.
- **9.2 Proses Pesan & Balasan Otomatis** — simpan pesan partner (`D13`), teruskan ke **Chatbot/AI**, simpan balasan (`sender_type = bot`).
- **9.3 Handoff ke Agen Manusia** — ubah `status = waiting_agent`, set `handoff_at`, tugaskan `assigned_agent_id` (`D1`, `D13`).
- **9.4 Balasan CS/Admin & Penutupan Sesi** — simpan balasan manusia, update `is_read`, set `status = closed` & `ended_at`.
