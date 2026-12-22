<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DummyDataSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure base roles, payment methods, demo users, and 15 books exist first
        $this->call(DatabaseSeeder::class);

        $now = now();
        $adminId = DB::table('users')->where('email', 'admin@amc.test')->value('id');
        $partnerUserId = DB::table('users')->where('email', 'riafaturrohmann@gmail.com')->value('id');
        $partnerId = DB::table('partners')->where('user_id', $partnerUserId)->value('id');
        $partnerRoleId = DB::table('roles')->where('code', 'partner')->value('id');
        $warehouseRoleId = DB::table('roles')->where('code', 'warehouse_admin')->value('id');
        $qrisId = DB::table('payment_methods')->where('code', 'qris')->value('id');
        $transferId = DB::table('payment_methods')->where('code', 'transfer')->value('id');

        if (! $adminId || ! $partnerId) {
            return;
        }

        // 1. Permissions & Role Permissions
        $perms = [
            ['code' => 'book.view', 'name' => 'Lihat Daftar Buku'],
            ['code' => 'book.manage', 'name' => 'Kelola Data & Gambar Buku'],
            ['code' => 'stock.view', 'name' => 'Lihat Stok Gudang'],
            ['code' => 'stock.adjust', 'name' => 'Adjustment & Minimum Stok'],
            ['code' => 'shipment.print', 'name' => 'Cetak Resi Pengiriman'],
            ['code' => 'report.view', 'name' => 'Lihat & Unduh Laporan'],
            ['code' => 'order.create', 'name' => 'Buat Pesanan Partner'],
            ['code' => 'invoice.pay', 'name' => 'Unggah Bukti Pembayaran'],
        ];

        foreach ($perms as $p) {
            DB::table('permissions')->updateOrInsert(
                ['code' => $p['code']],
                ['name' => $p['name'], 'created_at' => $now, 'updated_at' => $now]
            );
        }

        $permIds = DB::table('permissions')->pluck('id', 'code');
        foreach (['book.view', 'book.manage', 'stock.view', 'stock.adjust', 'shipment.print', 'report.view'] as $code) {
            DB::table('role_permissions')->insertOrIgnore([
                'role_id' => $warehouseRoleId,
                'permission_id' => $permIds[$code],
            ]);
        }
        foreach (['book.view', 'order.create', 'invoice.pay'] as $code) {
            DB::table('role_permissions')->insertOrIgnore([
                'role_id' => $partnerRoleId,
                'permission_id' => $permIds[$code],
            ]);
        }

        // 2. Additional Partners
        $extraPartners = [
            [
                'email' => 'ibnu@bookspot.id',
                'username' => 'bookspotid',
                'full_name' => 'Muhammad Ibnu Fauzi',
                'phone' => '081355667788',
                'business_name' => 'Book Spot ID',
                'pic_name' => 'Ibnu Fauzi',
                'city' => 'Bandung',
                'province' => 'Jawa Barat',
                'limit' => 25000000,
                'used' => 1450000,
            ],
            [
                'email' => 'dediseatiawan@gmail.com',
                'username' => 'tokobukusejahtera',
                'full_name' => 'Dedi Setiawan',
                'phone' => '081399887766',
                'business_name' => 'Toko Buku Sejahtera',
                'pic_name' => 'Dedi Setiawan',
                'city' => 'Surabaya',
                'province' => 'Jawa Timur',
                'limit' => 15000000,
                'used' => 620000,
            ],
            [
                'email' => 'sari@pustakanusantara.co.id',
                'username' => 'pustakanusantara',
                'full_name' => 'Sari Wulandari',
                'phone' => '081244556677',
                'business_name' => 'Pustaka Nusantara',
                'pic_name' => 'Sari Wulandari',
                'city' => 'Yogyakarta',
                'province' => 'DI Yogyakarta',
                'limit' => 20000000,
                'used' => 0,
            ],
        ];

        $passwordHash = Hash::make('Password123!');
        foreach ($extraPartners as $ep) {
            $uId = DB::table('users')->where('email', $ep['email'])->value('id');
            if (! $uId) {
                $uId = (string) Str::uuid();
                DB::table('users')->insert([
                    'id' => $uId,
                    'role_id' => $partnerRoleId,
                    'name' => $ep['full_name'],
                    'full_name' => $ep['full_name'],
                    'username' => $ep['username'],
                    'email' => $ep['email'],
                    'phone' => $ep['phone'],
                    'password' => $passwordHash,
                    'status' => 'active',
                    'approved_by' => $adminId,
                    'approved_at' => $now,
                    'email_verified_at' => $now,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }

            $pId = DB::table('partners')->where('user_id', $uId)->value('id');
            if (! $pId) {
                $pId = (string) Str::uuid();
                DB::table('partners')->insert([
                    'id' => $pId,
                    'user_id' => $uId,
                    'business_name' => $ep['business_name'],
                    'business_phone' => $ep['phone'],
                    'pic_name' => $ep['pic_name'],
                    'pic_phone' => $ep['phone'],
                    'city' => $ep['city'],
                    'province' => $ep['province'],
                    'address' => "Jl. Merdeka No. 10, {$ep['city']}",
                    'status' => 'active',
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
                DB::table('partner_credits')->insert([
                    'partner_id' => $pId,
                    'credit_limit' => $ep['limit'],
                    'used_amount' => $ep['used'],
                    'reserved_amount' => 0,
                    'status' => 'active',
                    'updated_at' => $now,
                ]);
            }
        }

        // 3. Publishers & Authors
        $publishers = ['Hueber Verlag', 'Difusión', 'DK Publishing', 'Gramedia Pustaka Utama', 'Erlangga', 'Pustaka Al-Faiz'];
        foreach ($publishers as $pub) {
            DB::table('publishers')->updateOrInsert(['name' => $pub], ['created_at' => $now, 'updated_at' => $now]);
        }
        $authors = ['Giorgio Motta', 'Jaime Corpas', 'Carol Vorderman', 'Tim Al-Faiz', 'Maria Bali', 'DK Editorial'];
        foreach ($authors as $auth) {
            DB::table('authors')->updateOrInsert(['name' => $auth], ['created_at' => $now, 'updated_at' => $now]);
        }

        // 4. Report Exports for Warehouse Admin
        if (DB::table('report_exports')->count() === 0) {
            DB::table('report_exports')->insert([
                [
                    'id' => (string) Str::uuid(),
                    'report_type' => 'book_inventory',
                    'file_format' => 'xlsx',
                    'status' => 'completed',
                    'progress' => 100,
                    'period_from' => now()->startOfMonth()->toDateString(),
                    'period_to' => now()->toDateString(),
                    'file_url' => '/storage/exports/persediaan-buku-des-2026.xlsx',
                    'expires_at' => now()->addDays(7),
                    'created_by' => $adminId,
                    'created_at' => now()->subHours(5),
                ],
                [
                    'id' => (string) Str::uuid(),
                    'report_type' => 'stock',
                    'file_format' => 'pdf',
                    'status' => 'completed',
                    'progress' => 100,
                    'period_from' => now()->startOfMonth()->toDateString(),
                    'period_to' => now()->toDateString(),
                    'file_url' => '/storage/exports/stok-gudang-des-2026.pdf',
                    'expires_at' => now()->addDays(6),
                    'created_by' => $adminId,
                    'created_at' => now()->subDay(),
                ],
                [
                    'id' => (string) Str::uuid(),
                    'report_type' => 'sales',
                    'file_format' => 'csv',
                    'status' => 'completed',
                    'progress' => 100,
                    'period_from' => now()->subMonth()->startOfMonth()->toDateString(),
                    'period_to' => now()->subMonth()->endOfMonth()->toDateString(),
                    'file_url' => '/storage/exports/penjualan-nov-2026.csv',
                    'expires_at' => now()->addDays(4),
                    'created_by' => $adminId,
                    'created_at' => now()->subDays(3),
                ],
            ]);
        }

        // 5. Additional Paid & Partial Orders/Invoices/Payments/AR Ledger/Reminders for demo partner
        $bookAula = DB::table('books')->where('title', 'AULA 1 INTERNACIONAL PLUS')->first();
        $bookScience = DB::table('books')->where('title', 'HOW TO BE GOOD AT SCIENCE, TECHNOLOGY & ENGINEERING')->first();

        if ($bookAula && ! DB::table('orders')->where('order_number', 'ORD-20261210-0002')->exists()) {
            $orderId = (string) Str::uuid();
            $invoiceId = (string) Str::uuid();
            $amount = 329550; // 3 x 109.850

            DB::table('orders')->insert([
                'id' => $orderId,
                'order_number' => 'ORD-20261210-0002',
                'partner_id' => $partnerId,
                'created_by' => $partnerUserId,
                'payment_method_id' => $transferId,
                'fulfillment_method' => 'delivery',
                'status' => 'completed',
                'total_items' => 3,
                'total_titles' => 1,
                'subtotal' => $amount,
                'total_amount' => $amount,
                'notes' => 'Mohon packing bubble wrap tebal.',
                'cancel_deadline' => now()->subDays(9),
                'created_at' => now()->subDays(10),
                'updated_at' => now()->subDays(8),
            ]);

            DB::table('order_items')->insert([
                'order_id' => $orderId,
                'book_id' => $bookAula->id,
                'title_snapshot' => $bookAula->title,
                'qty' => 3,
                'unit_price' => 109850,
                'subtotal' => $amount,
                'created_at' => now()->subDays(10),
                'updated_at' => now()->subDays(10),
            ]);

            DB::table('invoices')->insert([
                'id' => $invoiceId,
                'invoice_number' => 'INV-20261210-0002',
                'order_id' => $orderId,
                'partner_id' => $partnerId,
                'total_amount' => $amount,
                'paid_amount' => $amount,
                'outstanding_amount' => 0,
                'due_date' => now()->addDays(20)->toDateString(),
                'status' => 'paid',
                'pickup_code' => 'INV-20261210-0002',
                'issued_at' => now()->subDays(10),
                'created_at' => now()->subDays(10),
                'updated_at' => now()->subDays(9),
            ]);

            DB::table('payments')->insert([
                'id' => (string) Str::uuid(),
                'invoice_id' => $invoiceId,
                'partner_id' => $partnerId,
                'payment_method_id' => $transferId,
                'payment_date' => now()->subDays(9)->toDateString(),
                'reference_number' => 'TRF-BCA-20261211-8891',
                'proof_file_url' => '/storage/payment-proofs/sample-transfer.png',
                'verified_amount' => $amount,
                'status' => 'verified',
                'verified_by' => $adminId,
                'verified_at' => now()->subDays(9),
                'created_at' => now()->subDays(9),
            ]);

            DB::table('shipments')->insert([
                'id' => (string) Str::uuid(),
                'order_id' => $orderId,
                'source' => 'partner_address',
                'recipient_name' => 'Riaaa2 (sudut tulis shopee)',
                'recipient_phone' => '081200000002',
                'recipient_address' => 'Jl. Sudirman Kav. 21, Jakarta Selatan, DKI Jakarta 12190',
                'sender_name' => 'Toko Buku AMC',
                'sender_store' => 'AMC Book Distribution',
                'courier_awb' => 'JNE-2026121100991',
                'is_printed' => true,
                'printed_at' => now()->subDays(9),
                'printed_by' => $adminId,
                'created_at' => now()->subDays(10),
            ]);

            DB::table('ar_ledger_entries')->insert([
                [
                    'entry_number' => 'AR-20261210-000001',
                    'partner_id' => $partnerId,
                    'entry_type' => 'invoice_issued',
                    'debit' => $amount,
                    'credit' => 0,
                    'net_amount' => $amount,
                    'balance_before' => 0,
                    'balance_after' => $amount,
                    'reference_type' => 'invoice',
                    'reference_id' => $invoiceId,
                    'description' => 'Invoice INV-20261210-0002 diterbitkan.',
                    'occurred_at' => now()->subDays(10),
                ],
                [
                    'entry_number' => 'AR-20261211-000002',
                    'partner_id' => $partnerId,
                    'entry_type' => 'payment_received',
                    'debit' => 0,
                    'credit' => $amount,
                    'net_amount' => -$amount,
                    'balance_before' => $amount,
                    'balance_after' => 0,
                    'reference_type' => 'payment',
                    'reference_id' => $invoiceId,
                    'description' => 'Pembayaran lunas INV-20261210-0002 diverifikasi Keuangan.',
                    'occurred_at' => now()->subDays(9),
                ],
            ]);
        }

        if ($bookScience && ! DB::table('orders')->where('order_number', 'ORD-20261214-0003')->exists()) {
            $orderId2 = (string) Str::uuid();
            $invoiceId2 = (string) Str::uuid();
            $amount2 = 255400; // 2 x 127.700

            DB::table('orders')->insert([
                'id' => $orderId2,
                'order_number' => 'ORD-20261214-0003',
                'partner_id' => $partnerId,
                'created_by' => $partnerUserId,
                'payment_method_id' => $qrisId,
                'fulfillment_method' => 'delivery',
                'status' => 'shipped',
                'total_items' => 2,
                'total_titles' => 1,
                'subtotal' => $amount2,
                'total_amount' => $amount2,
                'cancel_deadline' => now()->subDays(5),
                'created_at' => now()->subDays(6),
                'updated_at' => now()->subDays(5),
            ]);

            DB::table('order_items')->insert([
                'order_id' => $orderId2,
                'book_id' => $bookScience->id,
                'title_snapshot' => $bookScience->title,
                'qty' => 2,
                'unit_price' => 127700,
                'subtotal' => $amount2,
                'created_at' => now()->subDays(6),
                'updated_at' => now()->subDays(6),
            ]);

            DB::table('invoices')->insert([
                'id' => $invoiceId2,
                'invoice_number' => 'INV-20261214-0003',
                'order_id' => $orderId2,
                'partner_id' => $partnerId,
                'total_amount' => $amount2,
                'paid_amount' => 150000,
                'outstanding_amount' => 105400,
                'due_date' => now()->addDays(4)->toDateString(),
                'status' => 'partial',
                'pickup_code' => 'INV-20261214-0003',
                'issued_at' => now()->subDays(6),
                'created_at' => now()->subDays(6),
                'updated_at' => now()->subDays(5),
            ]);

            DB::table('payments')->insert([
                'id' => (string) Str::uuid(),
                'invoice_id' => $invoiceId2,
                'partner_id' => $partnerId,
                'payment_method_id' => $qrisId,
                'payment_date' => now()->subDays(5)->toDateString(),
                'reference_number' => 'QRIS-20261215-4410',
                'proof_file_url' => '/storage/payment-proofs/sample-qris.png',
                'verified_amount' => 150000,
                'status' => 'verified',
                'verified_by' => $adminId,
                'verified_at' => now()->subDays(5),
                'created_at' => now()->subDays(5),
            ]);

            DB::table('shipments')->insert([
                'id' => (string) Str::uuid(),
                'order_id' => $orderId2,
                'source' => 'auto',
                'recipient_name' => 'Andi Pratama',
                'recipient_phone' => '081277889900',
                'recipient_address' => 'Jl. Kaliurang KM 7, Sleman, DI Yogyakarta 55281',
                'sender_name' => 'Riaaa2',
                'sender_store' => 'sudut tulis shopee',
                'is_printed' => true,
                'printed_at' => now()->subDays(5),
                'printed_by' => $adminId,
                'created_at' => now()->subDays(6),
            ]);

            $caseId = (string) Str::uuid();
            DB::table('collection_cases')->insert([
                'id' => $caseId,
                'partner_id' => $partnerId,
                'invoice_id' => $invoiceId2,
                'status' => 'in_progress',
                'assigned_to' => $adminId,
                'promise_date' => now()->addDays(3)->toDateString(),
                'promise_amount' => 105400,
                'notes' => 'Partner menjanjikan pelunasan sisa tagihan INV-20261214-0003 sebelum jatuh tempo.',
                'created_at' => now()->subDays(2),
            ]);

            DB::table('billing_reminders')->insert([
                [
                    'partner_id' => $partnerId,
                    'invoice_id' => $invoiceId2,
                    'case_id' => $caseId,
                    'channel' => 'whatsapp',
                    'message' => 'Halo sudut tulis shopee, sisa tagihan INV-20261214-0003 sebesar Rp 105.400 akan jatuh tempo dalam 4 hari.',
                    'status' => 'read',
                    'sent_at' => now()->subDays(2),
                    'sent_by' => $adminId,
                ],
                [
                    'partner_id' => $partnerId,
                    'invoice_id' => $invoiceId2,
                    'case_id' => $caseId,
                    'channel' => 'email',
                    'message' => 'Pengingat otomatis: Invoice INV-20261214-0003 memiliki sisa tagihan Rp 105.400.',
                    'status' => 'sent',
                    'sent_at' => now()->subDay(),
                    'sent_by' => null,
                ],
            ]);
        }

        // 6. Pending approval partner sample for Superadmin approval workflow
        $superAdminId = DB::table('users')->where('email', 'admin@amcbook.store')->value('id') ?? $adminId;
        if (! DB::table('users')->where('email', 'testing@gmail.com')->exists()) {
            $pendingUserId = (string) Str::uuid();
            DB::table('users')->insert([
                'id' => $pendingUserId,
                'role_id' => $partnerRoleId,
                'name' => 'Testing',
                'full_name' => 'Testing',
                'username' => 'testingaccount',
                'email' => 'testing@gmail.com',
                'phone' => '081299990001',
                'password' => $passwordHash,
                'status' => 'pending_approval',
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $pendingPartnerId = (string) Str::uuid();
            DB::table('partners')->insert([
                'id' => $pendingPartnerId,
                'user_id' => $pendingUserId,
                'business_name' => 'Testing Account',
                'pic_name' => 'Testing',
                'status' => 'active',
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            DB::table('partner_credits')->insert([
                'partner_id' => $pendingPartnerId,
                'credit_limit' => 0,
                'used_amount' => 0,
                'reserved_amount' => 0,
                'status' => 'active',
                'updated_at' => $now,
            ]);
        }

        // 7. Sample Audit Logs & Security Events
        if (DB::table('audit_logs')->count() === 0) {
            DB::table('audit_logs')->insert([
                [
                    'id' => (string) Str::uuid(),
                    'user_id' => $superAdminId,
                    'module' => 'AUTH',
                    'action' => 'auth.login',
                    'entity_type' => \App\Models\User::class,
                    'entity_id' => $superAdminId,
                    'ip_address' => '127.0.0.1',
                    'user_agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                    'payload' => json_encode(['note' => 'Initial super admin login']),
                    'created_at' => now()->subMinutes(15),
                ],
                [
                    'id' => (string) Str::uuid(),
                    'user_id' => $adminId,
                    'module' => 'INVENTORY',
                    'action' => 'stock.adjust',
                    'entity_type' => \App\Models\Stock::class,
                    'entity_id' => (string) DB::table('stocks')->value('id'),
                    'ip_address' => '127.0.0.1',
                    'user_agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                    'payload' => json_encode(['type' => 'stock_in', 'qty' => 10]),
                    'created_at' => now()->subHours(2),
                ],
            ]);
        }

        if (DB::table('security_events')->count() === 0) {
            $corr1 = (string) Str::uuid();
            $corr2 = (string) Str::uuid();
            DB::table('security_events')->insert([
                [
                    'id' => (string) Str::uuid(),
                    'event_type' => 'login_succeeded',
                    'description' => 'Login pengguna berhasil.',
                    'severity' => 'info',
                    'user_id' => $superAdminId,
                    'correlation_id' => $corr1,
                    'endpoint' => 'POST /login',
                    'ip_address' => '127.0.0.1',
                    'user_agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                    'integrity_hash' => \App\Support\AuditLogger::computeHash('login_succeeded', 'Login pengguna berhasil.', 'info', $superAdminId, $corr1, 'POST /login'),
                    'created_at' => now()->subMinutes(15),
                ],
                [
                    'id' => (string) Str::uuid(),
                    'event_type' => 'logout',
                    'description' => 'Pengguna logout dan token aktif dicabut.',
                    'severity' => 'info',
                    'user_id' => $adminId,
                    'correlation_id' => $corr2,
                    'endpoint' => 'POST /logout',
                    'ip_address' => '127.0.0.1',
                    'user_agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                    'integrity_hash' => \App\Support\AuditLogger::computeHash('logout', 'Pengguna logout dan token aktif dicabut.', 'info', $adminId, $corr2, 'POST /logout'),
                    'created_at' => now()->subHour(),
                ],
            ]);
        }
    }
}
