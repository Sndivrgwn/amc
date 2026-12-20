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
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function index(Request $request): Response
    {
        $cart = $this->resolveCart($request);
        $cart->load(['items.book.category', 'items.book.images', 'items.book.stock', 'items.variant.option1', 'items.variant.option2']);

        $items = $cart->items->map(function (CartItem $item): array {
            $unitPrice = $item->variant ? (float) $item->variant->price : (float) $item->book->price;
            $variationLabel = $item->variant
                ? trim(implode(' / ', array_filter([$item->variant->option1?->value, $item->variant->option2?->value])))
                : null;

            return [
                'id' => $item->id,
                'book_id' => $item->book_id,
                'title' => $item->book->title,
                'category' => $item->book->category?->name ?? 'Umum',
                'language' => $item->book->language,
                'pages' => $item->book->page_count ? "{$item->book->page_count} halaman" : '-',
                'image_url' => $item->book->images->first()?->file_url,
                'variation_label' => $variationLabel,
                'unit_price' => $unitPrice,
                'qty' => $item->qty,
                'subtotal' => $unitPrice * $item->qty,
                'available_stock' => (int) ($item->book->stock?->available_qty ?? 0),
            ];
        })->values();

        return Inertia::render('partner/keranjang', [
            'items' => $items,
            'summary' => [
                'total_qty' => (int) $items->sum('qty'),
                'total_types' => $items->count(),
                'subtotal' => (float) $items->sum('subtotal'),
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

        $cart = $this->resolveCart($request);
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

    public function updateItem(Request $request, CartItem $item): RedirectResponse
    {
        $cart = $this->resolveCart($request);
        abort_unless($item->cart_id === $cart->id, 403);

        $validated = $request->validate([
            'qty' => ['required', 'integer', 'min:1'],
        ]);

        $item->update(['qty' => $validated['qty']]);
        PortalCache::forgetUser($request->user()->id);

        return back();
    }

    public function removeItem(Request $request, CartItem $item): RedirectResponse
    {
        $cart = $this->resolveCart($request);
        abort_unless($item->cart_id === $cart->id, 403);

        $item->delete();
        PortalCache::forgetUser($request->user()->id);

        return back()->with('success', 'Item dihapus dari keranjang.');
    }

    public function clear(Request $request): RedirectResponse
    {
        $cart = $this->resolveCart($request);
        $cart->items()->delete();
        PortalCache::forgetUser($request->user()->id);

        return back()->with('success', 'Keranjang dikosongkan.');
    }

    public function check(Request $request): RedirectResponse
    {
        $cart = $this->resolveCart($request);
        $cart->load('items.book.stock');

        if ($cart->items->isEmpty()) {
            return back()->with('error', 'Keranjang masih kosong.');
        }

        foreach ($cart->items as $item) {
            $avail = (int) ($item->book->stock?->available_qty ?? 0);
            if ($item->qty > $avail) {
                return back()->with('error', "Stok buku {$item->book->title} tidak mencukupi (tersedia {$avail}).");
            }
        }

        return back()->with('success', 'Keranjang siap digunakan dan dilanjutkan ke pembuatan pesanan.');
    }

    private function resolveCart(Request $request): Cart
    {
        $partner = Partner::firstOrCreate(
            ['user_id' => $request->user()->id],
            ['business_name' => $request->user()->name, 'status' => 'active']
        );

        return Cart::firstOrCreate(['partner_id' => $partner->id]);
    }
}
