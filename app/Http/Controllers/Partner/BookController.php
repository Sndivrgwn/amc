<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Support\PortalCache;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class BookController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $page = max(1, (int) $request->query('page', 1));
        $perPage = 12;

        $payload = PortalCache::rememberScoped(
            'catalog',
            'list:'.md5($search.'|'.$page),
            function () use ($search, $page, $perPage): array {
                $offset = ($page - 1) * $perPage;
                $params = [];
                $where = "b.status = 'active' AND b.deleted_at IS NULL";

                if ($search !== '') {
                    $where .= ' AND (b.title ILIKE ? OR b.sku ILIKE ? OR b.isbn ILIKE ?)';
                    $like = "%{$search}%";
                    $params = [$like, $like, $like];
                }

                $rows = DB::select(
                    "SELECT
                        b.id, b.title, b.sku, b.price, b.language, b.page_count,
                        COALESCE(c.name, 'Umum') AS category_name,
                        COALESCE(s.available_qty, 0) AS available_qty,
                        (SELECT MIN(bv.price) FROM book_variants bv WHERE bv.book_id = b.id AND bv.is_active = TRUE) AS min_variant_price,
                        (SELECT bi.file_url FROM book_images bi WHERE bi.book_id = b.id ORDER BY bi.is_primary DESC, bi.sort_order ASC LIMIT 1) AS image_url,
                        (SELECT STRING_AGG(a.name, ', ' ORDER BY ba.sort_order) FROM book_authors ba JOIN authors a ON a.id = ba.author_id WHERE ba.book_id = b.id) AS author_names,
                        COUNT(*) OVER() AS total_count
                    FROM books b
                    LEFT JOIN categories c ON c.id = b.category_id
                    LEFT JOIN stocks s ON s.book_id = b.id
                    WHERE {$where}
                    ORDER BY b.created_at DESC
                    LIMIT {$perPage} OFFSET {$offset}",
                    $params
                );

                $total = (int) ($rows[0]->total_count ?? 0);
                $lastPage = max(1, (int) ceil($total / $perPage));

                $data = array_map(function ($r): array {
                    $hasVariants = $r->min_variant_price !== null;
                    $price = $hasVariants ? (float) $r->min_variant_price : (float) $r->price;

                    return [
                        'id' => $r->id,
                        'title' => $r->title,
                        'author' => $r->author_names ?: 'Penulis belum tersedia',
                        'category' => $r->category_name,
                        'sku' => $r->sku ?: 'Belum tersedia',
                        'price' => $price,
                        'price_label' => $hasVariants ? 'MULAI DARI HARGA RETAIL' : 'HARGA RETAIL',
                        'stock' => (int) $r->available_qty,
                        'language' => $r->language,
                        'pages' => $r->page_count ? "{$r->page_count} halaman" : '-',
                        'image_url' => $r->image_url,
                    ];
                }, $rows);

                $qs = $search !== '' ? '&search='.urlencode($search) : '';

                return [
                    'data' => $data,
                    'current_page' => $page,
                    'last_page' => $lastPage,
                    'total' => $total,
                    'prev_page_url' => $page > 1 ? '/partner/buku?page='.($page - 1).$qs : null,
                    'next_page_url' => $page < $lastPage ? '/partner/buku?page='.($page + 1).$qs : null,
                ];
            }
        );

        return Inertia::render('partner/daftar-buku', [
            'books' => $payload,
            'filters' => ['search' => $search],
        ]);
    }

    public function show(string $bookId): Response
    {
        $bookData = PortalCache::rememberScoped('catalog', "show:{$bookId}", function () use ($bookId): array {
            $book = Book::with([
                'category',
                'publisher',
                'authors',
                'images',
                'stock',
                'variationGroups',
                'variants.option1',
                'variants.option2',
            ])->findOrFail($bookId);

            $activeVariants = $book->variants->where('is_active', true)->values();
            $minPrice = $activeVariants->isNotEmpty() ? (float) $activeVariants->min('price') : (float) $book->price;
            $maxPrice = $activeVariants->isNotEmpty() ? (float) $activeVariants->max('price') : null;

            return [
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
            ];
        });

        return Inertia::render('partner/detail-buku', ['book' => $bookData]);
    }
}
