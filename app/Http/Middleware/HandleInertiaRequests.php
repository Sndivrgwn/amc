<?php

namespace App\Http\Middleware;

use App\Models\Cart;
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
        $user = $request->user()?->loadMissing('role', 'partner');
        $cartCount = 0;

        if ($user?->partner) {
            $cartCount = (int) Cart::where('partner_id', $user->partner->id)
                ->withSum('items', 'qty')
                ->value('items_sum_qty');
        }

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
                    'role_code' => $user->role?->code ?? 'partner',
                    'role_name' => $user->role?->name ?? 'Pengguna',
                    'avatar_initial' => strtoupper(substr($user->username ?: $user->name, 0, 1)),
                    'partner' => $user->partner ? [
                        'id' => $user->partner->id,
                        'business_name' => $user->partner->business_name,
                        'status' => $user->partner->status,
                    ] : null,
                ] : null,
            ],
            'cartCount' => $cartCount,
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'status' => fn () => $request->session()->get('status'),
            ],
        ];
    }
}
