<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\Payment;
use App\Models\Stock;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $now = now();
        $monthStart = $now->copy()->startOfMonth();

        // Ringkasan Penjualan
        $salesTotal = (float) Order::where('status', '!=', 'cancelled')
            ->where('created_at', '>=', $monthStart)
            ->sum('total_amount');
        $ordersCount = Order::where('status', '!=', 'cancelled')
            ->where('created_at', '>=', $monthStart)
            ->count();
        $paidOrdersCount = Invoice::where('status', 'paid')
            ->where('created_at', '>=', $monthStart)
            ->count();
        $completedPaymentsCount = Payment::where('status', 'verified')
            ->where('verified_at', '>=', $monthStart)
            ->count();

        $allStocks = Stock::all();
        $attentionStockCount = $allStocks->filter(fn (Stock $s) => $s->available_qty <= $s->minimum_stock)->count();
        $lowStockOnlyCount = $allStocks->filter(fn (Stock $s) => $s->available_qty > 0 && $s->available_qty <= $s->minimum_stock)->count();

        // Keuangan Partner
        $openInvoices = Invoice::with('partner')
            ->whereIn('status', ['unpaid', 'partial', 'overdue'])
            ->where('outstanding_amount', '>', 0)
            ->get();

        $totalOutstanding = (float) $openInvoices->sum('outstanding_amount');
        $monthlyPaymentsAmount = (float) Payment::where('status', 'verified')
            ->where('verified_at', '>=', $monthStart)
            ->sum('verified_amount');

        $overdueInvoices = $openInvoices->filter(fn (Invoice $inv) => $inv->due_date && $inv->due_date->isPast());
        $overdueAmount = (float) $overdueInvoices->sum('outstanding_amount');
        $overdueCount = $overdueInvoices->count();
        $overduePercent = $totalOutstanding > 0 ? round(($overdueAmount / $totalOutstanding) * 100, 1) : 0;

        $pendingPaymentsCount = Payment::where('status', 'pending_verification')->count();

        // Umur Tagihan (Aging Buckets)
        $aging = [
            'not_due' => ['amount' => 0.0, 'count' => 0],
            'd1_30' => ['amount' => 0.0, 'count' => 0],
            'd31_60' => ['amount' => 0.0, 'count' => 0],
            'd61_90' => ['amount' => 0.0, 'count' => 0],
            'd90_plus' => ['amount' => 0.0, 'count' => 0],
        ];

        foreach ($openInvoices as $inv) {
            $amt = (float) $inv->outstanding_amount;
            if (! $inv->due_date || ! $inv->due_date->isPast()) {
                $aging['not_due']['amount'] += $amt;
                $aging['not_due']['count']++;
            } else {
                $daysLate = (int) $inv->due_date->diffInDays($now);
                if ($daysLate <= 30) {
                    $aging['d1_30']['amount'] += $amt;
                    $aging['d1_30']['count']++;
                } elseif ($daysLate <= 60) {
                    $aging['d31_60']['amount'] += $amt;
                    $aging['d31_60']['count']++;
                } elseif ($daysLate <= 90) {
                    $aging['d61_90']['amount'] += $amt;
                    $aging['d61_90']['count']++;
                } else {
                    $aging['d90_plus']['amount'] += $amt;
                    $aging['d90_plus']['count']++;
                }
            }
        }

        // Kondisi Pembayaran Partner
        $partners = Partner::with(['credit', 'invoices' => fn ($q) => $q->where('status', '!=', 'void')])
            ->get()
            ->map(function (Partner $p) {
                $totalBilled = (float) $p->invoices->sum('total_amount');
                $totalPaid = (float) $p->invoices->sum('paid_amount');
                $outstanding = (float) $p->invoices->whereIn('status', ['unpaid', 'partial', 'overdue'])->sum('outstanding_amount');
                $hasOverdue = $p->invoices->contains(fn (Invoice $i) => in_array($i->status, ['unpaid', 'partial', 'overdue'], true) && $i->outstanding_amount > 0 && $i->due_date && $i->due_date->isPast());
                $paidPct = $totalBilled > 0 ? round(($totalPaid / $totalBilled) * 100, 2) : 0;

                return [
                    'id' => $p->id,
                    'business_name' => $p->business_name,
                    'pic_name' => $p->pic_name ?: '-',
                    'invoice_count' => $p->invoices->count(),
                    'total_billed' => $totalBilled,
                    'total_paid' => $totalPaid,
                    'outstanding' => $outstanding,
                    'available_credit' => (float) ($p->credit?->available_amount ?? 0),
                    'paid_percent' => $paidPct,
                    'status_label' => $hasOverdue ? 'Terlambat' : 'Aman',
                ];
            })
            ->sortByDesc('outstanding')
            ->values()
            ->all();

        // Perkiraan Pembayaran Masuk (Next 30 days grouped by due_date)
        $forecastEnd = $now->copy()->addDays(30)->endOfDay();
        $forecastGroups = $openInvoices
            ->filter(fn (Invoice $inv) => $inv->due_date && $inv->due_date->lte($forecastEnd))
            ->groupBy(fn (Invoice $inv) => $inv->due_date->toDateString())
            ->sortKeys()
            ->map(function ($group, string $date) {
                return [
                    'date' => $date,
                    'date_label' => Carbon::parse($date)->translatedFormat('d F Y'),
                    'amount' => (float) $group->sum('outstanding_amount'),
                    'invoice_count' => $group->count(),
                ];
            })
            ->values()
            ->all();

        // Pekerjaan Hari Ini
        $processingOrders = Order::whereIn('status', ['pending', 'accepted', 'processing'])->count();
        $waitingPaymentOrders = Order::where('status', 'pending')->count();
        $activeOrderValue = (float) Order::whereIn('status', ['pending', 'accepted', 'processing', 'ready_for_pickup'])->sum('total_amount');

        return Inertia::render('admin/beranda', [
            'sales' => [
                'total_sales' => $salesTotal,
                'orders_count' => $ordersCount,
                'paid_orders_count' => $paidOrdersCount,
                'completed_payments' => $completedPaymentsCount,
                'attention_stock' => $attentionStockCount,
            ],
            'finance' => [
                'total_outstanding' => $totalOutstanding,
                'monthly_payments' => $monthlyPaymentsAmount,
                'overdue_amount' => $overdueAmount,
                'overdue_count' => $overdueCount,
                'overdue_percent' => $overduePercent,
                'pending_payments' => $pendingPaymentsCount,
            ],
            'aging' => $aging,
            'partner_conditions' => $partners,
            'expected_income' => [
                'total' => $totalOutstanding,
                'days' => $forecastGroups,
            ],
            'today' => [
                'processing_orders' => $processingOrders,
                'waiting_payment' => $waitingPaymentOrders,
                'pending_payments' => $pendingPaymentsCount,
                'low_stock' => $lowStockOnlyCount,
                'active_order_value' => $activeOrderValue,
            ],
        ]);
    }
}
