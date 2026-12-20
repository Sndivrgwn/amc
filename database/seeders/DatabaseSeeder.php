<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $now = now();

        DB::table('roles')->upsert(
            [
                ['code' => 'partner', 'name' => 'Pengguna / Partner', 'created_at' => $now, 'updated_at' => $now],
                ['code' => 'warehouse_admin', 'name' => 'Warehouse Admin', 'created_at' => $now, 'updated_at' => $now],
                ['code' => 'finance_admin', 'name' => 'Finance Admin', 'created_at' => $now, 'updated_at' => $now],
                ['code' => 'super_admin', 'name' => 'Super Admin', 'created_at' => $now, 'updated_at' => $now],
            ],
            ['code'],
            ['name', 'updated_at']
        );

        DB::table('payment_methods')->upsert(
            [
                [
                    'code' => 'qris',
                    'name' => 'QRIS Toko Buku',
                    'instructions' => "1. Scan gambar QRIS menggunakan aplikasi pembayaran.\n2. Masukkan nominal pembayaran.\n3. Simpan bukti transaksi.\n4. Upload bukti transaksi untuk diverifikasi admin.",
                    'is_active' => true,
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'code' => 'transfer',
                    'name' => 'Transfer Bank',
                    'instructions' => 'Transfer ke rekening resmi perusahaan lalu unggah bukti transaksi.',
                    'is_active' => true,
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                [
                    'code' => 'credit',
                    'name' => 'Kredit Partner',
                    'instructions' => 'Tagihan otomatis memotong batas kredit Partner yang tersedia.',
                    'is_active' => true,
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
            ],
            ['code'],
            ['name', 'instructions', 'is_active', 'updated_at']
        );
    }
}
