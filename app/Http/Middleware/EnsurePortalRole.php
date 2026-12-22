<?php

namespace App\Http\Middleware;

use App\Support\PortalCache;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePortalRole
{
    public function handle(Request $request, Closure $next, string $portal): Response
    {
        $user = $request->user();

        if (! $user) {
            return redirect()->route('login');
        }

        $ctx = PortalCache::userContext($user);
        $roleCode = $ctx['role_code'];

        $isAdmin = in_array($roleCode, ['super_admin', 'owner', 'finance_admin', 'product_admin', 'sales'], true);
        $isWarehouse = $roleCode === 'warehouse_admin';

        $home = $isAdmin ? '/admin' : ($isWarehouse ? '/warehouse' : '/partner');

        if ($portal === 'admin' && ! $isAdmin) {
            return redirect($home);
        }

        if ($portal === 'warehouse' && ! $isWarehouse && ! $isAdmin) {
            return redirect($home);
        }

        if ($portal === 'partner' && ($isWarehouse || $isAdmin)) {
            return redirect($home);
        }

        return $next($request);
    }
}
