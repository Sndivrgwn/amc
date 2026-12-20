# Rancangan ERD: Sistem Distribusi Buku (Portal Partner + Admin Gudang)

Disusun dari 45 screenshot di `d:\Programming\Project\amc\Screenshoot Website` (login/daftar, 27 halaman User/Partner, 16 halaman Warehouse).

**Legenda kolom "Sumber":**
- ✅ = field terlihat langsung di screenshot (form, tabel, atau kartu)
- 🔶 = inferensi: dibutuhkan agar fitur di layar bisa jalan (FK, status, timestamp, atau menu yang belum ada halamannya)

> [!NOTE]
> Tipe data memakai gaya PostgreSQL/MySQL umum. ID pesanan dan invoice di breadcrumb berbentuk UUID (`01a27eb3-106b-73a5-...`), jadi PK utama memakai `uuid`. Untuk tabel master boleh pakai `bigint` auto increment.

---

## 1. Akun & Hak Akses

### `roles`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| code | varchar(50) unique | `partner`, `warehouse_admin`, `finance_admin`, `super_admin` | ✅ label "Pengguna", "Warehouse Admin" |
| name | varchar(100) | | 🔶 |

### `permissions` dan `role_permissions`
Menu muncul "sesuai hak akses akun" dan laporan menolak akses dengan pesan "Anda tidak memiliki izin".
| Tabel | Field |
|---|---|
| permissions | id PK, code (mis. `book.create`, `stock.adjust`, `report.stock.view`), name 🔶 |
| role_permissions | role_id FK, permission_id FK (PK gabungan) 🔶 |

### `users`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | 🔶 |
| role_id | FK → roles | | 🔶 |
| full_name | varchar(150) | Nama Lengkap | ✅ daftar, edit profil |
| username | varchar(50) unique | | ✅ daftar |
| email | varchar(150) unique | Email login, tidak bisa diubah | ✅ |
| phone | varchar(20) unique null | Nomor Telepon; login bisa pakai email atau HP | ✅ login, edit profil |
| password_hash | varchar(255) | Min. 8 karakter, huruf besar/kecil, angka | ✅ |
| avatar_url | varchar(500) null | Foto profil (untuk chat & akun) | ✅ fitur chat |
| is_online | boolean default false | Status online (untuk admin/agent chat) | ✅ fitur chat |
| status | enum | `pending_approval`, `active`, `inactive`, `rejected`. Akun partner baru harus disetujui Admin | ✅ teks di halaman daftar |
| approved_by | FK → users null | | 🔶 |
| approved_at | timestamp null | | 🔶 |
| password_changed_at | timestamp null | Fitur Ganti Password | 🔶 |
| last_login_at | timestamp null | | 🔶 |
| created_at, updated_at | timestamp | | 🔶 |

---

## 2. Partner & Kredit

### `partners` (Data Usaha)
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | 🔶 |
| user_id | FK → users unique | Pemilik akun partner | 🔶 |
| business_name | varchar(150) | Nama Usaha / Nama Akun Seller ("sudut tulis shopee") | ✅ |
| business_phone | varchar(20) null | Telepon Usaha | ✅ |
| pic_name | varchar(150) null | Nama PIC / Penanggung Jawab | ✅ |
| pic_phone | varchar(20) null | Telepon PIC | ✅ |
| address | text null | Alamat Usaha (dipakai juga sebagai alamat pengiriman) | ✅ |
| city | varchar(100) null | Kota | ✅ |
| province | varchar(100) null | Provinsi | ✅ |
| notes | text null | Catatan | ✅ |
| status | enum | `active`, `inactive`, `suspended` ("Partner Aktif") | ✅ |
| created_at, updated_at | timestamp | | 🔶 |

### `partner_credits` (Kredit)
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| partner_id | FK → partners unique | | 🔶 |
| credit_limit | decimal(15,2) | Batas Kredit (Rp 10.000.000) | ✅ |
| used_amount | decimal(15,2) | Kredit Terpakai | ✅ |
| reserved_amount | decimal(15,2) | Kredit Ditahan / untuk Pesanan Berjalan | ✅ |
| available_amount | decimal(15,2) *generated* | `limit − used − reserved` = Sisa Kredit | ✅ |
| status | enum | `active`, `frozen` | ✅ "Status: Aktif" |
| updated_at | timestamp | | 🔶 |

---

## 3. Katalog Buku

### `categories`
| Field | Tipe | Sumber |
|---|---|---|
| id | bigint PK | 🔶 |
| name | varchar(100) unique | ✅ PENDIDIKAN, Kamus, paperback |
| slug | varchar(120) | 🔶 |

### `publishers`
| Field | Tipe | Sumber |
|---|---|---|
| id | bigint PK | 🔶 |
| name | varchar(150) | ✅ Publisher/Penerbit |

### `authors` dan `book_authors`
Form "Authors (Opsional)" bisa lebih dari satu, jadi relasinya many-to-many.
| Tabel | Field | Sumber |
|---|---|---|
| authors | id PK, name | ✅ |
| book_authors | book_id FK, author_id FK, sort_order (PK: book_id + author_id) | 🔶 |

### `books`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | 🔶 |
| title | varchar(255) | Judul (wajib) | ✅ |
| subtitle | varchar(255) null | | ✅ |
| sku | varchar(64) unique null | | ✅ |
| isbn | varchar(20) unique null | | ✅ |
| category_id | FK → categories null | | ✅ |
| publisher_id | FK → publishers null | | ✅ |
| hpp | decimal(15,2) null | Harga Pokok Produk (tidak ada tabel harga khusus partner) | 🔶 konfirmasi |
| price | decimal(15,2) | Harga (retail) | ✅ |
| discount_price | decimal(15,2) null | Harga Diskon | ✅ |
| cover_type | enum | `paperback`, `hardcover`, ... | ✅ |
| language | varchar(50) | Bahasa (Indonesia, GERMAN) | ✅ |
| page_count | int null | Jumlah Halaman | ✅ |
| weight_gram | int null | Berat Gram | ✅ |
| publish_year | smallint null | Tahun Terbit | ✅ |
| description | text null | Deskripsi Buku | ✅ |
| status | enum | `draft`, `active`, `inactive` | ✅ |
| created_by | FK → users | | 🔶 |
| created_at, updated_at | timestamp | Kolom "Dibuat" | ✅ |
| deleted_at | timestamp null | Soft delete ("hapus") | 🔶 |

### `book_images`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| book_id | FK → books | | 🔶 |
| file_url | varchar(500) | JPG/PNG/WEBP | ✅ |
| alt_text | varchar(255) null | | ✅ |
| is_primary | boolean | "Jadikan gambar utama" / badge Primary | ✅ |
| sort_order | int | | 🔶 |
| created_at | timestamp | | 🔶 |

### Variasi produk (model Shopee: grup → opsi → kombinasi SKU)
"Sama seperti Shopee: buat kelompok seperti Edisi dan Ukuran, lalu isi harga setiap kombinasi."

**`book_variation_groups`**
| Field | Tipe | Sumber |
|---|---|---|
| id | bigint PK | 🔶 |
| book_id | FK → books | 🔶 |
| name | varchar(50) | ✅ "EDISI" |
| position | tinyint (1 atau 2) | 🔶 |

**`book_variation_options`**
| Field | Tipe | Sumber |
|---|---|---|
| id | bigint PK | 🔶 |
| group_id | FK → book_variation_groups | 🔶 |
| value | varchar(100) | ✅ ARENA A1, ARENA A2, ARENA B1 |
| position | int | 🔶 |

**`book_variants`**
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | 🔶 |
| book_id | FK → books | | 🔶 |
| option1_id | FK → book_variation_options | | 🔶 |
| option2_id | FK → book_variation_options null | | 🔶 |
| sku | varchar(64) null | | 🔶 |
| price | decimal(15,2) | Harga per kombinasi (Rp 60.500 s.d. Rp 108.100) | ✅ |
| discount_price | decimal(15,2) null | | 🔶 |
| is_active | boolean | | 🔶 |

---

## 4. Stok Gudang

### `stocks`
Satu baris **per buku** (bukan per varian).
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| book_id | FK → books unique | 1 buku = 1 baris stok | ✅ konfirmasi |
| total_qty | int | Total | ✅ |
| reserved_qty | int | Untuk Pesanan | ✅ |
| available_qty | int *generated* | `total − reserved` | ✅ |
| minimum_stock | int default 0 | Minimum (indikator stok rendah) | ✅ |
| updated_at | timestamp | Updated | ✅ |

Status "Tersedia / Stok Rendah / Stok Habis" tidak perlu disimpan; hitung dari `available_qty` dan `minimum_stock`.

### `stock_movements` (audit trail)
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| stock_id | FK → stocks | | 🔶 |
| type | enum | `stock_in`, `stock_out`, `correction`, `reserved`, `released`, `sold`. Reserved/released dibuat otomatis oleh sistem order | ✅ |
| qty | int | Bisa + atau − (+5000) | ✅ |
| stock_before | int | Kolom Stock: 0 → 5000 | ✅ |
| stock_after | int | | ✅ |
| reserved_before | int | Kolom Untuk Pesanan: 0 → 0 | ✅ |
| reserved_after | int | | ✅ |
| reference_type | varchar(30) | `manual`, `order`, `return` | ✅ "Manual" |
| reference_id | uuid null | ID order/return | 🔶 |
| notes | text null | Catatan | ✅ |
| created_by | FK → users null | | 🔶 |
| created_at | timestamp | Tanggal | ✅ |

---

## 5. Keranjang

### `carts`
| Field | Tipe | Sumber |
|---|---|---|
| id | uuid PK | 🔶 |
| partner_id | FK → partners unique | 🔶 |
| created_at, updated_at | timestamp | 🔶 |

### `cart_items`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| cart_id | FK → carts | | 🔶 |
| book_id | FK → books | | ✅ |
| variant_id | FK → book_variants null | Variasi: ARENA A1 | ✅ |
| qty | int | Maks. sesuai stok tersedia | ✅ |
| created_at, updated_at | timestamp | | 🔶 |

Harga dan subtotal tidak disimpan di keranjang; ambil dari harga terbaru saat "Periksa Keranjang".

---

## 6. Pesanan, Invoice & Pembayaran

### `payment_methods`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| code | varchar(30) | `qris`, `transfer`, `credit` | ✅ |
| name | varchar(100) | "QRIS Toko Buku" | ✅ |
| qr_image_url | varchar(500) null | Gambar QRIS | ✅ |
| instructions | text null | Langkah "Cara pembayaran" | ✅ |
| is_active | boolean | Badge "Aktif" | ✅ |

### `orders`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | ✅ di breadcrumb |
| order_number | varchar(30) unique | ORD-20261216-0005 | ✅ |
| partner_id | FK → partners | | ✅ |
| created_by | FK → users | | 🔶 |
| payment_method_id | FK → payment_methods | Cara Pembayaran | ✅ |
| fulfillment_method | enum | `pickup` (Ambil di Toko), `delivery` (pakai resi e-commerce atau kirim ke alamat usaha partner) | ✅ |
| status | enum | `pending`, `accepted` (Diterima), `processing`, `ready_for_pickup`, `shipped`, `completed`, `cancelled` (asumsi dipakai) | ✅ sebagian |
| total_items | int | Total Item | ✅ |
| total_titles | int | Judul Berbeda | ✅ |
| subtotal | decimal(15,2) | | ✅ |
| total_amount | decimal(15,2) | Total Pesanan | ✅ |
| notes | text null | Catatan Pesanan | ✅ |
| cancel_deadline | timestamp | created_at + 24 jam | ✅ aturan pembatalan |
| cancelled_at | timestamp null | | 🔶 |
| cancel_reason | text null | | 🔶 |
| created_at, updated_at | timestamp | Dibuat | ✅ |

### `order_items`
Simpan snapshot judul dan harga agar riwayat tidak berubah ketika data buku diedit.
| Field | Tipe | Sumber |
|---|---|---|
| id | bigint PK | 🔶 |
| order_id | FK → orders | 🔶 |
| book_id | FK → books | ✅ |
| variant_id | FK → book_variants null | ✅ |
| title_snapshot | varchar(255) | ✅ |
| variant_snapshot | varchar(150) null | 🔶 |
| qty | int | ✅ "1 ×" |
| unit_price | decimal(15,2) | ✅ |
| subtotal | decimal(15,2) | ✅ |

### `invoices`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | ✅ di breadcrumb |
| invoice_number | varchar(30) unique | INV-20261216-0005 | ✅ |
| order_id | FK → orders unique | | 🔶 |
| partner_id | FK → partners | | 🔶 |
| total_amount | decimal(15,2) | Total Invoice | ✅ |
| paid_amount | decimal(15,2) | Terbayar | ✅ |
| outstanding_amount | decimal(15,2) | Sisa Tagihan | ✅ |
| due_date | date | Jatuh Tempo | ✅ |
| status | enum | `unpaid` (Belum Lunas), `partial`, `paid`, `overdue`, `void` | ✅ |
| pickup_code | varchar(50) | Isi QR "Kode Pengambilan" | ✅ |
| picked_up_at | timestamp null | Gudang menekan "Sudah Diambil" | ✅ teks |
| picked_up_by | FK → users null | Petugas gudang | 🔶 |
| pdf_url | varchar(500) null | Unduh PDF | 🔶 |
| issued_at | timestamp | | 🔶 |

### `payments` (Bukti Pembayaran)
Partner tidak mengisi nominal; bagian Keuangan memeriksa jumlah yang benar-benar masuk. Cicilan juga diperbolehkan.
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | 🔶 |
| invoice_id | FK → invoices | | ✅ |
| partner_id | FK → partners | | 🔶 |
| payment_method_id | FK → payment_methods | Metode pembayaran | ✅ |
| payment_date | date | Tanggal Pembayaran | ✅ |
| reference_number | varchar(100) null | Nomor Referensi (TRX-123456) | ✅ |
| proof_file_url | varchar(500) | JPG/PNG/WEBP/PDF, maks. 5 MB | ✅ |
| verified_amount | decimal(15,2) null | Diisi Keuangan | ✅ teks |
| status | enum | `pending_verification`, `verified`, `rejected` | 🔶 |
| verified_by | FK → users null | | 🔶 |
| verified_at | timestamp null | | 🔶 |
| rejection_reason | text null | | 🔶 |
| created_at | timestamp | | 🔶 |

### `shipments` (Resi / Label Pengiriman)
Dua skenario pengiriman:
- **Pakai resi (e-commerce):** `source` = `auto` / `partner_upload`; alamat `recipient_*` diisi data pembeli e-commerce.
- **Tanpa resi (offline / jual lagi):** `source` = `partner_address`; alamat `recipient_*` disnapshot dari alamat usaha di `partners` (`address`, `city`, `province`, `business_phone`/`pic_phone`).

| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | 🔶 |
| order_id | FK → orders unique | | ✅ |
| source | enum | `auto` (Resi otomatis), `partner_upload` (Resi unggahan partner), `partner_address` (Alamat usaha partner) | ✅ konfirmasi |
| label_file_url | varchar(500) null | File resi unggahan partner | 🔶 |
| recipient_name | varchar(150) | Penerima (pembeli e-commerce atau PIC/usaha partner) | ✅ |
| recipient_phone | varchar(20) | | ✅ |
| recipient_address | text | Alamat lengkap + kode pos | ✅ |
| sender_name | varchar(150) | Pengirim | ✅ |
| sender_store | varchar(150) null | "Book Spot ID" | ✅ |
| sender_phone | varchar(20) null | | ✅ |
| sender_address | text null | | ✅ |
| courier_awb | varchar(100) null | Label ini bukan AWB ekspedisi; siapkan kolomnya | 🔶 |
| is_printed | boolean | Tab Belum Dicetak / Histori | ✅ |
| printed_at | timestamp null | | ✅ |
| printed_by | FK → users null | | 🔶 |
| created_at | timestamp | | 🔶 |

---

## 7. Tagihan (Piutang), Pengingat & Penanganan

### `ar_ledger_entries` (Rincian Perubahan Tagihan)
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| entry_number | varchar(30) unique | AR-20261216-000006 | ✅ |
| partner_id | FK → partners | | ✅ |
| entry_type | enum | `invoice_issued`, `payment_received`, `adjustment`, `credit_note`, `refund` | ✅ |
| debit | decimal(15,2) | | ✅ |
| credit | decimal(15,2) | Informasi Kredit | ✅ |
| net_amount | decimal(15,2) | | ✅ |
| balance_before | decimal(15,2) | | ✅ |
| balance_after | decimal(15,2) | | ✅ |
| reference_type | varchar(30) | `invoice`, `payment`, ... | 🔶 |
| reference_id | uuid | | 🔶 |
| description | text | Keterangan ("Invoice INV-... diterbitkan") | ✅ |
| occurred_at | timestamp | | ✅ |

Ringkasan di layar Tagihan Saya (Saldo Awal/Akhir, Total Tagihan Masuk, Jatuh Tempo, Lewat Jatuh Tempo, Aktivitas Terakhir) adalah agregasi dari tabel ini dan `invoices`, jadi tidak perlu tabel tersendiri.

### `collection_cases` (Status Penanganan tagihan)
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | 🔶 |
| partner_id | FK → partners | | 🔶 |
| invoice_id | FK → invoices null | | 🔶 |
| status | enum | `open`, `in_progress`, `promised`, `resolved` | ✅ "sedang ditangani" |
| assigned_to | FK → users null | Staf keuangan | 🔶 |
| promise_date | date null | Janji pembayaran | ✅ teks laporan pengingat |
| promise_amount | decimal(15,2) null | | 🔶 |
| notes | text null | | 🔶 |
| created_at, closed_at | timestamp | | 🔶 |

### `billing_reminders` (Riwayat Pengingat)
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | bigint PK | | 🔶 |
| partner_id | FK → partners | | 🔶 |
| invoice_id | FK → invoices null | | 🔶 |
| case_id | FK → collection_cases null | | 🔶 |
| channel | enum | `email`, `whatsapp`, `sms`, `other` | ✅ |
| message | text | | 🔶 |
| status | enum | `queued`, `sent`, `failed`, `read` | 🔶 |
| sent_at | timestamp | | 🔶 |
| sent_by | FK → users null | null = otomatis | 🔶 |

### `notification_preferences`
"Atur cara Anda menerima pemberitahuan".
| Field | Tipe | Sumber |
|---|---|---|
| user_id | FK → users | 🔶 |
| channel | enum email/whatsapp/sms | 🔶 |
| is_enabled | boolean | 🔶 |

---

## 8. Pengembalian Barang & Potongan Tagihan

> [!WARNING]
> Dua menu ini hanya muncul sebagai kartu di Beranda Partner ("Pengembalian Barang" dan "Potongan Tagihan"); halamannya tidak ada di screenshot. Seluruh field di bawah adalah inferensi.

### `return_requests`
| Field | Tipe |
|---|---|
| id | uuid PK |
| return_number | varchar(30) unique |
| partner_id | FK → partners |
| order_id | FK → orders |
| status | enum `submitted`, `received`, `inspected`, `approved`, `rejected` |
| reason | text |
| inspection_notes | text null (hasil pemeriksaan gudang) |
| inspected_by | FK → users null |
| created_at, inspected_at | timestamp |

### `return_items`
| Field | Tipe |
|---|---|
| id | bigint PK |
| return_id | FK → return_requests |
| order_item_id | FK → order_items |
| qty_requested | int |
| qty_accepted | int null |
| condition | enum `good`, `damaged` |

### `credit_notes` (Potongan Tagihan)
| Field | Tipe |
|---|---|
| id | uuid PK |
| partner_id | FK → partners |
| return_id | FK → return_requests null |
| amount | decimal(15,2) (nilai potongan) |
| remaining_amount | decimal(15,2) (sisa yang tersedia) |
| refund_amount | decimal(15,2) (pengembalian dana) |
| status | enum `available`, `used`, `refunded` |
| created_at | timestamp |

---

## 9. Laporan

### `report_exports` (Unduh Laporan)
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | 🔶 |
| report_type | varchar(50) | `book_inventory`, `stock`, `sales`, `receivable`, ... | ✅ Jenis Laporan |
| file_format | enum | `xlsx`, `csv`, `pdf` | ✅ Jenis File |
| status | enum | `queued`, `processing`, `completed`, `failed` | ✅ Status Pembuatan |
| progress | tinyint | 0–100 | ✅ Kemajuan |
| period_from | date | | ✅ |
| period_to | date | | ✅ |
| filters | json | Buku, Kategori, ... | ✅ |
| file_url | varchar(500) null | | 🔶 |
| expires_at | timestamp | Tersedia Sampai | ✅ |
| created_by | FK → users | | 🔶 |
| created_at | timestamp | Dibuat Pada | ✅ |

Laporan Pesanan, Tagihan, Pengingat, Stok Gudang, dan Persediaan Buku berupa query atau view di atas tabel transaksi, jadi tidak perlu tabel sendiri.

---

## 10. Chat & Chatbot

Diintegrasikan langsung ke tabel `users` dan `partners` yang sudah ada agar tidak menduplikasi kolom `email` dan `password`.

> [!NOTE]
> Jika chat terjadi antara **Partner ↔ Admin/CS internal**, `assigned_agent_id` merujuk ke `users` (role admin/CS/keuangan/gudang). Jika suatu saat ada **pembeli luar ↔ Partner (seller)**, `partner_id` berperan sebagai `seller_id` dari rancangan awalmu.

### `chat_sessions`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | ✅ rancangan chat |
| user_id | FK → users | Pengirim / pembuat sesi chat | ✅ rancangan chat |
| partner_id | FK → partners null | Konteks toko/partner (pengganti `sellers.id`) | 🔶 integrasi |
| assigned_agent_id | FK → users null | Admin/CS yang mengambil alih setelah handoff | 🔶 integrasi |
| handled_by | enum | `bot`, `human` | ✅ rancangan chat |
| status | enum | `open`, `waiting_agent`, `closed` | ✅ rancangan chat |
| started_at | timestamp | Waktu sesi dimulai | ✅ rancangan chat |
| handoff_at | timestamp null | Waktu dialihkan dari bot ke manusia | ✅ rancangan chat |
| ended_at | timestamp null | Waktu sesi selesai | ✅ rancangan chat |

### `messages`
| Field | Tipe | Keterangan | Sumber |
|---|---|---|---|
| id | uuid PK | | ✅ rancangan chat |
| session_id | FK → chat_sessions | | ✅ rancangan chat |
| sender_type | enum | `user`, `agent`, `bot` (atau `seller` jika dipakai lintas partner) | ✅ rancangan chat |
| sender_id | uuid null | ID pengirim (`users.id`); `null` jika `sender_type = bot` | ✅ rancangan chat |
| message_text | text null | Isi pesan (nullable jika hanya kirim lampiran) | ✅ rancangan chat |
| attachment_url | varchar(500) null | URL lampiran gambar/dokumen | ✅ rancangan chat |
| is_read | boolean default false | Status sudah dibaca | ✅ rancangan chat |
| created_at | timestamp | Waktu pesan dikirim | ✅ rancangan chat |

---

## Diagram ERD

```mermaid
erDiagram
    roles ||--o{ users : has
    roles ||--o{ role_permissions : grants
    permissions ||--o{ role_permissions : in
    users ||--o| partners : owns
    partners ||--|| partner_credits : has
    partners ||--o| carts : has
    carts ||--o{ cart_items : contains

    categories ||--o{ books : groups
    publishers ||--o{ books : publishes
    books ||--o{ book_authors : by
    authors ||--o{ book_authors : writes
    books ||--o{ book_images : has
    books ||--o{ book_variation_groups : has
    book_variation_groups ||--o{ book_variation_options : has
    books ||--o{ book_variants : has
    book_variation_options ||--o{ book_variants : combines

    books ||--|| stocks : stocked
    stocks ||--o{ stock_movements : logs

    books ||--o{ cart_items : in
    book_variants ||--o{ cart_items : in

    partners ||--o{ orders : places
    payment_methods ||--o{ orders : used_by
    orders ||--|{ order_items : contains
    books ||--o{ order_items : ordered
    book_variants ||--o{ order_items : ordered
    orders ||--|| invoices : billed_by
    orders ||--o| shipments : shipped_by
    invoices ||--o{ payments : paid_by
    payment_methods ||--o{ payments : via

    partners ||--o{ ar_ledger_entries : ledger
    partners ||--o{ collection_cases : handled
    invoices ||--o{ collection_cases : about
    collection_cases ||--o{ billing_reminders : sends
    invoices ||--o{ billing_reminders : about
    users ||--o{ notification_preferences : sets

    orders ||--o{ return_requests : returned
    return_requests ||--|{ return_items : contains
    order_items ||--o{ return_items : refers
    return_requests ||--o| credit_notes : generates
    partners ||--o{ credit_notes : owns

    users ||--o{ report_exports : creates

    users ||--o{ chat_sessions : starts
    partners ||--o{ chat_sessions : involves
    users ||--o{ chat_sessions : handles
    chat_sessions ||--o{ messages : contains
```

---

## Ringkasan: 35 tabel

| Grup | Tabel |
|---|---|
| Akun | roles, permissions, role_permissions, users |
| Partner | partners, partner_credits |
| Katalog | categories, publishers, authors, book_authors, books, book_images, book_variation_groups, book_variation_options, book_variants |
| Gudang | stocks, stock_movements |
| Belanja | carts, cart_items |
| Transaksi | payment_methods, orders, order_items, invoices, payments, shipments |
| Piutang | ar_ledger_entries, collection_cases, billing_reminders, notification_preferences |
| Retur (inferensi) | return_requests, return_items, credit_notes |
| Laporan | report_exports |
| Chat & Chatbot | chat_sessions, messages |

## Keputusan yang Sudah Dikonfirmasi
1. **Stok per buku:** `stocks.book_id` unik (kolom `variant_id` dihapus).
2. **Harga / HPP:** Tidak ada tabel harga khusus partner (`partner_price_tiers` tidak dibuat). Ditambahkan kolom `hpp` (Harga Pokok Produk) pada tabel `books`.
3. **Status pesanan:** Menggunakan daftar asumsi (`pending`, `accepted`, `processing`, `ready_for_pickup`, `shipped`, `completed`, `cancelled`).
4. **Alamat penerima & resi:**
   - Partner dengan **resi (e-commerce)**: `shipments.source` = `auto` atau `partner_upload`, alamat penerima adalah pembeli e-commerce.
   - Partner **tanpa resi (offline)**: `shipments.source` = `partner_address`, alamat penerima diambil/disnapshot dari `partners`.
