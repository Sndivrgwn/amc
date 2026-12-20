<?php

namespace App\Http\Controllers\Warehouse;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Stock;
use App\Models\StockMovement;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class StockController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $statusFilter = (string) $request->query('status', 'Semua');

        $page = max(1, (int) $request->query('page', 1));
        $payload = PortalCache::rememberScoped(
            'warehouse',
            'stocks:'.md5($search.'|'.$statusFilter.'|'.$page),
            function () use ($search, $statusFilter): array {
                $allStocks = Stock::all();
                $totalBooks = $allStocks->count();
                $outOfStock = $allStocks->filter(fn (Stock $s) => $s->available_qty <= 0)->count();
                $lowStock = $allStocks->filter(fn (Stock $s) => $s->available_qty > 0 && $s->available_qty <= $s->minimum_stock)->count();
                $safeStock = max(0, $totalBooks - $outOfStock - $lowStock);

                $query = Stock::query()
                    ->with(['book.authors', 'movements' => fn ($q) => $q->limit(10)])
                    ->orderByDesc('updated_at');

                if ($search !== '') {
                    $query->whereHas('book', function ($q) use ($search): void {
                        $q->where('title', 'ilike', "%{$search}%")
                            ->orWhere('sku', 'ilike', "%{$search}%");
                    });
                }

                if ($statusFilter === 'Stok Habis') {
                    $query->whereRaw('available_qty <= 0');
                } elseif ($statusFilter === 'Stok Rendah') {
                    $query->whereRaw('available_qty > 0 AND available_qty <= minimum_stock');
                } elseif ($statusFilter === 'Tersedia') {
                    $query->whereRaw('available_qty > minimum_stock');
                }

                $stocks = $query->paginate(15)->withQueryString()->through(function (Stock $s): array {
                    $status = $s->available_qty <= 0
                        ? 'Stok Habis'
                        : ($s->available_qty <= $s->minimum_stock ? 'Stok Rendah' : 'Tersedia');

                    return [
                        'id' => $s->id,
                        'book_id' => $s->book_id,
                        'title' => $s->book?->title ?? '-',
                        'author' => $s->book?->authors->pluck('name')->join(', ') ?: 'Author belum tersedia',
                        'sku' => $s->book?->sku ?: '-',
                        'total_qty' => $s->total_qty,
                        'reserved_qty' => $s->reserved_qty,
                        'available_qty' => $s->available_qty,
                        'minimum_stock' => $s->minimum_stock,
                        'status' => $status,
                        'updated_at' => $s->updated_at?->translatedFormat('d F Y') ?? '-',
                        'movements' => $s->movements->map(fn (StockMovement $m) => [
                            'id' => $m->id,
                            'type' => match ($m->type) {
                                'stock_in' => 'Stock Masuk',
                                'stock_out' => 'Stock Keluar',
                                'correction' => 'Koreksi',
                                'reserved' => 'Reserved',
                                'released' => 'Released',
                                'sold' => 'Terjual',
                                default => ucfirst($m->type),
                            },
                            'book_title' => $s->book?->title ?? '-',
                            'qty' => $m->qty >= 0 ? "+{$m->qty}" : (string) $m->qty,
                            'stock_transition' => "{$m->stock_before} → {$m->stock_after}",
                            'reserved_transition' => "{$m->reserved_before} → {$m->reserved_after}",
                            'reference' => ucfirst($m->reference_type),
                            'notes' => $m->notes ?: '-',
                            'date' => $m->created_at?->translatedFormat('d F Y \p\u\k\u\l H.i') ?? '-',
                        ])->all(),
                    ];
                })->toArray();

                return [
                    'summary' => [
                        'total_books' => $totalBooks,
                        'safe_stock' => $safeStock,
                        'low_stock' => $lowStock,
                        'out_of_stock' => $outOfStock,
                    ],
                    'stocks' => $stocks,
                ];
            }
        );

        return Inertia::render('warehouse/stok-buku', [
            'summary' => $payload['summary'],
            'stocks' => $payload['stocks'],
            'filters' => [
                'search' => $search,
                'status' => $statusFilter,
            ],
        ]);
    }

    public function adjust(Request $request, Book $book): RedirectResponse
    {
        $validated = $request->validate([
            'action' => ['required', 'in:stock_in,stock_out,correction'],
            'qty' => ['required', 'integer', 'min:1'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        DB::transaction(function () use ($validated, $book, $request): void {
            $stock = Stock::firstOrCreate(
                ['book_id' => $book->id],
                ['total_qty' => 0, 'reserved_qty' => 0, 'minimum_stock' => 0]
            );

            $before = $stock->total_qty;
            $delta = match ($validated['action']) {
                'stock_in' => $validated['qty'],
                'stock_out' => -$validated['qty'],
                'correction' => $validated['qty'] - $before,
            };
            $after = max(0, $before + $delta);

            $stock->update([
                'total_qty' => $after,
                'updated_at' => now(),
            ]);

            StockMovement::create([
                'stock_id' => $stock->id,
                'type' => $validated['action'],
                'qty' => $after - $before,
                'stock_before' => $before,
                'stock_after' => $after,
                'reserved_before' => $stock->reserved_qty,
                'reserved_after' => $stock->reserved_qty,
                'reference_type' => 'manual',
                'notes' => $validated['notes'] ?: null,
                'created_by' => $request->user()->id,
            ]);
        });

        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', 'Adjustment stok berhasil disimpan.');
    }

    public function updateMinimum(Request $request, Book $book): RedirectResponse
    {
        $validated = $request->validate([
            'minimum_stock' => ['required', 'integer', 'min:0'],
        ]);

        Stock::updateOrCreate(
            ['book_id' => $book->id],
            ['minimum_stock' => $validated['minimum_stock'], 'updated_at' => now()]
        );

        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', 'Minimum stock berhasil diperbarui.');
    }
}
