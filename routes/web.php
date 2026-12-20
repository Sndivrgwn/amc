<?php

use App\Http\Controllers\Auth\PortalAuthController;
use App\Http\Controllers\Partner\BillingController as PartnerBillingController;
use App\Http\Controllers\Partner\BookController as PartnerBookController;
use App\Http\Controllers\Partner\CartController as PartnerCartController;
use App\Http\Controllers\Partner\DashboardController as PartnerDashboardController;
use App\Http\Controllers\Partner\InvoiceController as PartnerInvoiceController;
use App\Http\Controllers\Partner\OrderController as PartnerOrderController;
use App\Http\Controllers\Partner\ProfileController as PartnerProfileController;
use App\Http\Controllers\Warehouse\BookController as WarehouseBookController;
use App\Http\Controllers\Warehouse\DashboardController as WarehouseDashboardController;
use App\Http\Controllers\Warehouse\PasswordController as WarehousePasswordController;
use App\Http\Controllers\Warehouse\ReportController as WarehouseReportController;
use App\Http\Controllers\Warehouse\ShipmentController as WarehouseShipmentController;
use App\Http\Controllers\Warehouse\StockController as WarehouseStockController;
use Illuminate\Support\Facades\Route;

// Entry & Portal Auth
Route::redirect('/', '/login')->name('home');

Route::get('/login', [PortalAuthController::class, 'showLogin'])->name('login');
Route::post('/login', [PortalAuthController::class, 'login'])->name('portal.login');
Route::get('/register', [PortalAuthController::class, 'showRegister'])->name('register');
Route::post('/register', [PortalAuthController::class, 'register'])->name('portal.register');
Route::post('/logout', [PortalAuthController::class, 'logout'])->name('logout');
Route::post('/demo-login/{portal}', [PortalAuthController::class, 'quickDemoLogin'])
    ->whereIn('portal', ['partner', 'warehouse'])
    ->name('portal.demo-login');

Route::middleware(['auth'])->get('/dashboard', function () {
    return auth()->user()->isWarehouseStaff()
        ? redirect('/warehouse')
        : redirect('/partner');
})->name('dashboard');

// Partner Portal Routes (Real Supabase DB)
Route::prefix('partner')
    ->name('partner.')
    ->middleware(['auth', 'portal.role:partner'])
    ->group(function () {
        Route::get('/', [PartnerDashboardController::class, 'index'])->name('beranda');
        Route::get('/kredit', [PartnerDashboardController::class, 'credit'])->name('kredit');

        Route::get('/profil', [PartnerProfileController::class, 'show'])->name('profil');
        Route::patch('/profil/akun', [PartnerProfileController::class, 'updateAccount'])->name('profil.akun');
        Route::patch('/profil/usaha', [PartnerProfileController::class, 'updateBusiness'])->name('profil.usaha');
        Route::put('/profil/password', [PartnerProfileController::class, 'updatePassword'])->name('profil.password');

        Route::get('/buku', [PartnerBookController::class, 'index'])->name('buku.index');
        Route::get('/buku/{book}', [PartnerBookController::class, 'show'])->name('buku.show');

        Route::get('/keranjang', [PartnerCartController::class, 'index'])->name('keranjang');
        Route::post('/keranjang/items', [PartnerCartController::class, 'addItem'])->name('keranjang.add');
        Route::patch('/keranjang/items/{item}', [PartnerCartController::class, 'updateItem'])->name('keranjang.update');
        Route::delete('/keranjang/items/{item}', [PartnerCartController::class, 'removeItem'])->name('keranjang.remove');
        Route::delete('/keranjang', [PartnerCartController::class, 'clear'])->name('keranjang.clear');
        Route::post('/keranjang/check', [PartnerCartController::class, 'check'])->name('keranjang.check');

        Route::get('/buat-pesanan', [PartnerOrderController::class, 'checkout'])->name('buat-pesanan');
        Route::post('/buat-pesanan', [PartnerOrderController::class, 'store'])->name('buat-pesanan.store');

        Route::get('/pesanan', [PartnerOrderController::class, 'index'])->name('pesanan.index');
        Route::get('/pesanan/{order}', [PartnerOrderController::class, 'show'])->name('pesanan.show');
        Route::post('/pesanan/{order}/cancel', [PartnerOrderController::class, 'cancel'])->name('pesanan.cancel');

        Route::get('/invoice', [PartnerInvoiceController::class, 'index'])->name('invoice.index');
        Route::get('/invoice/{invoice}', [PartnerInvoiceController::class, 'show'])->name('invoice.show');
        Route::post('/invoice/{invoice}/payments', [PartnerInvoiceController::class, 'storePayment'])->name('invoice.payments.store');

        Route::get('/tagihan', [PartnerBillingController::class, 'tagihan'])->name('tagihan');
        Route::get('/pengingat', [PartnerBillingController::class, 'pengingat'])->name('pengingat');
        Route::get('/laporan', [PartnerBillingController::class, 'laporan'])->name('laporan');
    });

// Warehouse Admin Portal Routes (Real Supabase DB)
Route::prefix('warehouse')
    ->name('warehouse.')
    ->middleware(['auth', 'portal.role:warehouse'])
    ->group(function () {
        Route::get('/', [WarehouseDashboardController::class, 'index'])->name('beranda');

        Route::get('/cetak-resi', [WarehouseShipmentController::class, 'index'])->name('cetak-resi');
        Route::post('/cetak-resi/{shipment}/mark-printed', [WarehouseShipmentController::class, 'markPrinted'])->name('cetak-resi.mark-printed');

        Route::get('/daftar-buku', [WarehouseBookController::class, 'index'])->name('daftar-buku');
        Route::post('/daftar-buku', [WarehouseBookController::class, 'store'])->name('daftar-buku.store');
        Route::put('/daftar-buku/{book}', [WarehouseBookController::class, 'update'])->name('daftar-buku.update');
        Route::post('/daftar-buku/{book}/images', [WarehouseBookController::class, 'storeImage'])->name('daftar-buku.images.store');
        Route::delete('/daftar-buku/{book}/images/{image}', [WarehouseBookController::class, 'destroyImage'])->name('daftar-buku.images.destroy');

        Route::get('/stok-buku', [WarehouseStockController::class, 'index'])->name('stok-buku');
        Route::post('/stok-buku/{book}/adjust', [WarehouseStockController::class, 'adjust'])->name('stok-buku.adjust');
        Route::patch('/stok-buku/{book}/minimum', [WarehouseStockController::class, 'updateMinimum'])->name('stok-buku.minimum');

        Route::get('/laporan-gudang', [WarehouseReportController::class, 'warehouseStock'])->name('laporan-gudang');
        Route::get('/laporan', [WarehouseReportController::class, 'business'])->name('laporan');
        Route::get('/unduh-laporan', [WarehouseReportController::class, 'exportList'])->name('unduh-laporan');
        Route::post('/unduh-laporan', [WarehouseReportController::class, 'storeExport'])->name('unduh-laporan.store');

        Route::get('/ganti-password', [WarehousePasswordController::class, 'edit'])->name('ganti-password');
        Route::put('/ganti-password', [WarehousePasswordController::class, 'update'])->name('ganti-password.update');
    });

require __DIR__.'/settings.php';
