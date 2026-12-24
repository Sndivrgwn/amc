<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Author;
use App\Models\Book;
use App\Models\BookImage;
use App\Models\Category;
use App\Models\Publisher;
use App\Models\Stock;
use App\Support\AuditLogger;
use App\Support\MediaStorage;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CatalogController extends Controller
{
    public function books(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $status = (string) $request->query('status', 'Semua');

        $query = Book::query()
            ->with(['category', 'publisher', 'authors', 'images', 'stock'])
            ->latest();

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(title) LIKE ?', [$needle])
                    ->orWhereRaw('LOWER(COALESCE(sku, \'\')) LIKE ?', [$needle])
                    ->orWhereRaw('LOWER(COALESCE(isbn, \'\')) LIKE ?', [$needle]);
            });
        }

        if ($status !== '' && $status !== 'Semua') {
            $query->where('status', strtolower($status));
        }

        $books = $query->paginate(15)->withQueryString()->through(fn (Book $b) => [
            'id' => $b->id,
            'title' => $b->title,
            'subtitle' => $b->subtitle ?? '',
            'sku' => $b->sku ?? '',
            'isbn' => $b->isbn ?? '',
            'category_id' => $b->category_id,
            'category' => $b->category?->name ?? '-',
            'publisher_id' => $b->publisher_id,
            'publisher' => $b->publisher?->name ?? '-',
            'author' => $b->authors->pluck('name')->join(', ') ?: 'Author belum dipilih',
            'author_ids' => $b->authors->pluck('id')->all(),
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
            'raw_status' => $b->status,
            'created_at' => $b->created_at?->translatedFormat('d F Y') ?? '-',
            'images' => $b->images->map(fn (BookImage $img) => [
                'id' => $img->id,
                'file_url' => $img->file_url,
                'alt_text' => $img->alt_text ?: $b->title,
                'is_primary' => $img->is_primary,
            ])->all(),
        ]);

        return Inertia::render('admin/books', [
            'books' => $books,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'publishers' => Publisher::orderBy('name')->get(['id', 'name']),
            'authors' => Author::orderBy('name')->get(['id', 'name']),
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function storeBook(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'sku' => ['nullable', 'string', 'max:64', 'unique:books,sku'],
            'isbn' => ['nullable', 'string', 'max:20', 'unique:books,isbn'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'publisher_id' => ['nullable', 'exists:publishers,id'],
            'author_ids' => ['nullable', 'array'],
            'author_ids.*' => ['integer', 'exists:authors,id'],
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

        $book = DB::transaction(function () use ($validated, $request): Book {
            $book = Book::create([
                'title' => $validated['title'],
                'subtitle' => $validated['subtitle'] ?: null,
                'sku' => $validated['sku'] ?: null,
                'isbn' => $validated['isbn'] ?: null,
                'category_id' => $validated['category_id'] ?: null,
                'publisher_id' => $validated['publisher_id'] ?: null,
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

            if (! empty($validated['author_ids'])) {
                $book->authors()->sync($validated['author_ids']);
            }

            Stock::create([
                'book_id' => $book->id,
                'total_qty' => 0,
                'reserved_qty' => 0,
                'minimum_stock' => 0,
                'updated_at' => now(),
            ]);

            return $book;
        });

        AuditLogger::log('CATALOG', 'book.create', Book::class, $book->id, ['title' => $book->title], $request);
        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', 'Buku baru berhasil disimpan.');
    }

    public function updateBook(Request $request, Book $book): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'sku' => ['nullable', 'string', 'max:64', 'unique:books,sku,'.$book->id.',id'],
            'isbn' => ['nullable', 'string', 'max:20', 'unique:books,isbn,'.$book->id.',id'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'publisher_id' => ['nullable', 'exists:publishers,id'],
            'author_ids' => ['nullable', 'array'],
            'author_ids.*' => ['integer', 'exists:authors,id'],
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

        $book->update([
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?: null,
            'sku' => $validated['sku'] ?: null,
            'isbn' => $validated['isbn'] ?: null,
            'category_id' => $validated['category_id'] ?: null,
            'publisher_id' => $validated['publisher_id'] ?: null,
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

        if (array_key_exists('author_ids', $validated)) {
            $book->authors()->sync($validated['author_ids'] ?? []);
        }

        AuditLogger::log('CATALOG', 'book.update', Book::class, $book->id, ['title' => $book->title], $request);
        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', 'Data buku berhasil diperbarui.');
    }

    public function destroyBook(Request $request, Book $book): RedirectResponse
    {
        $title = $book->title;
        $id = $book->id;
        $imageUrls = $book->images()->pluck('file_url')->all();
        $book->delete();

        foreach ($imageUrls as $imageUrl) {
            MediaStorage::delete($imageUrl);
        }

        AuditLogger::log('CATALOG', 'book.delete', Book::class, $id, ['title' => $title], $request);
        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', "{$title} sudah dihapus dari master data catalog.");
    }

    public function storeBookImage(Request $request, Book $book): RedirectResponse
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

        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', 'Gambar buku berhasil diunggah.');
    }

    public function destroyBookImage(Book $book, BookImage $image): RedirectResponse
    {
        abort_unless($image->book_id === $book->id, 404);
        $fileUrl = $image->file_url;
        $image->delete();
        MediaStorage::delete($fileUrl);
        PortalCache::bump('warehouse', 'catalog');

        return back()->with('success', 'Gambar buku dihapus.');
    }

    public function categories(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $query = Category::query()->orderBy('sort_order')->orderBy('name');

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(name) LIKE ?', [$needle])
                    ->orWhereRaw('LOWER(slug) LIKE ?', [$needle]);
            });
        }

        $categories = $query->get()->map(fn (Category $c) => [
            'id' => $c->id,
            'name' => $c->name,
            'slug' => $c->slug,
            'description' => $c->description ?? '',
            'sort_order' => (int) ($c->sort_order ?? 0),
            'status' => ucfirst($c->status ?? 'active'),
            'raw_status' => $c->status ?? 'active',
            'created_at' => $c->created_at?->translatedFormat('d F Y') ?? '-',
        ])->all();

        return Inertia::render('admin/categories', [
            'categories' => $categories,
            'filters' => ['search' => $search],
        ]);
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100', 'unique:categories,name'],
            'slug' => ['nullable', 'string', 'max:120', 'unique:categories,slug'],
            'description' => ['nullable', 'string', 'max:500'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'status' => ['required', 'in:active,inactive'],
        ]);

        $category = Category::create([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?: Str::slug($validated['name']),
            'description' => $validated['description'] ?: null,
            'sort_order' => $validated['sort_order'] ?? 0,
            'status' => $validated['status'],
        ]);

        AuditLogger::log('CATALOG', 'category.create', Category::class, (string) $category->id, ['name' => $category->name], $request);
        PortalCache::bump('catalog');

        return back()->with('success', "Kategori {$category->name} berhasil ditambahkan.");
    }

    public function updateCategory(Request $request, Category $category): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100', 'unique:categories,name,'.$category->id],
            'slug' => ['nullable', 'string', 'max:120', 'unique:categories,slug,'.$category->id],
            'description' => ['nullable', 'string', 'max:500'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'status' => ['required', 'in:active,inactive'],
        ]);

        $category->update([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?: Str::slug($validated['name']),
            'description' => $validated['description'] ?: null,
            'sort_order' => $validated['sort_order'] ?? 0,
            'status' => $validated['status'],
        ]);

        AuditLogger::log('CATALOG', 'category.update', Category::class, (string) $category->id, ['name' => $category->name], $request);
        PortalCache::bump('catalog');

        return back()->with('success', 'Kategori berhasil diperbarui.');
    }

    public function destroyCategory(Request $request, Category $category): RedirectResponse
    {
        $name = $category->name;
        $id = (string) $category->id;
        $category->delete();

        AuditLogger::log('CATALOG', 'category.delete', Category::class, $id, ['name' => $name], $request);
        PortalCache::bump('catalog');

        return back()->with('success', "{$name} sudah dihapus dari master data catalog.");
    }

    public function authors(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $query = Author::withCount('books')->orderBy('name');

        if ($search !== '') {
            $query->whereRaw('LOWER(name) LIKE ?', ['%'.strtolower($search).'%']);
        }

        return Inertia::render('admin/authors', [
            'authors' => $query->get()->map(fn (Author $a) => [
                'id' => $a->id,
                'name' => $a->name,
                'books_count' => $a->books_count,
                'created_at' => $a->created_at?->translatedFormat('d F Y') ?? '-',
            ])->all(),
            'filters' => ['search' => $search],
        ]);
    }

    public function storeAuthor(Request $request): RedirectResponse
    {
        $validated = $request->validate(['name' => ['required', 'string', 'max:150']]);
        $author = Author::create($validated);
        AuditLogger::log('CATALOG', 'author.create', Author::class, (string) $author->id, ['name' => $author->name], $request);

        return back()->with('success', 'Penulis berhasil ditambahkan.');
    }

    public function updateAuthor(Request $request, Author $author): RedirectResponse
    {
        $validated = $request->validate(['name' => ['required', 'string', 'max:150']]);
        $author->update($validated);
        AuditLogger::log('CATALOG', 'author.update', Author::class, (string) $author->id, ['name' => $author->name], $request);

        return back()->with('success', 'Data penulis berhasil diperbarui.');
    }

    public function destroyAuthor(Request $request, Author $author): RedirectResponse
    {
        $name = $author->name;
        $id = (string) $author->id;
        $author->delete();
        AuditLogger::log('CATALOG', 'author.delete', Author::class, $id, ['name' => $name], $request);

        return back()->with('success', "{$name} berhasil dihapus.");
    }

    public function publishers(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $query = Publisher::withCount('books')->orderBy('name');

        if ($search !== '') {
            $query->whereRaw('LOWER(name) LIKE ?', ['%'.strtolower($search).'%']);
        }

        return Inertia::render('admin/publishers', [
            'publishers' => $query->get()->map(fn (Publisher $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'books_count' => $p->books_count,
                'created_at' => $p->created_at?->translatedFormat('d F Y') ?? '-',
            ])->all(),
            'filters' => ['search' => $search],
        ]);
    }

    public function storePublisher(Request $request): RedirectResponse
    {
        $validated = $request->validate(['name' => ['required', 'string', 'max:150']]);
        $publisher = Publisher::create($validated);
        AuditLogger::log('CATALOG', 'publisher.create', Publisher::class, (string) $publisher->id, ['name' => $publisher->name], $request);

        return back()->with('success', 'Penerbit berhasil ditambahkan.');
    }

    public function updatePublisher(Request $request, Publisher $publisher): RedirectResponse
    {
        $validated = $request->validate(['name' => ['required', 'string', 'max:150']]);
        $publisher->update($validated);
        AuditLogger::log('CATALOG', 'publisher.update', Publisher::class, (string) $publisher->id, ['name' => $publisher->name], $request);

        return back()->with('success', 'Data penerbit berhasil diperbarui.');
    }

    public function destroyPublisher(Request $request, Publisher $publisher): RedirectResponse
    {
        $name = $publisher->name;
        $id = (string) $publisher->id;
        $publisher->delete();
        AuditLogger::log('CATALOG', 'publisher.delete', Publisher::class, $id, ['name' => $name], $request);

        return back()->with('success', "{$name} berhasil dihapus.");
    }
}
