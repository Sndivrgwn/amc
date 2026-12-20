<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BookController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));

        $query = Book::query()
            ->with(['category', 'publisher', 'authors', 'images', 'stock', 'variants'])
            ->where('status', 'active')
            ->latest();

        if ($search !== '') {
            $query->where(function ($q) use ($search): void {
                $q->where('title', 'ilike', "%{$search}%")
                    ->orWhere('sku', 'ilike', "%{$search}%")
                    ->orWhere('isbn', 'ilike', "%{$search}%");
            });
        }

        $paginator = $query->paginate(12)->withQueryString();

        $books = $paginator->through(function (Book $book): array {
            $variantPrices = $book->variants->where('is_active', true)->pluck('price');
            $minPrice = $variantPrices->isNotEmpty() ? (float) $variantPrices->min() : (float) $book->price;
            $hasVariants = $variantPrices->isNotEmpty();

            return [
                'id' => $book->id,
                'title' => $book->title,
                'author' => $book->authors->pluck('name')->join(', ') ?: 'Penulis belum tersedia',
                'category' => $book->category?->name ?? 'Umum',
                'sku' => $book->sku ?: 'Belum tersedia',
                'price' => $minPrice,
                'price_label' => $hasVariants ? 'MULAI DARI HARGA RETAIL' : 'HARGA RETAIL',
                'stock' => (int) ($book->stock?->available_qty ?? 0),
                'language' => $book->language,
                'pages' => $book->page_count ? "{$book->page_count} halaman" : '-',
                'image_url' => $book->images->first()?->file_url,
            ];
        });

        return Inertia::render('partner/daftar-buku', [
            'books' => $books,
            'filters' => ['search' => $search],
        ]);
    }

    public function show(Book $book): Response
    {
        $book->load([
            'category',
            'publisher',
            'authors',
            'images',
            'stock',
            'variationGroups.options',
            'variants.option1',
            'variants.option2',
        ]);

        $activeVariants = $book->variants->where('is_active', true)->values();
        $minPrice = $activeVariants->isNotEmpty() ? (float) $activeVariants->min('price') : (float) $book->price;
        $maxPrice = $activeVariants->isNotEmpty() ? (float) $activeVariants->max('price') : null;

        return Inertia::render('partner/detail-buku', [
            'book' => [
                'id' => $book->id,
                'title' => $book->title,
                'author' => $book->authors->pluck('name')->join(', ') ?: 'Penulis belum tersedia',
                'category' => $book->category?->name ?? 'Umum',
                'publisher' => $book->publisher?->name ?? 'Belum tersedia',
                'sku' => $book->sku ?: 'Belum tersedia',
                'isbn' => $book->isbn ?: 'Belum tersedia',
                'price' => $minPrice,
                'max_price' => ($maxPrice && $maxPrice > $minPrice) ? $maxPrice : null,
                'stock' => (int) ($book->stock?->available_qty ?? 0),
                'pages' => $book->page_count ? "{$book->page_count} halaman" : 'Belum tersedia',
                'publish_year' => $book->publish_year ? (string) $book->publish_year : 'Belum tersedia',
                'language' => $book->language,
                'cover_type' => $book->cover_type,
                'weight' => $book->weight_gram !== null ? "{$book->weight_gram} gram" : 'Belum tersedia',
                'description' => $book->description ?: 'Deskripsi buku belum tersedia.',
                'image_url' => $book->images->first()?->file_url,
                'variation_group_name' => $book->variationGroups->first()?->name ?? 'EDISI',
                'variations' => $activeVariants->map(fn ($v) => [
                    'id' => $v->id,
                    'label' => trim(implode(' / ', array_filter([$v->option1?->value, $v->option2?->value]))),
                    'price' => (float) $v->price,
                ])->all(),
            ],
        ]);
    }
}
