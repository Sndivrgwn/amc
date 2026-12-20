<?php

namespace App\Http\Controllers\Warehouse;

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
        $stats = PortalCache::rememberScoped('warehouse', 'dashboard', function (): array {
            $row = DB::selectOne(
                "SELECT
                    (SELECT COUNT(*) FROM orders WHERE status IN ('pending', 'accepted', 'processing')) AS processing_orders,
                    (SELECT COUNT(*) FROM orders WHERE status = 'pending') AS waiting_payment,
                    (SELECT COUNT(*) FROM stocks WHERE available_qty <= minimum_stock) AS low_stock,
                    (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE status IN ('pending', 'accepted', 'processing', 'ready_for_pickup')) AS active_order_value"
            );

            return [
                'processing_orders' => (int) ($row?->processing_orders ?? 0),
                'waiting_payment' => (int) ($row?->waiting_payment ?? 0),
                'low_stock' => (int) ($row?->low_stock ?? 0),
                'active_order_value' => (float) ($row?->active_order_value ?? 0),
            ];
        });

        return Inertia::render('warehouse/beranda', ['stats' => $stats]);
    }
}
