import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    ChevronRight,
    Image as ImageIcon,
    Pencil,
    Plus,
    Save,
    Trash2,
    UploadCloud,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { BookCover } from '@/components/portal/book-cover';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type AdminBookRow = {
    id: string;
    title: string;
    subtitle: string;
    sku: string;
    isbn: string;
    category: string;
    publisher: string;
    author: string;
    price: number;
    discount_price: number | null;
    cover_type: string;
    language: string;
    page_count: number | null;
    weight_gram: number | null;
    publish_year: number | null;
    description: string;
    stock: number | null;
    status: string;
    created_at: string;
    images: Array<{
        id: number;
        file_url: string;
        alt_text: string;
        is_primary: boolean;
    }>;
};

type Props = {
    books: {
        data: AdminBookRow[];
        current_page: number;
        last_page: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    filters: {
        search: string;
        status: string;
    };
};

type PanelMode =
    | { type: 'none' }
    | { type: 'create' }
    | { type: 'edit'; book: AdminBookRow }
    | { type: 'images'; book: AdminBookRow };

export default function WarehouseDaftarBuku({ books, filters }: Props) {
    const [localBooks, setLocalBooks] = useState<AdminBookRow[]>(books.data);
    const [search, setSearch] = useState(filters.search ?? '');
    const [statusFilter, setStatusFilter] = useState(filters.status ?? 'Semua');
    const [panel, setPanel] = useState<PanelMode>({ type: 'none' });

    useEffect(() => setLocalBooks(books.data), [books.data]);

    const bookForm = useForm({
        title: '',
        subtitle: '',
        sku: '',
        isbn: '',
        category_name: '',
        publisher_name: '',
        price: '0',
        discount_price: '',
        cover_type: 'paperback',
        language: 'Indonesia',
        page_count: '',
        weight_gram: '',
        publish_year: '',
        status: 'active',
        description: '',
    });

    const imageForm = useForm<{
        image: File | null;
        alt_text: string;
        is_primary: boolean;
    }>({
        image: null,
        alt_text: '',
        is_primary: false,
    });

    const applyFilters = (nextSearch: string, nextStatus: string) => {
        router.get(
            '/warehouse/daftar-buku',
            { search: nextSearch, status: nextStatus },
            { preserveState: true, replace: true },
        );
    };

    const openCreate = () => {
        bookForm.reset();
        setPanel({ type: 'create' });
    };

    const openEdit = (book: AdminBookRow) => {
        bookForm.setData({
            title: book.title,
            subtitle: book.subtitle ?? '',
            sku: book.sku ?? '',
            isbn: book.isbn ?? '',
            category_name: book.category === '-' ? '' : book.category,
            publisher_name: book.publisher === '-' ? '' : book.publisher,
            price: String(book.price),
            discount_price: book.discount_price !== null ? String(book.discount_price) : '',
            cover_type: book.cover_type || 'paperback',
            language: book.language || 'Indonesia',
            page_count: book.page_count !== null ? String(book.page_count) : '',
            weight_gram: book.weight_gram !== null ? String(book.weight_gram) : '',
            publish_year: book.publish_year !== null ? String(book.publish_year) : '',
            status: book.status.toLowerCase(),
            description: book.description ?? '',
        });
        setPanel({ type: 'edit', book });
    };

    const handleSaveBook = (e: FormEvent) => {
        e.preventDefault();
        if (panel.type === 'create') {
            bookForm.post('/warehouse/daftar-buku', {
                onSuccess: () => setPanel({ type: 'none' }),
            });
        } else if (panel.type === 'edit') {
            const target = panel.book;
            const prev = localBooks;
            // 0ms optimistic row update
            setLocalBooks((rows) =>
                rows.map((r) =>
                    r.id === target.id
                        ? {
                              ...r,
                              title: bookForm.data.title,
                              sku: bookForm.data.sku,
                              category: bookForm.data.category_name || '-',
                              publisher: bookForm.data.publisher_name || '-',
                              price: Number(bookForm.data.price) || 0,
                              status:
                                  bookForm.data.status.charAt(0).toUpperCase() +
                                  bookForm.data.status.slice(1),
                          }
                        : r,
                ),
            );
            setPanel({ type: 'none' });

            bookForm.put(`/warehouse/daftar-buku/${target.id}`, {
                preserveScroll: true,
                onError: () => {
                    setLocalBooks(prev);
                    setPanel({ type: 'edit', book: target });
                    toast.error('Gagal menyimpan perubahan buku.');
                },
            });
        }
    };

    const handleUploadImage = (e: FormEvent) => {
        e.preventDefault();
        if (panel.type !== 'images') return;
        imageForm.post(`/warehouse/daftar-buku/${panel.book.id}/images`, {
            forceFormData: true,
            onSuccess: () => imageForm.reset(),
        });
    };

    const activeImageBook =
        panel.type === 'images'
            ? localBooks.find((b) => b.id === panel.book.id) ?? panel.book
            : null;

    return (
        <>
            <Head title="Admin Catalog - Books" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Daftar Buku</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Admin Catalog
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Books
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Kelola data buku, relasi category, author, publisher, harga, metadata, status, dan gambar catalog.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreate}
                    className="portal-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                >
                    <Plus className="size-4" />
                    <span>Tambah Buku</span>
                </button>
            </div>

            {(panel.type === 'create' || panel.type === 'edit') && (
                <form
                    onSubmit={handleSaveBook}
                    className="portal-card mt-5 space-y-5 p-6"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">
                                {panel.type === 'create' ? 'Tambah Buku' : 'Edit Buku'}
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Lengkapi metadata buku. Setelah buku disimpan, kamu bisa upload gambar cover.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setPanel({ type: 'none' })}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                        >
                            <X className="size-4" />
                        </button>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5">
                        <h3 className="text-sm font-bold text-slate-900">Informasi Dasar</h3>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Judul *</label>
                                <input
                                    type="text"
                                    value={bookForm.data.title}
                                    onChange={(e) => bookForm.setData('title', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                                {bookForm.errors.title && (
                                    <p className="mt-1 text-xs text-rose-600">{bookForm.errors.title}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">SKU (Opsional)</label>
                                <input
                                    type="text"
                                    value={bookForm.data.sku}
                                    onChange={(e) => bookForm.setData('sku', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Category (Opsional)</label>
                                <input
                                    type="text"
                                    value={bookForm.data.category_name}
                                    onChange={(e) => bookForm.setData('category_name', e.target.value)}
                                    placeholder="PENDIDIKAN, Kamus..."
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Publisher (Opsional)</label>
                                <input
                                    type="text"
                                    value={bookForm.data.publisher_name}
                                    onChange={(e) => bookForm.setData('publisher_name', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5">
                        <h3 className="text-sm font-bold text-slate-900">Harga dan Metadata</h3>
                        <div className="mt-4 grid gap-4 sm:grid-cols-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Harga</label>
                                <input
                                    type="number"
                                    value={bookForm.data.price}
                                    onChange={(e) => bookForm.setData('price', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Cover Type</label>
                                <select
                                    value={bookForm.data.cover_type}
                                    onChange={(e) => bookForm.setData('cover_type', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                >
                                    <option value="paperback">Paperback</option>
                                    <option value="hardcover">Hardcover</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Status</label>
                                <select
                                    value={bookForm.data.status}
                                    onChange={(e) => bookForm.setData('status', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                >
                                    <option value="active">Active</option>
                                    <option value="draft">Draft</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Bahasa</label>
                                <input
                                    type="text"
                                    value={bookForm.data.language}
                                    onChange={(e) => bookForm.setData('language', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Jumlah Halaman</label>
                                <input
                                    type="number"
                                    value={bookForm.data.page_count}
                                    onChange={(e) => bookForm.setData('page_count', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">Berat Gram</label>
                                <input
                                    type="number"
                                    value={bookForm.data.weight_gram}
                                    onChange={(e) => bookForm.setData('weight_gram', e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5">
                        <label className="block text-xs font-semibold text-slate-800">Deskripsi Buku</label>
                        <textarea
                            rows={3}
                            value={bookForm.data.description}
                            onChange={(e) => bookForm.setData('description', e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>

                    <div className="flex justify-end gap-2.5">
                        <button
                            type="button"
                            onClick={() => setPanel({ type: 'none' })}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={bookForm.processing}
                            className="portal-btn-primary inline-flex items-center gap-1.5 px-5 py-2 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)] disabled:opacity-60"
                        >
                            <Save className="size-3.5" />
                            <span>{bookForm.processing ? 'Menyimpan...' : 'Simpan Buku'}</span>
                        </button>
                    </div>
                </form>
            )}

            {activeImageBook && (
                <div className="portal-card mt-5 p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">Kelola Gambar Buku</h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Upload cover dan gambar pendukung untuk buku:{' '}
                                <strong className="text-slate-900">{activeImageBook.title}</strong>.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setPanel({ type: 'none' })}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                        >
                            <X className="size-4" />
                        </button>
                    </div>

                    <div className="mt-5 grid gap-5 md:grid-cols-[320px_1fr]">
                        <form
                            onSubmit={handleUploadImage}
                            className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4"
                        >
                            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-7 text-center hover:border-[#007bff]">
                                <UploadCloud className="size-6 text-slate-500" />
                                <span className="mt-2 text-xs font-bold text-slate-800">
                                    {imageForm.data.image?.name ?? 'Pilih gambar'}
                                </span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) =>
                                        imageForm.setData('image', e.target.files?.[0] ?? null)
                                    }
                                />
                            </label>

                            <input
                                type="text"
                                value={imageForm.data.alt_text}
                                onChange={(e) => imageForm.setData('alt_text', e.target.value)}
                                placeholder="Alt text gambar"
                                className="mt-3 h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                            />

                            <label className="mt-3 flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={imageForm.data.is_primary}
                                    onChange={(e) =>
                                        imageForm.setData('is_primary', e.target.checked)
                                    }
                                    className="size-3.5 rounded border-slate-300 text-[#007bff]"
                                />
                                <span>Jadikan gambar utama.</span>
                            </label>

                            <button
                                type="submit"
                                disabled={imageForm.processing || !imageForm.data.image}
                                className="portal-btn-primary mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-50"
                            >
                                <UploadCloud className="size-3.5" />
                                <span>Upload Gambar</span>
                            </button>
                        </form>

                        <div className="flex flex-wrap gap-4">
                            {activeImageBook.images.length === 0 ? (
                                <p className="text-xs text-slate-500">Belum ada gambar diunggah.</p>
                            ) : (
                                activeImageBook.images.map((img) => (
                                    <div
                                        key={img.id}
                                        className="w-48 overflow-hidden rounded-2xl border border-slate-200 bg-white"
                                    >
                                        <div className="relative aspect-[3/4] w-full">
                                            <img
                                                src={img.file_url}
                                                alt={img.alt_text}
                                                className="h-full w-full object-cover"
                                            />
                                            {img.is_primary && (
                                                <span className="absolute top-2 left-2 rounded-full bg-[#007bff] px-2.5 py-0.5 text-[10px] font-bold text-white">
                                                    Primary
                                                </span>
                                            )}
                                        </div>
                                        <div className="p-3">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.delete(
                                                        `/warehouse/daftar-buku/${activeImageBook.id}/images/${img.id}`,
                                                    )
                                                }
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-600"
                                            >
                                                <Trash2 className="size-3" />
                                                <span>Hapus</span>
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}

            <div className="portal-card mt-5 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Buku</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Cari, lihat, tambah, edit, hapus, dan kelola gambar buku sesuai permission admin.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Cari</label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') applyFilters(search, statusFilter);
                                }}
                                placeholder="Cari judul, SKU, ISBN..."
                                className="mt-1 h-9 w-52 rounded-xl border border-slate-200 px-3 text-xs focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Status</label>
                            <select
                                value={statusFilter}
                                onChange={(e) => {
                                    setStatusFilter(e.target.value);
                                    applyFilters(search, e.target.value);
                                }}
                                className="mt-1 h-9 w-32 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="Semua">Semua</option>
                                <option value="Active">Active</option>
                                <option value="Draft">Draft</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[920px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <th className="py-3 pr-4 pl-5">Buku</th>
                                <th className="py-3 pr-4">SKU</th>
                                <th className="py-3 pr-4">Category</th>
                                <th className="py-3 pr-4">Publisher</th>
                                <th className="py-3 pr-4">Harga</th>
                                <th className="py-3 pr-4">Stok</th>
                                <th className="py-3 pr-4">Status</th>
                                <th className="py-3 pr-4">Dibuat</th>
                                <th className="py-3 pr-5 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {localBooks.map((book) => (
                                <tr key={book.id} className="transition hover:bg-slate-50/70">
                                    <td className="py-3.5 pr-4 pl-5">
                                        <div className="flex items-center gap-3">
                                            <BookCover
                                                title={book.title}
                                                category={book.category}
                                                imageUrl={book.images[0]?.file_url}
                                                size="sm"
                                                className="h-12 w-10 shrink-0 rounded-lg"
                                            />
                                            <div className="min-w-0">
                                                <p className="max-w-[230px] truncate font-bold text-slate-900">
                                                    {book.title}
                                                </p>
                                                <p className="text-[11px] text-slate-400">
                                                    {book.author}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3.5 pr-4 text-slate-500">{book.sku || '-'}</td>
                                    <td className="py-3.5 pr-4 font-medium text-slate-600">{book.category}</td>
                                    <td className="py-3.5 pr-4 text-slate-500">{book.publisher}</td>
                                    <td className="py-3.5 pr-4 font-bold text-slate-900">{formatRupiah(book.price)}</td>
                                    <td className="py-3.5 pr-4 text-slate-700">{book.stock ?? '-'}</td>
                                    <td className="py-3.5 pr-4">
                                        <span
                                            className={cn(
                                                'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                book.status === 'Active'
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : 'bg-slate-100 text-slate-600',
                                            )}
                                        >
                                            {book.status}
                                        </span>
                                    </td>
                                    <td className="py-3.5 pr-4 text-slate-500">{book.created_at}</td>
                                    <td className="py-3.5 pr-5">
                                        <div className="flex flex-col items-end gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(book)}
                                                className="inline-flex w-22 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Pencil className="size-3" />
                                                <span>Edit</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setPanel({ type: 'images', book })}
                                                className="inline-flex w-22 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <ImageIcon className="size-3" />
                                                <span>Images</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="portal-card mt-4 flex items-center justify-between px-4 py-3 text-xs text-slate-500">
                <span>
                    Halaman <strong className="text-slate-900">{books.current_page}</strong> dari{' '}
                    <strong className="text-slate-900">{books.last_page}</strong>
                </span>
                <div className="flex items-center gap-2">
                    <Link
                        href={books.prev_page_url ?? '#'}
                        as="button"
                        disabled={!books.prev_page_url}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 disabled:opacity-45"
                    >
                        Sebelumnya
                    </Link>
                    <Link
                        href={books.next_page_url ?? '#'}
                        as="button"
                        disabled={!books.next_page_url}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-800 disabled:opacity-45"
                    >
                        Berikutnya
                    </Link>
                </div>
            </div>
        </>
    );
}
