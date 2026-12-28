<?php

use App\Http\Controllers\Admin\CatalogController as AdminCatalogController;
use App\Http\Controllers\Admin\ChatController as AdminChatController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\FinanceController as AdminFinanceController;
use App\Http\Controllers\Admin\InventoryController as AdminInventoryController;
use App\Http\Controllers\Admin\PartnerController as AdminPartnerController;
use App\Http\Controllers\Admin\PartnerOrderController as AdminPartnerOrderController;
use App\Http\Controllers\Admin\QrisController as AdminQrisController;
use App\Http\Controllers\Admin\ReportController as AdminReportController;
use App\Http\Controllers\Admin\SecurityController as AdminSecurityController;
use App\Http\Controllers\Admin\SettingsController as AdminSettingsController;
use App\Http\Controllers\Admin\ShipmentController as AdminShipmentController;
use App\Http\Controllers\Auth\PortalAuthController;
use App\Http\Controllers\Partner\BillingController as PartnerBillingController;
use App\Http\Controllers\Partner\BookController as PartnerBookController;
use App\Http\Controllers\Partner\CartController as PartnerCartController;
use App\Http\Controllers\Partner\ChatController as PartnerChatController;
use App\Http\Controllers\Partner\DashboardController as PartnerDashboardController;
use App\Http\Controllers\Partner\InvoiceController as PartnerInvoiceController;
use App\Http\Controllers\Partner\OrderController as PartnerOrderController;
use App\Http\Controllers\Partner\ProfileController as PartnerProfileController;
use App\Http\Controllers\Partner\RegionController as PartnerRegionController;
use App\Http\Controllers\Warehouse\BookController as WarehouseBookController;
use App\Http\Controllers\Warehouse\ChatController as WarehouseChatController;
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
    ->whereIn('portal', ['partner', 'warehouse', 'admin'])
    ->name('portal.demo-login');

Route::middleware(['auth'])->get('/dashboard', function () {
    return redirect(auth()->user()->homePath());
})->name('dashboard');

// Super Admin Portal Routes
Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'portal.role:admin'])
    ->group(function () {
        Route::get('/', [AdminDashboardController::class, 'index'])->name('beranda');

        // Partner
        Route::get('/partners', [AdminPartnerController::class, 'index'])->name('partners.index');
        Route::post('/partners', [AdminPartnerController::class, 'store'])->name('partners.store');
        Route::patch('/partners/{partner}', [AdminPartnerController::class, 'update'])->name('partners.update');
        Route::post('/partners/{partner}/approve', [AdminPartnerController::class, 'approve'])->name('partners.approve');

        Route::get('/cetak-resi', [AdminShipmentController::class, 'index'])->name('cetak-resi');
        Route::post('/cetak-resi/{shipment}/mark-printed', [AdminShipmentController::class, 'markPrinted'])->name('cetak-resi.mark-printed');
        Route::post('/cetak-resi/mark-printed-batch', [AdminShipmentController::class, 'markPrintedBatch'])->name('cetak-resi.mark-printed-batch');

        Route::get('/chat', [AdminChatController::class, 'index'])->name('chat');
        Route::post('/chat/sessions', [AdminChatController::class, 'storeSession'])->name('chat.sessions.store');
        Route::post('/chat/sessions/{session}/messages', [AdminChatController::class, 'storeMessage'])->name('chat.messages.store');
        Route::post('/chat/sessions/{session}/quote', [AdminChatController::class, 'sendQuote'])->name('chat.quote.store');
        Route::post('/chat/sessions/{session}/create-order', [AdminChatController::class, 'createOrderFromChat'])->name('chat.order.store');
        Route::patch('/chat/sessions/{session}/close', [AdminChatController::class, 'close'])->name('chat.sessions.close');
        Route::post('/chat/sessions/{session}/read', [AdminChatController::class, 'markRead'])->name('chat.sessions.read');
        Route::post('/chat/read-all', [AdminChatController::class, 'markAllRead'])->name('chat.read-all');

        Route::get('/partner-orders', [AdminPartnerOrderController::class, 'index'])->name('partner-orders.index');
        Route::get('/partner-orders/{order}', [AdminPartnerOrderController::class, 'show'])->name('partner-orders.show');
        Route::patch('/partner-orders/{order}/status', [AdminPartnerOrderController::class, 'updateStatus'])->name('partner-orders.status');

        Route::get('/qris', [AdminQrisController::class, 'show'])->name('qris');
        Route::post('/qris', [AdminQrisController::class, 'update'])->name('qris.update');

        // Keuangan
        Route::get('/invoices', [AdminFinanceController::class, 'invoices'])->name('invoices');
        Route::get('/payments', [AdminFinanceController::class, 'payments'])->name('payments');
        Route::post('/payments/{payment}/verify', [AdminFinanceController::class, 'verifyPayment'])->name('payments.verify');
        Route::post('/payments/{payment}/reject', [AdminFinanceController::class, 'rejectPayment'])->name('payments.reject');
        Route::get('/receivables', [AdminFinanceController::class, 'receivables'])->name('receivables');
        Route::get('/billing-reminders', [AdminFinanceController::class, 'billingReminders'])->name('billing-reminders');
        Route::post('/billing-reminders', [AdminFinanceController::class, 'storeReminder'])->name('billing-reminders.store');
        Route::patch('/collection-cases/{collectionCase}', [AdminFinanceController::class, 'updateCollectionCase'])->name('collection-cases.update');
        Route::get('/reconciliation', [AdminFinanceController::class, 'reconciliation'])->name('reconciliation');
        Route::post('/reconciliation/sync', [AdminFinanceController::class, 'syncReconciliation'])->name('reconciliation.sync');

        // Gudang
        Route::get('/warehouse-reports', [AdminReportController::class, 'warehouseReports'])->name('warehouse-reports');

        // Buku & Stok
        Route::get('/books', [AdminCatalogController::class, 'books'])->name('books.index');
        Route::post('/books', [AdminCatalogController::class, 'storeBook'])->name('books.store');
        Route::put('/books/{book}', [AdminCatalogController::class, 'updateBook'])->name('books.update');
        Route::delete('/books/{book}', [AdminCatalogController::class, 'destroyBook'])->name('books.destroy');
        Route::post('/books/{book}/images', [AdminCatalogController::class, 'storeBookImage'])->name('books.images.store');
        Route::delete('/books/{book}/images/{image}', [AdminCatalogController::class, 'destroyBookImage'])->name('books.images.destroy');

        Route::get('/categories', [AdminCatalogController::class, 'categories'])->name('categories.index');
        Route::post('/categories', [AdminCatalogController::class, 'storeCategory'])->name('categories.store');
        Route::put('/categories/{category}', [AdminCatalogController::class, 'updateCategory'])->name('categories.update');
        Route::delete('/categories/{category}', [AdminCatalogController::class, 'destroyCategory'])->name('categories.destroy');

        Route::get('/authors', [AdminCatalogController::class, 'authors'])->name('authors.index');
        Route::post('/authors', [AdminCatalogController::class, 'storeAuthor'])->name('authors.store');
        Route::put('/authors/{author}', [AdminCatalogController::class, 'updateAuthor'])->name('authors.update');
        Route::delete('/authors/{author}', [AdminCatalogController::class, 'destroyAuthor'])->name('authors.destroy');

        Route::get('/publishers', [AdminCatalogController::class, 'publishers'])->name('publishers.index');
        Route::post('/publishers', [AdminCatalogController::class, 'storePublisher'])->name('publishers.store');
        Route::put('/publishers/{publisher}', [AdminCatalogController::class, 'updatePublisher'])->name('publishers.update');
        Route::delete('/publishers/{publisher}', [AdminCatalogController::class, 'destroyPublisher'])->name('publishers.destroy');

        Route::get('/inventory', [AdminInventoryController::class, 'index'])->name('inventory.index');
        Route::post('/inventory/{book}/adjust', [AdminInventoryController::class, 'adjust'])->name('inventory.adjust');
        Route::patch('/inventory/{book}/minimum', [AdminInventoryController::class, 'updateMinimum'])->name('inventory.minimum');

        // Laporan & Keamanan
        Route::get('/reports', [AdminReportController::class, 'businessReports'])->name('reports');
        Route::get('/report-exports', [AdminReportController::class, 'exportList'])->name('report-exports');
        Route::post('/report-exports', [AdminReportController::class, 'storeExport'])->name('report-exports.store');
        Route::get('/report-exports/{reportExport}/download', [AdminReportController::class, 'downloadExport'])->name('report-exports.download');

        Route::get('/audit-logs', [AdminSecurityController::class, 'auditLogs'])->name('audit-logs');
        Route::get('/security', [AdminSecurityController::class, 'security'])->name('security');
        Route::post('/security/{securityEvent}/verify', [AdminSecurityController::class, 'verifyEvent'])->name('security.verify');

        // Pengaturan
        Route::get('/password', [AdminSettingsController::class, 'editPassword'])->name('password.edit');
        Route::put('/password', [AdminSettingsController::class, 'updatePassword'])->name('password.update');

        Route::get('/users', [AdminSettingsController::class, 'users'])->name('users.index');
        Route::post('/users', [AdminSettingsController::class, 'storeUser'])->name('users.store');
        Route::put('/users/{user}', [AdminSettingsController::class, 'updateUser'])->name('users.update');
        Route::post('/users/{user}/promote', [AdminSettingsController::class, 'promoteUser'])->name('users.promote');
        Route::delete('/users/{user}', [AdminSettingsController::class, 'destroyUser'])->name('users.destroy');

        Route::get('/roles', [AdminSettingsController::class, 'roles'])->name('roles.index');
        Route::put('/roles/{role}/permissions', [AdminSettingsController::class, 'syncRolePermissions'])->name('roles.permissions');
    });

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

        Route::get('/wilayah/provinces', [PartnerRegionController::class, 'provinces'])->name('wilayah.provinces');
        Route::get('/wilayah/regencies/{provinceCode}', [PartnerRegionController::class, 'regencies'])->name('wilayah.regencies');
        Route::get('/wilayah/districts/{regencyCode}', [PartnerRegionController::class, 'districts'])->name('wilayah.districts');
        Route::get('/wilayah/villages/{districtCode}', [PartnerRegionController::class, 'villages'])->name('wilayah.villages');

        Route::get('/pesanan', [PartnerOrderController::class, 'index'])->name('pesanan.index');
        Route::get('/pesanan/{order}', [PartnerOrderController::class, 'show'])->name('pesanan.show');
        Route::post('/pesanan/{order}/cancel', [PartnerOrderController::class, 'cancel'])->name('pesanan.cancel');

        Route::get('/invoice', [PartnerInvoiceController::class, 'index'])->name('invoice.index');
        Route::get('/invoice/{invoice}', [PartnerInvoiceController::class, 'show'])->name('invoice.show');
        Route::post('/invoice/{invoice}/payments', [PartnerInvoiceController::class, 'storePayment'])->name('invoice.payments.store');

        Route::get('/tagihan', [PartnerBillingController::class, 'tagihan'])->name('tagihan');
        Route::get('/pengingat', [PartnerBillingController::class, 'pengingat'])->name('pengingat');
        Route::get('/laporan', [PartnerBillingController::class, 'laporan'])->name('laporan');
        Route::get('/chat', [PartnerChatController::class, 'index'])->name('chat');
        Route::post('/chat/sessions', [PartnerChatController::class, 'storeSession'])->name('chat.sessions.store');
        Route::post('/chat/sessions/{session}/messages', [PartnerChatController::class, 'storeMessage'])->name('chat.messages.store');
        Route::post('/chat/sessions/{session}/order-request', [PartnerChatController::class, 'submitOrderRequest'])->name('chat.order-request');
        Route::post('/chat/sessions/{session}/quotes/{quoteId}/approve', [PartnerChatController::class, 'approveQuote'])->name('chat.quotes.approve');
        Route::post('/chat/sessions/{session}/handoff', [PartnerChatController::class, 'handoff'])->name('chat.sessions.handoff');
        Route::patch('/chat/sessions/{session}/close', [PartnerChatController::class, 'close'])->name('chat.sessions.close');
        Route::post('/chat/sessions/{session}/read', [PartnerChatController::class, 'markRead'])->name('chat.sessions.read');
    });

// Warehouse Admin Portal Routes (Real Supabase DB)
Route::prefix('warehouse')
    ->name('warehouse.')
    ->middleware(['auth', 'portal.role:warehouse'])
    ->group(function () {
        Route::get('/', [WarehouseDashboardController::class, 'index'])->name('beranda');

        Route::get('/cetak-resi', [WarehouseShipmentController::class, 'index'])->name('cetak-resi');
        Route::post('/cetak-resi/{shipment}/mark-printed', [WarehouseShipmentController::class, 'markPrinted'])->name('cetak-resi.mark-printed');

        Route::get('/chat', [WarehouseChatController::class, 'index'])->name('chat');
        Route::post('/chat/sessions', [WarehouseChatController::class, 'storeSession'])->name('chat.sessions.store');
        Route::post('/chat/sessions/{session}/messages', [WarehouseChatController::class, 'storeMessage'])->name('chat.messages.store');
        Route::post('/chat/sessions/{session}/quote', [WarehouseChatController::class, 'sendQuote'])->name('chat.quote.store');
        Route::post('/chat/sessions/{session}/create-order', [WarehouseChatController::class, 'createOrderFromChat'])->name('chat.order.store');
        Route::patch('/chat/sessions/{session}/close', [WarehouseChatController::class, 'close'])->name('chat.sessions.close');
        Route::post('/chat/sessions/{session}/read', [WarehouseChatController::class, 'markRead'])->name('chat.sessions.read');
        Route::post('/chat/read-all', [WarehouseChatController::class, 'markAllRead'])->name('chat.read-all');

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
