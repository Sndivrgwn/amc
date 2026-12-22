<?php

namespace Database\Seeders;

use App\Models\ArLedgerEntry;
use App\Models\Book;
use App\Models\BookVariant;
use App\Models\BookVariationGroup;
use App\Models\BookVariationOption;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Category;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Partner;
use App\Models\PartnerCredit;
use App\Models\PaymentMethod;
use App\Models\Role;
use App\Models\Shipment;
use App\Models\Stock;
use App\Models\StockMovement;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Roles
        $partnerRole = Role::updateOrCreate(['code' => 'partner'], ['name' => 'Pengguna']);
        $warehouseRole = Role::updateOrCreate(['code' => 'warehouse_admin'], ['name' => 'Warehouse Admin']);
        $financeRole = Role::updateOrCreate(['code' => 'finance_admin'], ['name' => 'Finance Admin']);
        $superAdminRole = Role::updateOrCreate(['code' => 'super_admin'], ['name' => 'Super Admin']);
        $ownerRole = Role::updateOrCreate(['code' => 'owner'], ['name' => 'Owner']);
        $productAdminRole = Role::updateOrCreate(['code' => 'product_admin'], ['name' => 'Product Admin']);
        $salesRole = Role::updateOrCreate(['code' => 'sales'], ['name' => 'Sales']);

        // 2. Payment Methods
        $qris = PaymentMethod::updateOrCreate(
            ['code' => 'qris'],
            [
                'name' => 'QRIS Toko Buku',
                'instructions' => "1. Scan gambar QRIS menggunakan aplikasi pembayaran.\n2. Masukkan nominal pembayaran.\n3. Simpan bukti transaksi.\n4. Upload bukti transaksi untuk diverifikasi admin.",
                'is_active' => true,
            ]
        );
        PaymentMethod::updateOrCreate(
            ['code' => 'transfer'],
            [
                'name' => 'Transfer Bank',
                'instructions' => 'Transfer ke rekening resmi perusahaan lalu unggah bukti transaksi.',
                'is_active' => true,
            ]
        );
        PaymentMethod::updateOrCreate(
            ['code' => 'credit'],
            [
                'name' => 'Kredit Partner',
                'instructions' => 'Tagihan otomatis memotong batas kredit Partner yang tersedia.',
                'is_active' => true,
            ]
        );

        // 3. Users (Super Admin + Staff + Demo Partner + Demo Warehouse Admin)
        User::firstOrCreate(
            ['email' => 'admin@amcbook.store'],
            [
                'role_id' => $superAdminRole->id,
                'name' => 'Super Admin',
                'full_name' => 'Super Admin',
                'username' => 'superadmin',
                'phone' => '081200000000',
                'password' => Hash::make('Password123!'),
                'status' => 'active',
                'email_verified_at' => now(),
                'last_login_at' => now(),
            ]
        );

        foreach ([
            ['email' => 'finance-admin@amcbook.store', 'name' => 'Finance Admin', 'username' => 'financeadmin', 'role_id' => $financeRole->id],
            ['email' => 'product-admin@amcbook.store', 'name' => 'Product Admin', 'username' => 'productadmin', 'role_id' => $productAdminRole->id],
            ['email' => 'owner@amcbook.store', 'name' => 'Owner', 'username' => 'owner', 'role_id' => $ownerRole->id],
            ['email' => 'sales@amcbook.store', 'name' => 'Sales', 'username' => 'sales', 'role_id' => $salesRole->id],
        ] as $staff) {
            User::firstOrCreate(
                ['email' => $staff['email']],
                [
                    'role_id' => $staff['role_id'],
                    'name' => $staff['name'],
                    'full_name' => $staff['name'],
                    'username' => $staff['username'],
                    'password' => Hash::make('Password123!'),
                    'status' => 'active',
                    'email_verified_at' => now(),
                ]
            );
        }

        $adminUser = User::firstOrCreate(
            ['email' => 'admin@amc.test'],
            [
                'role_id' => $warehouseRole->id,
                'name' => 'riaa',
                'full_name' => 'Ria Warehouse',
                'username' => 'riaa',
                'phone' => '081200000001',
                'password' => Hash::make('Password123!'),
                'status' => 'active',
                'email_verified_at' => now(),
            ]
        );

        $partnerUser = User::firstOrCreate(
            ['email' => 'riafaturrohmann@gmail.com'],
            [
                'role_id' => $partnerRole->id,
                'name' => 'suduttulis',
                'full_name' => 'suduttulis',
                'username' => 'suduttulis',
                'phone' => '081200000002',
                'password' => Hash::make('Password123!'),
                'status' => 'active',
                'approved_by' => $adminUser->id,
                'approved_at' => now(),
                'email_verified_at' => now(),
            ]
        );

        $partner = Partner::firstOrCreate(
            ['user_id' => $partnerUser->id],
            [
                'business_name' => 'sudut tulis shopee',
                'pic_name' => 'Riaaa2',
                'status' => 'active',
            ]
        );

        PartnerCredit::firstOrCreate(
            ['partner_id' => $partner->id],
            [
                'credit_limit' => 10_000_000,
                'used_amount' => 90_000,
                'reserved_amount' => 0,
                'status' => 'active',
            ]
        );

        // 4. Categories
        $catPendidikan = Category::firstOrCreate(['slug' => 'pendidikan'], ['name' => 'PENDIDIKAN']);
        $catKamus = Category::firstOrCreate(['slug' => 'kamus'], ['name' => 'Kamus']);
        $catPaperback = Category::firstOrCreate(['slug' => 'paperback'], ['name' => 'paperback']);

        // 5. Books & Stocks
        $booksData = [
            ['title' => 'sdsds', 'category_id' => $catKamus->id, 'price' => 216, 'stock' => 0, 'status' => 'inactive', 'pages' => 21, 'weight' => 0, 'lang' => 'Indonesia', 'desc' => 'sasadsa'],
            ['title' => 'ARENA A1 - A2 - B1', 'category_id' => $catPendidikan->id, 'price' => 60500, 'stock' => 1000, 'status' => 'active', 'pages' => 130, 'weight' => 809, 'lang' => 'GERMAN', 'desc' => 'Buku pembelajaran bahasa Jerman yang dirancang untuk membantu pelajar mengembangkan kemampuan berbahasa secara bertahap dari tingkat pemula hingga menengah. Mencakup materi kosakata, tata bahasa, percakapan, serta latihan membaca, menulis, mendengarkan, dan berbicara.'],
            ['title' => 'German • French • Spanish • Italian • Dutch • Portuguese in 3 Months', 'category_id' => $catPaperback->id, 'price' => 65999, 'stock' => 4999, 'status' => 'active', 'pages' => 240, 'weight' => 420, 'lang' => 'MULTILINGUAL', 'desc' => 'Seri panduan belajar cepat bahasa Eropa dalam 3 bulan dengan pendekatan praktis percakapan sehari-hari.'],
            ['title' => 'AL FAIZ SKD CPNS & KEDINASAN', 'category_id' => $catPendidikan->id, 'price' => 90000, 'stock' => 999, 'status' => 'active', 'pages' => 320, 'weight' => 540, 'lang' => 'INDONESIA', 'desc' => 'Modul persiapan SKD CPNS & Kedinasan lengkap TWK, TIU, TKP dilengkapi soal asli terbaru.'],
            ['title' => 'AULA 1 INTERNACIONAL PLUS', 'category_id' => $catPendidikan->id, 'price' => 109850, 'stock' => 999, 'status' => 'active', 'pages' => 216, 'weight' => 610, 'lang' => 'SPANISH', 'desc' => 'Kursus bahasa Spanyol modern untuk pemula tingkat A1 dengan glosarium Spanyol-Inggris.'],
            ['title' => 'İstanbul A1 Ders Kitabi & calisma kitabi (A4)', 'category_id' => $catKamus->id, 'price' => 29100, 'stock' => 5998, 'status' => 'active', 'pages' => 144, 'weight' => 380, 'lang' => 'TURKISH', 'desc' => 'Buku teks dan latihan resmi pembelajaran bahasa Turki untuk pelajar asing tingkat A1.'],
            ['title' => 'Dutch Echt Einfact A1.2', 'category_id' => $catPendidikan->id, 'price' => 42200, 'stock' => 1000, 'status' => 'active', 'pages' => 160, 'weight' => 430, 'lang' => 'GERMAN', 'desc' => 'Kurs- und Übungsbuch bahasa Jerman untuk remaja tingkat A1.2.'],
            ['title' => 'Dutch Echt Einfact A1.1', 'category_id' => $catPendidikan->id, 'price' => 59100, 'stock' => 1000, 'status' => 'active', 'pages' => 156, 'weight' => 410, 'lang' => 'GERMAN', 'desc' => 'Kurs- und Übungsbuch bahasa Jerman untuk pemula tingkat A1.1.'],
            ['title' => 'Zertifikat B1 Neu 15 Übungsprüfungen', 'category_id' => $catPendidikan->id, 'price' => 101800, 'stock' => 1000, 'status' => 'active', 'pages' => 224, 'weight' => 520, 'lang' => 'GERMAN', 'desc' => '15 paket latihan ujian resmi Zertifikat B1 Neu lengkap dengan audio download.'],
            ['title' => 'HOW TO BE GOOD AT SCIENCE, TECHNOLOGY & ENGINEERING', 'category_id' => $catPendidikan->id, 'price' => 127700, 'stock' => 999, 'status' => 'active', 'pages' => 320, 'weight' => 890, 'lang' => 'ENGLISH', 'desc' => 'Panduan visual paling sederhana untuk memahami sains, teknologi, dan teknik.'],
            ['title' => 'Our World In Picture The Animal Book', 'category_id' => $catKamus->id, 'price' => 122100, 'stock' => 199, 'status' => 'active', 'pages' => 208, 'weight' => 760, 'lang' => 'ENGLISH', 'desc' => 'Ensiklopedia visual dunia satwa penuh warna dengan fakta menarik.'],
            ['title' => 'Le DELF B2 100% Réussite 2e Édition', 'category_id' => $catKamus->id, 'price' => 89200, 'stock' => 199, 'status' => 'active', 'pages' => 192, 'weight' => 470, 'lang' => 'FRENCH', 'desc' => 'Persiapan ujian DELF B2 edisi ke-2 lengkap dengan 4 simulasi ujian.'],
            ['title' => 'Nuovo Espresso 1', 'category_id' => $catKamus->id, 'price' => 99000, 'stock' => 199, 'status' => 'active', 'pages' => 240, 'weight' => 510, 'lang' => 'ITALIAN', 'desc' => 'Corso di italiano tingkat A1 lengkap dengan libro dello studente e esercizi.'],
            ['title' => 'Buku Bahasa Jepang Quartet 1 Textbook & Workbook', 'category_id' => $catKamus->id, 'price' => 95000, 'stock' => 199, 'status' => 'active', 'pages' => 280, 'weight' => 620, 'lang' => 'JAPANESE', 'desc' => 'Paket buku teks dan latihan bahasa Jepang tingkat menengah Quartet 1.'],
            ['title' => 'Knowledge Encyclopedia Science', 'category_id' => $catPendidikan->id, 'price' => 145000, 'stock' => 5000, 'status' => 'active', 'pages' => 208, 'weight' => 950, 'lang' => 'ENGLISH', 'desc' => 'Ensiklopedia sains bergambar resolusi tinggi untuk pemahaman konsep fisika, kimia, dan biologi.'],
        ];

        $bookMap = [];
        foreach ($booksData as $row) {
            $book = Book::firstOrCreate(
                ['title' => $row['title']],
                [
                    'category_id' => $row['category_id'],
                    'price' => $row['price'],
                    'hpp' => round($row['price'] * 0.7),
                    'cover_type' => 'paperback',
                    'language' => $row['lang'],
                    'page_count' => $row['pages'],
                    'weight_gram' => $row['weight'],
                    'description' => $row['desc'],
                    'status' => $row['status'],
                    'created_by' => $adminUser->id,
                ]
            );
            $bookMap[$row['title']] = $book;

            $stock = Stock::firstOrCreate(
                ['book_id' => $book->id],
                [
                    'total_qty' => $row['stock'],
                    'reserved_qty' => 0,
                    'minimum_stock' => 0,
                    'updated_at' => now(),
                ]
            );

            if ($row['stock'] > 0 && $stock->movements()->count() === 0) {
                StockMovement::create([
                    'stock_id' => $stock->id,
                    'type' => 'stock_in',
                    'qty' => $row['stock'],
                    'stock_before' => 0,
                    'stock_after' => $row['stock'],
                    'reserved_before' => 0,
                    'reserved_after' => 0,
                    'reference_type' => 'manual',
                    'notes' => 'Stok awal gudang',
                    'created_by' => $adminUser->id,
                ]);
            }
        }

        // 6. Variations for ARENA A1 - A2 - B1
        $arenaBook = $bookMap['ARENA A1 - A2 - B1'];
        if ($arenaBook->variationGroups()->count() === 0) {
            $group = BookVariationGroup::create([
                'book_id' => $arenaBook->id,
                'name' => 'EDISI',
                'position' => 1,
            ]);
            $optA1 = BookVariationOption::create(['group_id' => $group->id, 'value' => 'ARENA A1', 'position' => 1]);
            $optA2 = BookVariationOption::create(['group_id' => $group->id, 'value' => 'ARENA A2', 'position' => 2]);
            $optB1 = BookVariationOption::create(['group_id' => $group->id, 'value' => 'ARENA B1', 'position' => 3]);

            $varA1 = BookVariant::create(['book_id' => $arenaBook->id, 'option1_id' => $optA1->id, 'price' => 60500, 'is_active' => true]);
            BookVariant::create(['book_id' => $arenaBook->id, 'option1_id' => $optA2->id, 'price' => 82000, 'is_active' => true]);
            BookVariant::create(['book_id' => $arenaBook->id, 'option1_id' => $optB1->id, 'price' => 108100, 'is_active' => true]);

            // Seed 1 item in Partner's cart
            $cart = Cart::firstOrCreate(['partner_id' => $partner->id]);
            if ($cart->items()->count() === 0) {
                CartItem::create([
                    'cart_id' => $cart->id,
                    'book_id' => $arenaBook->id,
                    'variant_id' => $varA1->id,
                    'qty' => 1,
                ]);
            }
        }

        // 7. Sample Order, Invoice, AR Ledger, and Shipments
        $alFaizBook = $bookMap['AL FAIZ SKD CPNS & KEDINASAN'];
        $order = Order::firstOrCreate(
            ['order_number' => 'ORD-20261216-0005'],
            [
                'partner_id' => $partner->id,
                'created_by' => $partnerUser->id,
                'payment_method_id' => $qris->id,
                'fulfillment_method' => 'pickup',
                'status' => 'accepted',
                'total_items' => 1,
                'total_titles' => 1,
                'subtotal' => 90000,
                'total_amount' => 90000,
                'cancel_deadline' => now()->subDay(),
            ]
        );

        if ($order->items()->count() === 0) {
            OrderItem::create([
                'order_id' => $order->id,
                'book_id' => $alFaizBook->id,
                'title_snapshot' => $alFaizBook->title,
                'qty' => 1,
                'unit_price' => 90000,
                'subtotal' => 90000,
            ]);
        }

        $invoice = Invoice::firstOrCreate(
            ['invoice_number' => 'INV-20261216-0005'],
            [
                'order_id' => $order->id,
                'partner_id' => $partner->id,
                'total_amount' => 90000,
                'paid_amount' => 0,
                'outstanding_amount' => 90000,
                'due_date' => now()->addDays(30)->toDateString(),
                'status' => 'unpaid',
                'pickup_code' => 'INV-20261216-0005',
                'issued_at' => now()->subDays(4),
            ]
        );

        ArLedgerEntry::firstOrCreate(
            ['entry_number' => 'AR-20261216-000006'],
            [
                'partner_id' => $partner->id,
                'entry_type' => 'invoice_issued',
                'debit' => 90000,
                'credit' => 0,
                'net_amount' => 90000,
                'balance_before' => 0,
                'balance_after' => 90000,
                'reference_type' => 'invoice',
                'reference_id' => $invoice->id,
                'description' => 'Invoice INV-20261216-0005 diterbitkan.',
                'occurred_at' => now()->subDays(4),
            ]
        );

        // Sample delivery orders + shipments for Warehouse Cetak Resi
        $shipmentSamples = [
            [
                'order_number' => 'ORD-20261212-0004',
                'source' => 'auto',
                'recipient_name' => 'Menyan',
                'recipient_phone' => '7346283284287',
                'recipient_address' => 'kp nsdnsn rt 02 rw 05, Pargarutan, Sorkam, Kabupaten Tapanuli Tengah, Sumatera Utara, 22560',
                'sender_name' => 'Muhammad Ibnu Fauzi',
                'sender_store' => 'Book Spot ID',
            ],
            [
                'order_number' => 'ORD-20261207-0004',
                'source' => 'partner_upload',
                'recipient_name' => 'Penerima E-Commerce',
                'recipient_phone' => '-',
                'recipient_address' => 'Alamat mengikuti resi unggahan partner',
                'sender_name' => 'Muhammad Ibnu Fauzi',
                'sender_store' => 'Book Spot ID',
            ],
            [
                'order_number' => 'ORD-20261130-0003',
                'source' => 'partner_upload',
                'recipient_name' => 'Dedi Setiawan',
                'recipient_phone' => '-',
                'recipient_address' => 'Alamat mengikuti resi unggahan partner',
                'sender_name' => 'Dedi Setiawan',
                'sender_store' => 'Toko Buku Sejahtera',
            ],
        ];

        foreach ($shipmentSamples as $sample) {
            $shipOrder = Order::firstOrCreate(
                ['order_number' => $sample['order_number']],
                [
                    'partner_id' => $partner->id,
                    'created_by' => $partnerUser->id,
                    'payment_method_id' => $qris->id,
                    'fulfillment_method' => 'delivery',
                    'status' => 'processing',
                    'total_items' => 1,
                    'total_titles' => 1,
                    'subtotal' => $arenaBook->price,
                    'total_amount' => $arenaBook->price,
                ]
            );
            if ($shipOrder->items()->count() === 0) {
                OrderItem::create([
                    'order_id' => $shipOrder->id,
                    'book_id' => $arenaBook->id,
                    'title_snapshot' => $arenaBook->title,
                    'qty' => 1,
                    'unit_price' => $arenaBook->price,
                    'subtotal' => $arenaBook->price,
                ]);
            }
            Shipment::firstOrCreate(
                ['order_id' => $shipOrder->id],
                [
                    'source' => $sample['source'],
                    'recipient_name' => $sample['recipient_name'],
                    'recipient_phone' => $sample['recipient_phone'],
                    'recipient_address' => $sample['recipient_address'],
                    'sender_name' => $sample['sender_name'],
                    'sender_store' => $sample['sender_store'],
                    'is_printed' => false,
                ]
            );
        }
    }
}
