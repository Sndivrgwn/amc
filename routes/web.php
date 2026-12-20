<?php

use Illuminate\Support\Facades\Route;

// Default entry redirects to login UI
Route::redirect('/', '/login')->name('home');

// Auth UI preview fallbacks (Fortify also handles /login and /register)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::redirect('dashboard', '/partner')->name('dashboard');
});

// Partner Portal UI Routes
Route::prefix('partner')->name('partner.')->group(function () {
    Route::inertia('/', 'partner/beranda')->name('beranda');
    Route::inertia('/profil', 'partner/profil')->name('profil');
    Route::inertia('/kredit', 'partner/kredit')->name('kredit');
    Route::inertia('/buku', 'partner/daftar-buku')->name('buku.index');
    Route::get('/buku/{slug}', function (string $slug) {
        return inertia('partner/detail-buku', ['slug' => $slug]);
    })->name('buku.show');
    Route::inertia('/keranjang', 'partner/keranjang')->name('keranjang');
    Route::inertia('/buat-pesanan', 'partner/buat-pesanan')->name('buat-pesanan');
    Route::inertia('/pesanan', 'partner/pesanan-saya')->name('pesanan.index');
    Route::get('/pesanan/{id}', function (string $id) {
        return inertia('partner/detail-pesanan', ['orderId' => $id]);
    })->name('pesanan.show');
    Route::inertia('/invoice', 'partner/invoice')->name('invoice.index');
    Route::get('/invoice/{id}', function (string $id) {
        return inertia('partner/invoice', ['invoiceId' => $id]);
    })->name('invoice.show');
    Route::inertia('/tagihan', 'partner/tagihan-saya')->name('tagihan');
    Route::inertia('/pengingat', 'partner/pengingat-tagihan')->name('pengingat');
    Route::inertia('/laporan', 'partner/laporan')->name('laporan');
});

// Warehouse Admin Portal UI Routes
Route::prefix('warehouse')->name('warehouse.')->group(function () {
    Route::inertia('/', 'warehouse/beranda')->name('beranda');
    Route::inertia('/cetak-resi', 'warehouse/cetak-resi')->name('cetak-resi');
    Route::inertia('/laporan-gudang', 'warehouse/laporan-gudang')->name('laporan-gudang');
    Route::inertia('/daftar-buku', 'warehouse/daftar-buku')->name('daftar-buku');
    Route::inertia('/stok-buku', 'warehouse/stok-buku')->name('stok-buku');
    Route::inertia('/laporan', 'warehouse/laporan')->name('laporan');
    Route::inertia('/unduh-laporan', 'warehouse/unduh-laporan')->name('unduh-laporan');
    Route::inertia('/ganti-password', 'warehouse/ganti-password')->name('ganti-password');
});

require __DIR__.'/settings.php';
