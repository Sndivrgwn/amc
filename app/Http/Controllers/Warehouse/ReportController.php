<?php

namespace App\Http\Controllers\Warehouse;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Category;
use App\Models\ReportExport;
use App\Models\Stock;
use App\Models\StockMovement;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    public function warehouseStock(Request $request): Response
    {
        $from = (string) $request->query('from', now()->startOfMonth()->toDateString());
        $to = (string) $request->query('to', now()->toDateString());

        $stocks = Stock::with('book')->get();
        $totalUnits = (int) $stocks->sum('total_qty');
        $reservedUnits = (int) $stocks->sum('reserved_qty');
        $lowStockCount = $stocks->filter(fn (Stock $s) => $s->available_qty <= $s->minimum_stock)->count();
        $stockValue = (float) $stocks->sum(fn (Stock $s) => $s->total_qty * (float) ($s->book?->price ?? 0));
        $movementCount = StockMovement::whereBetween('created_at', [$from.' 00:00:00', $to.' 23:59:59'])->count();

        return Inertia::render('warehouse/laporan-gudang', [
            'filters' => ['from' => $from, 'to' => $to],
            'summary' => [
                'total_units' => $totalUnits,
                'reserved_units' => $reservedUnits,
                'low_stock_count' => $lowStockCount,
                'stock_value' => $stockValue,
                'movement_count' => $movementCount,
            ],
        ]);
    }

    public function business(Request $request): Response
    {
        $from = (string) $request->query('from', now()->startOfMonth()->toDateString());
        $to = (string) $request->query('to', now()->toDateString());
        $bookId = (string) $request->query('book_id', '');
        $categoryId = (string) $request->query('category_id', '');

        $query = Book::with(['category', 'stock']);
        if ($bookId !== '') {
            $query->where('id', $bookId);
        }
        if ($categoryId !== '') {
            $query->where('category_id', $categoryId);
        }

        $items = $query->limit(25)->get()->map(fn (Book $b) => [
            'id' => $b->id,
            'title' => $b->title,
            'category' => $b->category?->name ?? '-',
            'price' => (float) $b->price,
            'total_qty' => (int) ($b->stock?->total_qty ?? 0),
            'available_qty' => (int) ($b->stock?->available_qty ?? 0),
            'stock_value' => (int) ($b->stock?->total_qty ?? 0) * (float) $b->price,
        ]);

        return Inertia::render('warehouse/laporan', [
            'filters' => [
                'from' => $from,
                'to' => $to,
                'book_id' => $bookId,
                'category_id' => $categoryId,
            ],
            'books_options' => Book::orderBy('title')->get(['id', 'title']),
            'categories_options' => Category::orderBy('name')->get(['id', 'name']),
            'rows' => $items,
        ]);
    }

    public function exportList(Request $request): Response
    {
        $exports = ReportExport::where('created_by', $request->user()->id)
            ->latest('created_at')
            ->get()
            ->map(fn (ReportExport $e) => [
                'id' => $e->id,
                'report_type' => $e->report_type,
                'file_format' => strtoupper($e->file_format),
                'status' => ucfirst($e->status),
                'progress' => $e->progress,
                'created_at' => $e->created_at?->translatedFormat('d M Y, H.i') ?? '-',
                'expires_at' => $e->expires_at?->translatedFormat('d M Y, H.i') ?? '-',
            ]);

        return Inertia::render('warehouse/unduh-laporan', [
            'exports' => $exports,
        ]);
    }

    public function storeExport(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'report_type' => ['required', 'string', 'max:50'],
            'file_format' => ['required', 'in:xlsx,csv,pdf'],
        ]);

        ReportExport::create([
            'report_type' => $validated['report_type'],
            'file_format' => $validated['file_format'],
            'status' => 'completed',
            'progress' => 100,
            'period_from' => now()->startOfMonth()->toDateString(),
            'period_to' => now()->toDateString(),
            'expires_at' => now()->addDays(7),
            'created_by' => $request->user()->id,
        ]);

        return back()->with('success', 'Laporan berhasil dibuat dan siap diunduh.');
    }
}
