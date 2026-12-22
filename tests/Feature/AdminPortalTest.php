<?php

use App\Models\Category;
use App\Models\Partner;
use App\Models\Role;
use App\Models\SecurityEvent;
use App\Models\Shipment;
use App\Models\User;
use Database\Seeders\DummyDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->seed(DummyDataSeeder::class);
});

it('redirects non-admin users away from superadmin routes', function () {
    $partner = User::where('email', 'riafaturrohmann@gmail.com')->firstOrFail();
    $warehouse = User::where('email', 'admin@amc.test')->firstOrFail();

    $this->actingAs($partner)->get('/admin')->assertRedirect('/partner');
    $this->actingAs($warehouse)->get('/admin')->assertRedirect('/warehouse');
});

it('allows super admin to access all superadmin portal pages', function () {
    $superAdmin = User::where('email', 'admin@amcbook.store')->firstOrFail();

    $routes = [
        '/admin',
        '/admin/partners',
        '/admin/cetak-resi',
        '/admin/partner-orders',
        '/admin/qris',
        '/admin/invoices',
        '/admin/payments',
        '/admin/receivables',
        '/admin/billing-reminders',
        '/admin/reconciliation',
        '/admin/warehouse-reports',
        '/admin/books',
        '/admin/categories',
        '/admin/authors',
        '/admin/publishers',
        '/admin/inventory',
        '/admin/reports',
        '/admin/report-exports',
        '/admin/audit-logs',
        '/admin/security',
        '/admin/password',
        '/admin/users',
        '/admin/users?view=customers',
        '/admin/roles',
    ];

    foreach ($routes as $url) {
        $this->actingAs($superAdmin)->get($url)->assertOk();
    }
});

it('supports core superadmin workflows end-to-end', function () {
    $superAdmin = User::where('email', 'admin@amcbook.store')->firstOrFail();
    $this->actingAs($superAdmin);

    // 1. Approve pending partner
    $pendingPartner = Partner::whereHas('user', fn ($q) => $q->where('email', 'testing@gmail.com'))->firstOrFail();
    $this->post("/admin/partners/{$pendingPartner->id}/approve")->assertRedirect();
    expect($pendingPartner->user->fresh()->status)->toBe('active');

    // 2. Create & delete category (logs audit trail)
    $this->post('/admin/categories', [
        'name' => 'Manga',
        'slug' => 'manga',
        'sort_order' => 1,
        'status' => 'active',
    ])->assertRedirect();
    $category = Category::where('slug', 'manga')->firstOrFail();
    $this->delete("/admin/categories/{$category->id}")->assertRedirect();
    expect(Category::where('slug', 'manga')->exists())->toBeFalse();

    // 3. Batch mark shipments printed
    $shipmentIds = Shipment::where('is_printed', false)->pluck('id')->all();
    expect($shipmentIds)->not->toBeEmpty();
    $this->post('/admin/cetak-resi/mark-printed-batch', ['ids' => $shipmentIds])->assertRedirect();
    expect(Shipment::whereIn('id', $shipmentIds)->where('is_printed', false)->count())->toBe(0);

    // 4. Create new internal admin user
    $financeRole = Role::where('code', 'finance_admin')->firstOrFail();
    $this->post('/admin/users', [
        'name' => 'Finance Staff 2',
        'email' => 'finance2@amcbook.store',
        'status' => 'active',
        'password' => 'Password123!',
        'password_confirmation' => 'Password123!',
        'role_id' => $financeRole->id,
    ])->assertRedirect();
    expect(User::where('email', 'finance2@amcbook.store')->exists())->toBeTrue();

    // 5. Verify security event integrity
    $event = SecurityEvent::firstOrFail();
    $this->post("/admin/security/{$event->id}/verify")
        ->assertRedirect()
        ->assertSessionHas('success');
});
