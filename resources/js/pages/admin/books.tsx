import { Head, router, useForm } from '@inertiajs/react';
import {
    BookOpen,
    ChevronRight,
    ImageIcon,
    Pencil,
    Plus,
    Search,
    Trash2,
    Upload,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type BookRow = {
    id: string;
    title: string;
    subtitle: string;
    sku: string;
    isbn: string;
    category_id: number | null;
    category: string;
    publisher_id: number | null;
    publisher: string;
    author: string;
    author_ids: number[];
    price: number;
    discount_price: number | null;
    cover_type: 'paperback' | 'hardcover' | 'other';
    language: string;
    page_count: number | null;
    weight_gram: number | null;
    publish_year: number | null;
    description: string;
    stock: number | null;
    status: string;
    raw_status: 'draft' | 'active' | 'inactive';
    created_at: string;
    images: Array<{ id: number; file_url: string; alt_text: string; is_primary: boolean }>;
};

type Option = { id: number; name: string };

type Props = {
    books: {
        data: BookRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    categories: Option[];
    publishers: Option[];
    authors: Option[];
    filters: { search: string; status: string };
};

export default function AdminBooks({ books, categories, publishers, authors, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [formOpen, setFormOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<BookRow | null>(null);
    const [imagesBook, setImagesBook] = useState<BookRow | null>(null);

    const form = useForm({
        title: '',
        subtitle: '',
        sku: '',
        isbn: '',
        category_id: '' as string | number,
        publisher_id: '' as string | number,
        author_ids: [] as number[],
        price: '0',
        discount_price: '',
        cover_type: 'paperback' as 'paperback' | 'hardcover' | 'other',
        language: 'Indonesia',
        page_count: '',
        weight_gram: '',
        publish_year: '',
        status: 'active' as 'draft' | 'active' | 'inactive',
        description: '',
    });

    const imageForm = useForm<{ image: File | null; alt_text: string; is_primary: boolean }>({
        image: null,
        alt_text: '',
        is_primary: true,
    });

    const applyFilter = (nextSearch: string, nextStatus: string) => {
        router.get(
            '/admin/books',
            {
                search: nextSearch || undefined,
                status: nextStatus !== 'Semua' ? nextStatus : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const openCreate = () => {
        setEditingBook(null);
        form.reset();
        setFormOpen(true);
    };

    const openEdit = (b: BookRow) => {
        setEditingBook(b);
        form.setData({
            title: b.title,
            subtitle: b.subtitle,
            sku: b.sku,
            isbn: b.isbn,
            category_id: b.category_id ?? '',
            publisher_id: b.publisher_id ?? '',
            author_ids: b.author_ids,
            price: String(b.price),
            discount_price: b.discount_price !== null ? String(b.discount_price) : '',
            cover_type: b.cover_type,
            language: b.language,
            page_count: b.page_count !== null ? String(b.page_count) : '',
            weight_gram: b.weight_gram !== null ? String(b.weight_gram) : '',
            publish_year: b.publish_year !== null ? String(b.publish_year) : '',
            status: b.raw_status,
            description: b.description,
        });
        setFormOpen(true);
    };

    const submitForm = (e: FormEvent) => {
        e.preventDefault();
        if (editingBook) {
            form.put(`/admin/books/${editingBook.id}`, {
                preserveScroll: true,
                onSuccess: () => setFormOpen(false),
            });
        } else {
            form.post('/admin/books', {
                preserveScroll: true,
                onSuccess: () => setFormOpen(false),
            });
        }
    };

    const handleDelete = (b: BookRow) => {
        if (!window.confirm(`Hapus buku "${b.title}" dari katalog?`)) return;
        router.delete(`/admin/books/${b.id}`, { preserveScroll: true });
    };

    const uploadImage = (e: FormEvent) => {
        e.preventDefault();
        if (!imagesBook || !imageForm.data.image) return;
        imageForm.post(`/admin/books/${imagesBook.id}/images`, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                imageForm.reset();
                setImagesBook(null);
            },
        });
    };

    return (
        <>
            <Head title="Admin Books" />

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

            <section className="portal-card mt-6 overflow-hidden">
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
                            <div className="relative mt-1">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && applyFilter(search, status)}
                                    placeholder="Cari judul, SKU, ISBN..."
                                    className="h-9 w-52 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Status</label>
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    applyFilter(search, e.target.value);
                                }}
                                className="mt-1 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="Semua">Semua</option>
                                <option value="active">Active</option>
                                <option value="draft">Draft</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Buku</th>
                                <th className="px-3 py-3">SKU</th>
                                <th className="px-3 py-3">Category</th>
                                <th className="px-3 py-3">Publisher</th>
                                <th className="px-3 py-3 text-right">Harga</th>
                                <th className="px-3 py-3 text-right">Stok</th>
                                <th className="px-3 py-3">Status</th>
                                <th className="px-3 py-3">Dibuat</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {books.data.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="px-5 py-10 text-center text-slate-500">
                                        Belum ada data buku.
                                    </td>
                                </tr>
                            ) : (
                                books.data.map((b) => {
                                    const cover = b.images.find((i) => i.is_primary) ?? b.images[0];
                                    return (
                                        <tr key={b.id} className="hover:bg-slate-50/60">
                                            <td className="px-5 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                                                        {cover ? (
                                                            <img src={cover.file_url} alt={b.title} className="size-full object-cover" />
                                                        ) : (
                                                            <BookOpen className="size-4 text-slate-400" />
                                                        )}
                                                    </div>
                                                    <div className="max-w-xs">
                                                        <div className="font-bold text-slate-900">{b.title}</div>
                                                        <div className="text-[11px] text-slate-500">{b.author}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-3 py-3.5 text-slate-500">{b.sku || '-'}</td>
                                            <td className="px-3 py-3.5 text-slate-700">{b.category}</td>
                                            <td className="px-3 py-3.5 text-slate-600">{b.publisher}</td>
                                            <td className="px-3 py-3.5 text-right font-bold text-slate-900">
                                                {formatRupiah(b.price)}
                                            </td>
                                            <td className="px-3 py-3.5 text-right text-slate-700">
                                                {b.stock ?? '-'}
                                            </td>
                                            <td className="px-3 py-3.5">
                                                <span
                                                    className={cn(
                                                        'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                        b.raw_status === 'active'
                                                            ? 'bg-emerald-50 text-emerald-700'
                                                            : b.raw_status === 'draft'
                                                              ? 'bg-amber-50 text-amber-700'
                                                              : 'bg-slate-100 text-slate-600',
                                                    )}
                                                >
                                                    {b.status}
                                                </span>
                                            </td>
                                            <td className="px-3 py-3.5 text-slate-500">{b.created_at}</td>
                                            <td className="px-5 py-3.5 text-right">
                                                <div className="inline-flex flex-wrap justify-end gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEdit(b)}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                                    >
                                                        <Pencil className="size-3" />
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setImagesBook(b)}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                                    >
                                                        <ImageIcon className="size-3" />
                                                        Images
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(b)}
                                                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                                                    >
                                                        <Trash2 className="size-3" />
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {books.links.length > 3 && (
                    <div className="flex flex-wrap justify-end gap-1.5 border-t border-slate-100 px-5 py-3.5">
                        {books.links.map((link, idx) => (
                            <button
                                key={idx}
                                type="button"
                                disabled={!link.url}
                                onClick={() => link.url && router.visit(link.url, { preserveScroll: true })}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={cn(
                                    'rounded-lg px-3 py-1.5 text-xs font-semibold',
                                    link.active
                                        ? 'bg-[#007bff] text-white'
                                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40',
                                )}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Create / Edit Book Modal */}
            {formOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <h3 className="text-base font-bold text-slate-950">
                                {editingBook ? 'Edit Data Buku' : 'Tambah Buku Baru'}
                            </h3>
                            <button type="button" onClick={() => setFormOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>

                        <form onSubmit={submitForm} className="mt-4 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <label className="text-xs font-semibold text-slate-700">Judul Buku *</label>
                                    <input
                                        type="text"
                                        required
                                        value={form.data.title}
                                        onChange={(e) => form.setData('title', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">SKU</label>
                                    <input
                                        type="text"
                                        value={form.data.sku}
                                        onChange={(e) => form.setData('sku', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">ISBN</label>
                                    <input
                                        type="text"
                                        value={form.data.isbn}
                                        onChange={(e) => form.setData('isbn', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Kategori</label>
                                    <select
                                        value={form.data.category_id}
                                        onChange={(e) => form.setData('category_id', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    >
                                        <option value="">-- Pilih Kategori --</option>
                                        {categories.map((c) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Penerbit</label>
                                    <select
                                        value={form.data.publisher_id}
                                        onChange={(e) => form.setData('publisher_id', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    >
                                        <option value="">-- Pilih Penerbit --</option>
                                        {publishers.map((p) => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Harga (Rp) *</label>
                                    <input
                                        type="number"
                                        min="0"
                                        required
                                        value={form.data.price}
                                        onChange={(e) => form.setData('price', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Status</label>
                                    <select
                                        value={form.data.status}
                                        onChange={(e) => form.setData('status', e.target.value as 'draft' | 'active' | 'inactive')}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    >
                                        <option value="active">Active</option>
                                        <option value="draft">Draft</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Cover</label>
                                    <select
                                        value={form.data.cover_type}
                                        onChange={(e) => form.setData('cover_type', e.target.value as 'paperback' | 'hardcover' | 'other')}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    >
                                        <option value="paperback">Paperback</option>
                                        <option value="hardcover">Hardcover</option>
                                        <option value="other">Lainnya</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Bahasa</label>
                                    <input
                                        type="text"
                                        value={form.data.language}
                                        onChange={(e) => form.setData('language', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                {authors.length > 0 && (
                                    <div className="sm:col-span-2">
                                        <label className="text-xs font-semibold text-slate-700">Penulis</label>
                                        <div className="mt-1 flex flex-wrap gap-2">
                                            {authors.map((a) => {
                                                const checked = form.data.author_ids.includes(a.id);
                                                return (
                                                    <label key={a.id} className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs">
                                                        <input
                                                            type="checkbox"
                                                            checked={checked}
                                                            onChange={() =>
                                                                form.setData(
                                                                    'author_ids',
                                                                    checked
                                                                        ? form.data.author_ids.filter((x) => x !== a.id)
                                                                        : [...form.data.author_ids, a.id],
                                                                )
                                                            }
                                                        />
                                                        <span>{a.name}</span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                                <div className="sm:col-span-2">
                                    <label className="text-xs font-semibold text-slate-700">Deskripsi</label>
                                    <textarea
                                        rows={3}
                                        value={form.data.description}
                                        onChange={(e) => form.setData('description', e.target.value)}
                                        className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                                    Batal
                                </button>
                                <button type="submit" disabled={form.processing} className="portal-btn-primary px-4 py-2 text-xs">
                                    {form.processing ? 'Menyimpan...' : 'Simpan Buku'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Images Modal */}
            {imagesBook && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <h3 className="text-base font-bold text-slate-950">Gambar: {imagesBook.title}</h3>
                            <button type="button" onClick={() => setImagesBook(null)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {imagesBook.images.length === 0 ? (
                                <p className="col-span-2 py-4 text-center text-xs text-slate-500 sm:col-span-3">Belum ada gambar.</p>
                            ) : (
                                imagesBook.images.map((img) => (
                                    <div key={img.id} className="relative overflow-hidden rounded-xl border border-slate-200">
                                        <img src={img.file_url} alt={img.alt_text} className="aspect-square w-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.delete(`/admin/books/${imagesBook.id}/images/${img.id}`, {
                                                    preserveScroll: true,
                                                    onSuccess: () => setImagesBook(null),
                                                })
                                            }
                                            className="absolute top-1.5 right-1.5 rounded-lg bg-rose-600 p-1 text-white"
                                        >
                                            <Trash2 className="size-3" />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        <form onSubmit={uploadImage} className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                            <input
                                type="file"
                                accept="image/*"
                                required
                                onChange={(e) => imageForm.setData('image', e.target.files?.[0] ?? null)}
                                className="block w-full text-xs text-slate-600"
                            />
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setImagesBook(null)} className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700">
                                    Tutup
                                </button>
                                <button type="submit" disabled={imageForm.processing} className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs">
                                    <Upload className="size-3.5" />
                                    Unggah Gambar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
