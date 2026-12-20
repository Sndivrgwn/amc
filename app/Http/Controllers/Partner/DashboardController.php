<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Support\PortalCache;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $data = PortalCache::rememberScoped("partner:{$user->id}", 'dashboard', function () use ($user): array {
            $row = DB::selectOne(
                'SELECT
                    p.business_name, p.pic_name, p.pic_phone, p.business_phone,
                    p.city, p.province, p.status AS partner_status,
                    COALESCE(pc.credit_limit, 0) AS credit_limit,
                    COALESCE(pc.used_amount, 0) AS used_amount,
                    COALESCE(pc.reserved_amount, 0) AS reserved_amount,
                    COALESCE(pc.status, \'active\') AS credit_status
                FROM partners p
                LEFT JOIN partner_credits pc ON pc.partner_id = p.id
                WHERE p.user_id = ?
                LIMIT 1',
                [$user->id]
            );

            $limit = (float) ($row?->credit_limit ?? 0);
            $used = (float) ($row?->used_amount ?? 0);
            $reserved = (float) ($row?->reserved_amount ?? 0);
            $available = max(0.0, $limit - $used - $reserved);

            return [
                'profile' => [
                    'username' => $user->username ?: $user->name,
                    'business_name' => $row?->business_name ?? $user->name,
                    'pic_name' => $row?->pic_name ?: 'Belum tersedia',
                    'pic_phone' => $row?->pic_phone ?: 'Belum tersedia',
                    'business_phone' => $row?->business_phone ?: 'Belum tersedia',
                    'email' => $user->email,
                    'city_province' => trim(implode(', ', array_filter([$row?->city, $row?->province]))) ?: 'Belum tersedia',
                    'status' => ($row?->partner_status ?? 'active') === 'active' ? 'Partner Aktif' : ucfirst((string) $row?->partner_status),
                ],
                'credit' => [
                    'credit_limit' => $limit,
                    'used_amount' => $used,
                    'reserved_amount' => $reserved,
                    'available_amount' => $available,
                    'usage_percent' => $limit > 0 ? round((($used + $reserved) / $limit) * 100, 1) : 0.0,
                    'status' => ($row?->credit_status ?? 'active') === 'active' ? 'Aktif' : 'Dibekukan',
                ],
            ];
        });

        return Inertia::render('partner/beranda', $data);
    }

    public function credit(Request $request): Response
    {
        $user = $request->user();
        $credit = PortalCache::rememberScoped("partner:{$user->id}", 'credit', function () use ($user): array {
            $row = DB::selectOne(
                'SELECT
                    COALESCE(pc.credit_limit, 0) AS credit_limit,
                    COALESCE(pc.used_amount, 0) AS used_amount,
                    COALESCE(pc.reserved_amount, 0) AS reserved_amount,
                    COALESCE(pc.status, \'active\') AS credit_status
                FROM partners p
                LEFT JOIN partner_credits pc ON pc.partner_id = p.id
                WHERE p.user_id = ?
                LIMIT 1',
                [$user->id]
            );

            $limit = (float) ($row?->credit_limit ?? 0);
            $used = (float) ($row?->used_amount ?? 0);
            $reserved = (float) ($row?->reserved_amount ?? 0);
            $available = max(0.0, $limit - $used - $reserved);

            return [
                'credit_limit' => $limit,
                'used_amount' => $used,
                'reserved_amount' => $reserved,
                'available_amount' => $available,
                'usage_percent' => $limit > 0 ? round((($used + $reserved) / $limit) * 100, 1) : 0.0,
                'status' => ($row?->credit_status ?? 'active') === 'active' ? 'Aktif' : 'Dibekukan',
            ];
        });

        return Inertia::render('partner/kredit', ['credit' => $credit]);
    }
}
