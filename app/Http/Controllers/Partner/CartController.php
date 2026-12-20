<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\BookVariant;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Partner;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function index(Request $request): Response
    {
        $partnerId = $this->resolvePartnerId($request);

        $rows = DB::select(
            "SELECT
                ci.id, ci.book_id, ci.qty,
                b.title, b.price AS book_price, b.language, b.page_count,
                COALESCE(c.name, 'Umum') AS category_name,
                COALESCE(s.available_qty, 0) AS available_stock,
                bv.price AS variant_price,
                o1.value AS opt1_val,
                o2.value AS opt2_val,
                (SELECT bi.file_url FROM book_images bi WHERE bi.book_id = b.id ORDER BY bi.is_primary DESC, bi.sort_order ASC LIMIT 1) AS image_url
            FROM carts ca
            JOIN cart_items ci ON ci.cart_id = ca.id
            JOIN books b ON b.id = ci.book_id
            LEFT JOIN categories c ON c.id = b.category_id
            LEFT JOIN stocks s ON s.book_id = b.id
            LEFT JOIN book_variants bv ON bv.id = ci.variant_id
            LEFT JOIN book_variation_options o1 ON o1.id = bv.option1_id
            LEFT JOIN book_variation_options o2 ON o2.id = bv.option2_id
            WHERE ca.partner_id = ?
            ORDER BY ci.id ASC",
            [$partnerId]
        );

        $totalQty = 0;
        $subtotal = 0.0;

        $items = array_map(function ($r) use (&$totalQty, &$subtotal): array {
            $unitPrice = $r->variant_price !== null ? (float) $r->variant_price : (float) $r->book_price;
            $qty = (int) $r->qty;
            $lineSubtotal = $unitPrice * $qty;
            $totalQty += $qty;
            $subtotal += $lineSubtotal;
            $variationLabel = trim(implode(' / ', array_filter([$r->opt1_val, $r->opt2_val]))) ?: null;

            return [
                'id' => (int) $r->id,
                'book_id' => $r->book_id,
                'title' => $r->title,
                'category' => $r->category_name,
                'language' => $r->language,
                'pages' => $r->page_count ? "{$r->page_count} halaman" : '-',
                'image_url' => $r->image_url,
                'variation_label' => $variationLabel,
                'unit_price' => $unitPrice,
                'qty' => $qty,
                'subtotal' => $lineSubtotal,
                'available_stock' => (int) $r->available_stock,
            ];
        }, $rows);

        return Inertia::render('partner/keranjang', [
            'items' => $items,
            'summary' => [
                'total_qty' => $totalQty,
                'total_types' => count($items),
                'subtotal' => $subtotal,
            ],
        ]);
    }

    public function addItem(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'book_id' => ['required', 'uuid', 'exists:books,id'],
            'variant_id' => ['nullable', 'uuid', 'exists:book_variants,id'],
            'qty' => ['required', 'integer', 'min:1'],
        ]);

        $book = Book::with('stock')->findOrFail($validated['book_id']);
        $available = (int) ($book->stock?->available_qty ?? 0);

        if ($validated['qty'] > max(1, $available)) {
            return back()->with('error', "Stok tersedia hanya {$available} unit.");
        }

        if (! empty($validated['variant_id'])) {
            BookVariant::where('id', $validated['variant_id'])
                ->where('book_id', $book->id)
                ->firstOrFail();
        }

        $partnerId = $this->resolvePartnerId($request);
        $cart = Cart::firstOrCreate(['partner_id' => $partnerId]);

        $existing = CartItem::where('cart_id', $cart->id)
            ->where('book_id', $book->id)
            ->where('variant_id', $validated['variant_id'] ?? null)
            ->first();

        if ($existing) {
            $existing->increment('qty', $validated['qty']);
        } else {
            CartItem::create([
                'cart_id' => $cart->id,
                'book_id' => $book->id,
                'variant_id' => $validated['variant_id'] ?? null,
                'qty' => $validated['qty'],
            ]);
        }

        PortalCache::forgetUser($request->user()->id);

        return back()->with('success', 'Buku berhasil ditambahkan ke keranjang.');
    }

    public function updateItem(Request $request, int $item): RedirectResponse|HttpResponse
    {
        $validated = $request->validate([
            'qty' => ['required', 'integer', 'min:1'],
        ]);

        $partnerId = $this->resolvePartnerId($request);

        $updated = DB::update(
            'UPDATE cart_items ci
             SET qty = ?, updated_at = NOW()
             FROM carts ca
             WHERE ci.cart_id = ca.id AND ci.id = ? AND ca.partner_id = ?',
            [$validated['qty'], $item, $partnerId]
        );

        abort_unless($updated > 0, 404);

        PortalCache::forgetUser($request->user()->id);

        if ($request->expectsJson()) {
            return response()->noContent();
        }

        return back();
    }

    public function removeItem(Request $request, int $item): RedirectResponse|HttpResponse
    {
        $partnerId = $this->resolvePartnerId($request);

        DB::delete(
            'DELETE FROM cart_items ci
             USING carts ca
             WHERE ci.cart_id = ca.id AND ci.id = ? AND ca.partner_id = ?',
            [$item, $partnerId]
        );

        PortalCache::forgetUser($request->user()->id);

        if ($request->expectsJson()) {
            return response()->noContent();
        }

        return back()->with('success', 'Item dihapus dari keranjang.');
    }

    public function clear(Request $request): RedirectResponse|HttpResponse
    {
        $partnerId = $this->resolvePartnerId($request);

        DB::delete(
            'DELETE FROM cart_items ci
             USING carts ca
             WHERE ci.cart_id = ca.id AND ca.partner_id = ?',
            [$partnerId]
        );

        PortalCache::forgetUser($request->user()->id);

        if ($request->expectsJson()) {
            return response()->noContent();
        }

        return back()->with('success', 'Keranjang dikosongkan.');
    }

    public function check(Request $request): RedirectResponse
    {
        $partnerId = $this->resolvePartnerId($request);
        $rows = DB::select(
            'SELECT ci.qty, b.title, COALESCE(s.available_qty, 0) AS available_qty
             FROM carts ca
             JOIN cart_items ci ON ci.cart_id = ca.id
             JOIN books b ON b.id = ci.book_id
             LEFT JOIN stocks s ON s.book_id = b.id
             WHERE ca.partner_id = ?',
            [$partnerId]
        );

        if (count($rows) === 0) {
            return back()->with('error', 'Keranjang masih kosong.');
        }

        foreach ($rows as $row) {
            if ((int) $row->qty > (int) $row->available_qty) {
                return back()->with('error', "Stok buku {$row->title} tidak mencukupi (tersedia {$row->available_qty}).");
            }
        }

        return back()->with('success', 'Keranjang siap digunakan dan dilanjutkan ke pembuatan pesanan.');
    }

    private function resolvePartnerId(Request $request): string
    {
        $ctx = PortalCache::userContext($request->user());
        if ($ctx['partner_id']) {
            return $ctx['partner_id'];
        }

        $partner = Partner::firstOrCreate(
            ['user_id' => $request->user()->id],
            ['business_name' => $request->user()->name, 'status' => 'active']
        );
        PortalCache::forgetUser($request->user()->id);

        return $partner->id;
    }
}
