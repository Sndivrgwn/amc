<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BillingReminder;
use App\Models\Book;
use App\Models\CollectionCase;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\Payment;
use App\Models\ReportExport;
use App\Models\Stock;
use App\Models\StockMovement;
use App\Support\AuditLogger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    public function warehouseReports(Request $request): Response
    {
        $from = (string) $request->query('from', now()->subMonths(2)->startOfMonth()->toDateString());
        $to = (string) $request->query('to', now()->toDateString());

        $stocks = Stock::with(['book.category'])->get();
        $totalBooks = $stocks->count();
        $physicalUnits = (int) $stocks->sum('total_qty');
        $reservedUnits = (int) $stocks->sum('reserved_qty');
        $availableUnits = (int) $stocks->sum('available_qty');
        $outOfStockCount = $stocks->filter(fn (Stock $s) => $s->available_qty <= 0)->count();
        $lowStockCount = $stocks->filter(fn (Stock $s) => $s->available_qty > 0 && $s->available_qty <= $s->minimum_stock)->count();
        $stockValue = (float) $stocks->sum(fn (Stock $s) => $s->total_qty * (float) ($s->book?->price ?? 0));

        $movementsQuery = StockMovement::whereBetween('created_at', [$from.' 00:00:00', $to.' 23:59:59']);
        $movementCount = (clone $movementsQuery)->count();
        $movementQtySum = (int) (clone $movementsQuery)->get()->sum(fn (StockMovement $m) => abs($m->qty));

        $alertRows = $stocks
            ->filter(fn (Stock $s) => $s->available_qty <= $s->minimum_stock)
            ->map(fn (Stock $s) => [
                'id' => $s->id,
                'title' => $s->book?->title ?? '-',
                'sku' => $s->book?->sku ?: '-',
                'category' => $s->book?->category?->name ?? '-',
                'total_qty' => $s->total_qty,
                'reserved_qty' => $s->reserved_qty,
                'available_qty' => $s->available_qty,
                'minimum_stock' => $s->minimum_stock,
                'status' => $s->available_qty <= 0 ? 'Habis' : 'Menipis',
                'stock_value' => $s->total_qty * (float) ($s->book?->price ?? 0),
            ])
            ->values()
            ->all();

        return Inertia::render('admin/warehouse-reports', [
            'filters' => ['from' => $from, 'to' => $to],
            'generated_at' => now()->translatedFormat('d F Y \p\u\k\u\l H.i'),
            'summary' => [
                'total_books' => $totalBooks,
                'physical_units' => $physicalUnits,
                'available_units' => $availableUnits,
                'reserved_units' => $reservedUnits,
                'low_stock_count' => $lowStockCount,
                'out_of_stock_count' => $outOfStockCount,
                'stock_value' => $stockValue,
                'movement_count' => $movementCount,
                'movement_qty_sum' => $movementQtySum,
            ],
            'alert_rows' => $alertRows,
        ]);
    }

    public function businessReports(Request $request): Response
    {
        $tab = (string) $request->query('tab', 'summary');
        $from = (string) $request->query('from', now()->startOfMonth()->toDateString());
        $to = (string) $request->query('to', now()->toDateString());
        $partnerId = (string) $request->query('partner_id', '');

        $ordersQuery = Order::with('partner')
            ->where('status', '!=', 'cancelled')
            ->whereBetween('created_at', [$from.' 00:00:00', $to.' 23:59:59']);
        if ($partnerId !== '') {
            $ordersQuery->where('partner_id', $partnerId);
        }
        $orders = $ordersQuery->get();

        $invoicesQuery = Invoice::with('partner')
            ->whereIn('status', ['unpaid', 'partial', 'overdue'])
            ->where('outstanding_amount', '>', 0);
        if ($partnerId !== '') {
            $invoicesQuery->where('partner_id', $partnerId);
        }
        $openInvoices = $invoicesQuery->get();

        $stocks = Stock::with('book.category')->get();
        $activeCases = CollectionCase::whereIn('status', ['open', 'in_progress', 'promised'])->count();
        $collectedPayments = (float) Payment::where('status', 'verified')
            ->whereBetween('verified_at', [$from.' 00:00:00', $to.' 23:59:59'])
            ->when($partnerId !== '', fn ($q) => $q->where('partner_id', $partnerId))
            ->sum('verified_amount');

        $topSalesPartners = $orders
            ->groupBy('partner_id')
            ->map(fn ($group) => [
                'partner_name' => $group->first()?->partner?->business_name ?? '-',
                'orders_count' => $group->count(),
                'sales_total' => (float) $group->sum('total_amount'),
            ])
            ->sortByDesc('sales_total')
            ->values()
            ->take(10)
            ->all();

        $topDebtPartners = $openInvoices
            ->groupBy('partner_id')
            ->map(fn ($group) => [
                'partner_name' => $group->first()?->partner?->business_name ?? '-',
                'invoice_count' => $group->count(),
                'outstanding' => (float) $group->sum('outstanding_amount'),
            ])
            ->sortByDesc('outstanding')
            ->values()
            ->take(10)
            ->all();

        $inventoryRows = Book::with(['category', 'stock'])
            ->orderBy('title')
            ->limit(30)
            ->get()
            ->map(fn (Book $b) => [
                'id' => $b->id,
                'title' => $b->title,
                'category' => $b->category?->name ?? '-',
                'price' => (float) $b->price,
                'total_qty' => (int) ($b->stock?->total_qty ?? 0),
                'available_qty' => (int) ($b->stock?->available_qty ?? 0),
                'stock_value' => (int) ($b->stock?->total_qty ?? 0) * (float) $b->price,
            ])
            ->all();

        $reminderRows = BillingReminder::with(['partner', 'invoice'])
            ->latest('sent_at')
            ->limit(25)
            ->get()
            ->map(fn (BillingReminder $r) => [
                'id' => $r->id,
                'partner_name' => $r->partner?->business_name ?? '-',
                'invoice_number' => $r->invoice?->invoice_number ?? '-',
                'channel' => strtoupper($r->channel),
                'status' => ucfirst($r->status),
                'sent_at' => $r->sent_at?->translatedFormat('d M Y H.i') ?? '-',
            ])
            ->all();

        return Inertia::render('admin/reports', [
            'filters' => [
                'tab' => $tab,
                'from' => $from,
                'to' => $to,
                'partner_id' => $partnerId,
            ],
            'period_label' => Carbon::parse($from)->translatedFormat('d F Y').' — '.Carbon::parse($to)->translatedFormat('d F Y'),
            'generated_at' => now()->translatedFormat('d F Y \p\u\k\u\l H.i'),
            'partners_options' => Partner::orderBy('business_name')->get(['id', 'business_name']),
            'summary' => [
                'total_sales' => (float) $orders->sum('total_amount'),
                'orders_count' => $orders->count(),
                'total_outstanding' => (float) $openInvoices->sum('outstanding_amount'),
                'overdue_total' => (float) $openInvoices->filter(fn (Invoice $i) => $i->due_date && $i->due_date->isPast())->sum('outstanding_amount'),
                'ready_stock' => (int) $stocks->sum('available_qty'),
                'low_stock_books' => $stocks->filter(fn (Stock $s) => $s->available_qty > 0 && $s->available_qty <= $s->minimum_stock)->count(),
                'active_cases' => $activeCases,
                'collected_amount' => $collectedPayments,
            ],
            'top_sales_partners' => $topSalesPartners,
            'top_debt_partners' => $topDebtPartners,
            'inventory_rows' => $inventoryRows,
            'reminder_rows' => $reminderRows,
        ]);
    }

    public function exportList(): Response
    {
        $exports = ReportExport::with('creator')
            ->latest('created_at')
            ->limit(30)
            ->get()
            ->map(fn (ReportExport $e) => [
                'id' => $e->id,
                'report_type' => $e->report_type,
                'file_format' => strtoupper($e->file_format),
                'status' => ucfirst($e->status),
                'progress' => $e->progress,
                'period' => "{$e->period_from?->format('d/m/Y')} - {$e->period_to?->format('d/m/Y')}",
                'created_by' => $e->creator?->name ?? 'Admin',
                'created_at' => $e->created_at?->translatedFormat('d M Y, H.i') ?? '-',
                'expires_at' => $e->expires_at?->translatedFormat('d M Y, H.i') ?? '-',
            ])
            ->all();

        return Inertia::render('admin/report-exports', [
            'exports' => $exports,
        ]);
    }

    public function storeExport(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'report_type' => ['required', 'string', 'max:50'],
            'file_format' => ['required', 'in:xlsx,csv,pdf'],
            'period_from' => ['nullable', 'date'],
            'period_to' => ['nullable', 'date'],
        ]);

        $export = ReportExport::create([
            'report_type' => $validated['report_type'],
            'file_format' => $validated['file_format'],
            'status' => 'completed',
            'progress' => 100,
            'period_from' => $validated['period_from'] ?? now()->startOfMonth()->toDateString(),
            'period_to' => $validated['period_to'] ?? now()->toDateString(),
            'expires_at' => now()->addDays(7),
            'created_by' => $request->user()->id,
        ]);

        AuditLogger::log('REPORT', 'report.export', ReportExport::class, $export->id, $validated, $request);

        return back()->with('success', 'Laporan berhasil dibuat dan siap diunduh.');
    }

    public function downloadExport(ReportExport $reportExport): StreamedResponse
    {
        $filename = "{$reportExport->report_type}-".now()->format('Ymd-His').'.csv';

        return response()->streamDownload(function () use ($reportExport): void {
            $out = fopen('php://output', 'w');
            if (! $out) {
                return;
            }

            if ($reportExport->report_type === 'sales') {
                fputcsv($out, ['Nomor Pesanan', 'Partner', 'Status', 'Total', 'Tanggal']);
                Order::with('partner')->latest()->limit(200)->get()->each(function (Order $o) use ($out): void {
                    fputcsv($out, [$o->order_number, $o->partner?->business_name ?? '-', $o->status, $o->total_amount, $o->created_at?->toDateTimeString()]);
                });
            } elseif ($reportExport->report_type === 'receivables') {
                fputcsv($out, ['Invoice', 'Partner', 'Status', 'Total', 'Dibayar', 'Sisa', 'Jatuh Tempo']);
                Invoice::with('partner')->latest('issued_at')->limit(200)->get()->each(function (Invoice $i) use ($out): void {
                    fputcsv($out, [$i->invoice_number, $i->partner?->business_name ?? '-', $i->status, $i->total_amount, $i->paid_amount, $i->outstanding_amount, $i->due_date?->toDateString()]);
                });
            } else {
                fputcsv($out, ['Judul Buku', 'SKU', 'Kategori', 'Harga', 'Stok Fisik', 'Reserved', 'Tersedia']);
                Book::with(['category', 'stock'])->orderBy('title')->get()->each(function (Book $b) use ($out): void {
                    fputcsv($out, [$b->title, $b->sku ?? '-', $b->category?->name ?? '-', $b->price, $b->stock?->total_qty ?? 0, $b->stock?->reserved_qty ?? 0, $b->stock?->available_qty ?? 0]);
                });
            }

            fclose($out);
        }, $filename, ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
