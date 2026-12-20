<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePortalRole
{
    public function handle(Request $request, Closure $next, string $portal): Response
    {
        $user = $request->user()?->loadMissing('role', 'partner');

        if (! $user) {
            return redirect()->route('login');
        }

        if ($portal === 'warehouse' && ! $user->isWarehouseStaff()) {
            return redirect('/partner');
        }

        if ($portal === 'partner' && $user->isWarehouseStaff()) {
            return redirect('/warehouse');
        }

        return $next($request);
    }
}
