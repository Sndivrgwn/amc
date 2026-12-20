<?php

namespace App\Http\Controllers\Warehouse;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Stock;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $processingCount = Order::whereIn('status', ['pending', 'accepted', 'processing'])->count();
        $waitingPaymentCount = Order::where('status', 'pending')->count();
        $lowStockCount = Stock::whereRaw('available_qty <= minimum_stock')->count();
        $activeOrderValue = (float) Order::whereIn('status', ['pending', 'accepted', 'processing', 'ready_for_pickup'])->sum('total_amount');

        return Inertia::render('warehouse/beranda', [
            'stats' => [
                'processing_orders' => $processingCount,
                'waiting_payment' => $waitingPaymentCount,
                'low_stock' => $lowStockCount,
                'active_order_value' => $activeOrderValue,
            ],
        ]);
    }
}
