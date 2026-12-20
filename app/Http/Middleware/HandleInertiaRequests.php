<?php

namespace App\Http\Middleware;

use App\Support\PortalCache;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
        $ctx = $user ? PortalCache::userContext($user) : null;

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->full_name ?: $user->name,
                    'username' => $user->username ?: $user->name,
                    'email' => $user->email,
                    'phone' => $user->phone,
                    'role_code' => $ctx['role_code'] ?? 'partner',
                    'role_name' => $ctx['role_name'] ?? 'Pengguna',
                    'avatar_initial' => strtoupper(substr($user->username ?: $user->name, 0, 1)),
                    'partner' => $ctx && $ctx['partner_id'] ? [
                        'id' => $ctx['partner_id'],
                        'business_name' => $ctx['business_name'],
                        'status' => $ctx['partner_status'],
                    ] : null,
                ] : null,
            ],
            'cartCount' => $ctx['cart_count'] ?? 0,
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'status' => fn () => $request->session()->get('status'),
            ],
        ];
    }
}
