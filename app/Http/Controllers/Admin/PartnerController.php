<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use App\Models\PartnerCredit;
use App\Models\Role;
use App\Models\User;
use App\Support\AuditLogger;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PartnerController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $status = (string) $request->query('status', 'Semua');

        $pendingPartners = Partner::with(['user', 'credit'])
            ->whereHas('user', fn ($q) => $q->where('status', 'pending_approval'))
            ->latest()
            ->get()
            ->map(fn (Partner $p) => [
                'id' => $p->id,
                'business_name' => $p->business_name,
                'email' => $p->user?->email ?? '-',
                'pic_name' => $p->pic_name ?: ($p->user?->full_name ?? '-'),
                'created_at' => $p->created_at?->translatedFormat('d F Y H.i') ?? '-',
            ])
            ->all();

        $query = Partner::with(['user', 'credit'])
            ->whereHas('user', fn ($q) => $q->where('status', '!=', 'pending_approval'))
            ->latest();

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(business_name) LIKE ?', [$needle])
                    ->orWhereRaw('LOWER(COALESCE(pic_name, \'\')) LIKE ?', [$needle])
                    ->orWhereHas('user', fn ($uq) => $uq->whereRaw('LOWER(email) LIKE ?', [$needle]));
            });
        }

        if ($status !== '' && $status !== 'Semua') {
            $query->where('status', strtolower($status));
        }

        $partners = $query->paginate(15)->withQueryString()->through(fn (Partner $p) => [
            'id' => $p->id,
            'user_id' => $p->user_id,
            'business_name' => $p->business_name,
            'email' => $p->user?->email ?? '-',
            'phone' => $p->business_phone ?: ($p->user?->phone ?? ''),
            'pic_name' => $p->pic_name ?: '-',
            'pic_phone' => $p->pic_phone ?? '',
            'city' => $p->city ?? '',
            'province' => $p->province ?? '',
            'address' => $p->address ?? '',
            'notes' => $p->notes ?? '',
            'status' => ucfirst($p->status),
            'raw_status' => $p->status,
            'credit_limit' => (float) ($p->credit?->credit_limit ?? 0),
            'used_amount' => (float) ($p->credit?->used_amount ?? 0),
            'reserved_amount' => (float) ($p->credit?->reserved_amount ?? 0),
            'available_amount' => (float) ($p->credit?->available_amount ?? 0),
            'credit_status' => $p->credit?->status ?? 'active',
        ]);

        return Inertia::render('admin/partners', [
            'pending_partners' => $pendingPartners,
            'partners' => $partners,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'business_name' => ['required', 'string', 'max:150'],
            'pic_name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:150', 'unique:users,email'],
            'phone' => ['nullable', 'string', 'max:20'],
            'password' => ['required', 'string', 'min:8'],
            'credit_limit' => ['nullable', 'numeric', 'min:0'],
            'city' => ['nullable', 'string', 'max:100'],
            'province' => ['nullable', 'string', 'max:100'],
            'address' => ['nullable', 'string'],
        ]);

        $partner = DB::transaction(function () use ($validated, $request): Partner {
            $partnerRole = Role::firstOrCreate(['code' => 'partner'], ['name' => 'Pengguna']);
            $baseUsername = Str::slug($validated['business_name'], '');
            $username = ($baseUsername ?: 'partner').substr((string) time(), -4);

            $user = User::create([
                'role_id' => $partnerRole->id,
                'name' => $validated['pic_name'],
                'full_name' => $validated['pic_name'],
                'username' => $username,
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?: null,
                'password' => Hash::make($validated['password']),
                'status' => 'active',
                'approved_by' => $request->user()->id,
                'approved_at' => now(),
                'email_verified_at' => now(),
            ]);

            $partner = Partner::create([
                'user_id' => $user->id,
                'business_name' => $validated['business_name'],
                'business_phone' => $validated['phone'] ?: null,
                'pic_name' => $validated['pic_name'],
                'pic_phone' => $validated['phone'] ?: null,
                'city' => $validated['city'] ?: null,
                'province' => $validated['province'] ?: null,
                'address' => $validated['address'] ?: null,
                'status' => 'active',
            ]);

            PartnerCredit::create([
                'partner_id' => $partner->id,
                'credit_limit' => $validated['credit_limit'] ?? 0,
                'used_amount' => 0,
                'reserved_amount' => 0,
                'status' => 'active',
            ]);

            return $partner;
        });

        AuditLogger::log('PARTNER', 'partner.create', Partner::class, $partner->id, ['business_name' => $partner->business_name], $request);
        PortalCache::bump('warehouse');

        return back()->with('success', 'Partner baru berhasil ditambahkan.');
    }

    public function update(Request $request, Partner $partner): RedirectResponse
    {
        $validated = $request->validate([
            'business_name' => ['required', 'string', 'max:150'],
            'pic_name' => ['nullable', 'string', 'max:150'],
            'business_phone' => ['nullable', 'string', 'max:20'],
            'city' => ['nullable', 'string', 'max:100'],
            'province' => ['nullable', 'string', 'max:100'],
            'address' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
            'status' => ['required', 'in:active,inactive,suspended'],
            'credit_limit' => ['required', 'numeric', 'min:0'],
            'credit_status' => ['required', 'in:active,frozen'],
        ]);

        DB::transaction(function () use ($validated, $partner): void {
            $partner->update([
                'business_name' => $validated['business_name'],
                'pic_name' => $validated['pic_name'] ?: null,
                'business_phone' => $validated['business_phone'] ?: null,
                'city' => $validated['city'] ?: null,
                'province' => $validated['province'] ?: null,
                'address' => $validated['address'] ?: null,
                'notes' => $validated['notes'] ?: null,
                'status' => $validated['status'],
            ]);

            PartnerCredit::updateOrCreate(
                ['partner_id' => $partner->id],
                [
                    'credit_limit' => $validated['credit_limit'],
                    'status' => $validated['credit_status'],
                    'updated_at' => now(),
                ]
            );
        });

        if ($partner->user_id) {
            PortalCache::forgetUser($partner->user_id);
        }

        AuditLogger::log('PARTNER', 'partner.update', Partner::class, $partner->id, ['status' => $validated['status'], 'credit_limit' => $validated['credit_limit']], $request);

        return back()->with('success', 'Data Partner dan batas kredit berhasil diperbarui.');
    }

    public function approve(Request $request, Partner $partner): RedirectResponse
    {
        $user = $partner->user;
        if ($user) {
            $user->update([
                'status' => 'active',
                'approved_by' => $request->user()->id,
                'approved_at' => now(),
                'email_verified_at' => $user->email_verified_at ?? now(),
            ]);
            PortalCache::forgetUser($user->id);
        }

        $partner->update(['status' => 'active']);

        AuditLogger::log('PARTNER', 'partner.approve', Partner::class, $partner->id, ['business_name' => $partner->business_name], $request);

        return back()->with('success', 'Partner berhasil disetujui. Akun Partner sekarang sudah dapat digunakan untuk masuk.');
    }
}
