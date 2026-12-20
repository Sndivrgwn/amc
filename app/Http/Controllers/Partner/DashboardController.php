<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use App\Models\PartnerCredit;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $partner = $this->resolvePartner($request);
        $credit = $partner->credit ?? PartnerCredit::create([
            'partner_id' => $partner->id,
            'credit_limit' => 0,
            'used_amount' => 0,
            'reserved_amount' => 0,
            'status' => 'active',
        ]);

        return Inertia::render('partner/beranda', [
            'profile' => [
                'username' => $user->username ?: $user->name,
                'business_name' => $partner->business_name,
                'pic_name' => $partner->pic_name ?: 'Belum tersedia',
                'pic_phone' => $partner->pic_phone ?: 'Belum tersedia',
                'business_phone' => $partner->business_phone ?: 'Belum tersedia',
                'email' => $user->email,
                'city_province' => trim(implode(', ', array_filter([$partner->city, $partner->province]))) ?: 'Belum tersedia',
                'status' => $partner->status === 'active' ? 'Partner Aktif' : ucfirst($partner->status),
            ],
            'credit' => $this->formatCredit($credit),
        ]);
    }

    public function credit(Request $request): Response
    {
        $partner = $this->resolvePartner($request);
        $credit = $partner->credit ?? PartnerCredit::create([
            'partner_id' => $partner->id,
            'credit_limit' => 0,
            'used_amount' => 0,
            'reserved_amount' => 0,
            'status' => 'active',
        ]);

        return Inertia::render('partner/kredit', [
            'credit' => $this->formatCredit($credit),
        ]);
    }

    private function resolvePartner(Request $request): Partner
    {
        $user = $request->user();

        return Partner::with('credit')->firstOrCreate(
            ['user_id' => $user->id],
            [
                'business_name' => $user->full_name ?: $user->name,
                'pic_name' => $user->full_name ?: $user->name,
                'status' => 'active',
            ]
        );
    }

    /**
     * @return array<string, mixed>
     */
    private function formatCredit(PartnerCredit $credit): array
    {
        $limit = (float) $credit->credit_limit;
        $used = (float) $credit->used_amount;
        $reserved = (float) $credit->reserved_amount;
        $available = max(0.0, $limit - $used - $reserved);
        $percent = $limit > 0 ? round((($used + $reserved) / $limit) * 100, 1) : 0.0;

        return [
            'credit_limit' => $limit,
            'used_amount' => $used,
            'reserved_amount' => $reserved,
            'available_amount' => $available,
            'usage_percent' => $percent,
            'status' => $credit->status === 'active' ? 'Aktif' : 'Dibekukan',
        ];
    }
}
