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
        $isWarehouse = in_array($ctx['role_code'], ['warehouse_admin', 'finance_admin', 'super_admin'], true);

        if ($portal === 'warehouse' && ! $isWarehouse) {
            return redirect('/partner');
        }

        if ($portal === 'partner' && $isWarehouse) {
            return redirect('/warehouse');
        }

        return $next($request);
    }
}
