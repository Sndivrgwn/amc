<?php

namespace App\Http\Controllers\Warehouse;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\BookImage;
use App\Models\Category;
use App\Models\Publisher;
use App\Models\Stock;
use App\Support\MediaStorage;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class BookController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $status = (string) $request->query('status', 'Semua');

        $page = max(1, (int) $request->query('page', 1));
        $books = PortalCache::rememberScoped(
            'warehouse',
            'books:'.md5($search.'|'.$status.'|'.$page),
            function () use ($search, $status): array {
                $query = Book::query()
                    ->with(['category', 'publisher', 'authors', 'images', 'stock'])
                    ->latest();

                if ($search !== '') {
                    $query->where(function ($q) use ($search): void {
                        $q->where('title', 'ilike', "%{$search}%")
                            ->orWhere('sku', 'ilike', "%{$search}%")
                            ->orWhere('isbn', 'ilike', "%{$search}%");
                    });
                }

                if ($status !== '' && $status !== 'Semua') {
                    $query->where('status', strtolower($status));
                }

                return $query->paginate(15)->withQueryString()->through(fn (Book $b) => [
                    'id' => $b->id,
                    'title' => $b->title,
                    'subtitle' => $b->subtitle ?? '',
                    'sku' => $b->sku ?? '',
                    'isbn' => $b->isbn ?? '',
                    'category' => $b->category?->name ?? '-',
                    'publisher' => $b->publisher?->name ?? '-',
                    'author' => $b->authors->pluck('name')->join(', ') ?: 'Author belum dipilih',
                    'price' => (float) $b->price,
                    'discount_price' => $b->discount_price !== null ? (float) $b->discount_price : null,
                    'cover_type' => $b->cover_type,
                    'language' => $b->language,
                    'page_count' => $b->page_count,
                    'weight_gram' => $b->weight_gram,
                    'publish_year' => $b->publish_year,
                    'description' => $b->description ?? '',
                    'stock' => $b->stock?->available_qty,
                    'status' => ucfirst($b->status),
                    'created_at' => $b->created_at?->translatedFormat('d F Y') ?? '-',
                    'images' => $b->images->map(fn (BookImage $img) => [
                        'id' => $img->id,
                        'file_url' => $img->file_url,
                        'alt_text' => $img->alt_text ?: $b->title,
                        'is_primary' => $img->is_primary,
                    ])->all(),
                ])->toArray();
            }
        );

        return Inertia::render('warehouse/daftar-buku', [
            'books' => $books,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'sku' => ['nullable', 'string', 'max:64', 'unique:books,sku'],
            'isbn' => ['nullable', 'string', 'max:20', 'unique:books,isbn'],
            'category_name' => ['nullable', 'string', 'max:100'],
            'publisher_name' => ['nullable', 'string', 'max:150'],
            'price' => ['required', 'numeric', 'min:0'],
            'discount_price' => ['nullable', 'numeric', 'min:0'],
            'cover_type' => ['required', 'in:paperback,hardcover,other'],
            'language' => ['nullable', 'string', 'max:50'],
            'page_count' => ['nullable', 'integer', 'min:0'],
            'weight_gram' => ['nullable', 'integer', 'min:0'],
            'publish_year' => ['nullable', 'integer', 'min:1900', 'max:2100'],
            'status' => ['required', 'in:draft,active,inactive'],
            'description' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($validated, $request): void {
            $categoryId = null;
            if (! empty($validated['category_name'])) {
                $cat = Category::firstOrCreate(
                    ['slug' => Str::slug($validated['category_name'])],
                    ['name' => $validated['category_name']]
                );
                $categoryId = $cat->id;
            }

            $publisherId = null;
            if (! empty($validated['publisher_name'])) {
                $pub = Publisher::firstOrCreate(['name' => $validated['publisher_name']]);
                $publisherId = $pub->id;
            }

            $book = Book::create([
                'title' => $validated['title'],
                'subtitle' => $validated['subtitle'] ?: null,
                'sku' => $validated['sku'] ?: null,
                'isbn' => $validated['isbn'] ?: null,
                'category_id' => $categoryId,
                'publisher_id' => $publisherId,
                'price' => $validated['price'],
                'discount_price' => $validated['discount_price'] ?? null,
                'cover_type' => $validated['cover_type'],
                'language' => $validated['language'] ?: 'Indonesia',
                'page_count' => $validated['page_count'] ?? null,
                'weight_gram' => $validated['weight_gram'] ?? null,
                'publish_year' => $validated['publish_year'] ?? null,
                'status' => $validated['status'],
                'description' => $validated['description'] ?? null,
                'created_by' => $request->user()->id,
            ]);

            Stock::create([
                'book_id' => $book->id,
                'total_qty' => 0,
                'reserved_qty' => 0,
                'minimum_stock' => 0,
                'updated_at' => now(),
            ]);
        });

        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', 'Buku baru berhasil disimpan.');
    }

    public function update(Request $request, Book $book): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'sku' => ['nullable', 'string', 'max:64', 'unique:books,sku,'.$book->id.',id'],
            'isbn' => ['nullable', 'string', 'max:20', 'unique:books,isbn,'.$book->id.',id'],
            'category_name' => ['nullable', 'string', 'max:100'],
            'publisher_name' => ['nullable', 'string', 'max:150'],
            'price' => ['required', 'numeric', 'min:0'],
            'discount_price' => ['nullable', 'numeric', 'min:0'],
            'cover_type' => ['required', 'in:paperback,hardcover,other'],
            'language' => ['nullable', 'string', 'max:50'],
            'page_count' => ['nullable', 'integer', 'min:0'],
            'weight_gram' => ['nullable', 'integer', 'min:0'],
            'publish_year' => ['nullable', 'integer', 'min:1900', 'max:2100'],
            'status' => ['required', 'in:draft,active,inactive'],
            'description' => ['nullable', 'string'],
        ]);

        $categoryId = $book->category_id;
        if (array_key_exists('category_name', $validated)) {
            $categoryId = ! empty($validated['category_name'])
                ? Category::firstOrCreate(
                    ['slug' => Str::slug($validated['category_name'])],
                    ['name' => $validated['category_name']]
                )->id
                : null;
        }

        $publisherId = $book->publisher_id;
        if (array_key_exists('publisher_name', $validated)) {
            $publisherId = ! empty($validated['publisher_name'])
                ? Publisher::firstOrCreate(['name' => $validated['publisher_name']])->id
                : null;
        }

        $book->update([
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?: null,
            'sku' => $validated['sku'] ?: null,
            'isbn' => $validated['isbn'] ?: null,
            'category_id' => $categoryId,
            'publisher_id' => $publisherId,
            'price' => $validated['price'],
            'discount_price' => $validated['discount_price'] ?? null,
            'cover_type' => $validated['cover_type'],
            'language' => $validated['language'] ?: 'Indonesia',
            'page_count' => $validated['page_count'] ?? null,
            'weight_gram' => $validated['weight_gram'] ?? null,
            'publish_year' => $validated['publish_year'] ?? null,
            'status' => $validated['status'],
            'description' => $validated['description'] ?? null,
        ]);

        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', 'Perubahan buku berhasil disimpan.');
    }

    public function storeImage(Request $request, Book $book): RedirectResponse
    {
        $validated = $request->validate([
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'alt_text' => ['nullable', 'string', 'max:255'],
            'is_primary' => ['nullable', 'boolean'],
        ]);

        $url = MediaStorage::store($request->file('image'), 'book-covers', maxDimension: 1200, quality: 80);
        $isPrimary = (bool) ($validated['is_primary'] ?? false);

        if ($isPrimary) {
            $book->images()->update(['is_primary' => false]);
        }

        $book->images()->create([
            'file_url' => $url,
            'alt_text' => $validated['alt_text'] ?: $book->title,
            'is_primary' => $isPrimary || $book->images()->count() === 0,
            'sort_order' => $book->images()->count(),
        ]);

        return back()->with('success', 'Gambar buku berhasil diunggah.');
    }

    public function destroyImage(Book $book, BookImage $image): RedirectResponse
    {
        abort_unless($image->book_id === $book->id, 404);
        $fileUrl = $image->file_url;
        $image->delete();
        MediaStorage::delete($fileUrl);

        return back()->with('success', 'Gambar buku dihapus.');
    }
}
