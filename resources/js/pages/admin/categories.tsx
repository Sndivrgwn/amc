import { Head, router, useForm } from '@inertiajs/react';
import { ChevronRight, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type CategoryRow = {
    id: number;
    name: string;
    slug: string;
    description: string;
    sort_order: number;
    status: string;
    raw_status: 'active' | 'inactive';
    created_at: string;
};

type Props = {
    categories: CategoryRow[];
    filters: { search: string };
};

export default function AdminCategories({ categories, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<CategoryRow | null>(null);

    const form = useForm({
        name: '',
        slug: '',
        description: '',
        sort_order: '0',
        status: 'active' as 'active' | 'inactive',
    });

    const openCreate = () => {
        setEditing(null);
        form.reset();
        setModalOpen(true);
    };

    const openEdit = (c: CategoryRow) => {
        setEditing(c);
        form.setData({
            name: c.name,
            slug: c.slug,
            description: c.description,
            sort_order: String(c.sort_order),
            status: c.raw_status,
        });
        setModalOpen(true);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/categories/${editing.id}`, {
                preserveScroll: true,
                onSuccess: () => setModalOpen(false),
            });
        } else {
            form.post('/admin/categories', {
                preserveScroll: true,
                onSuccess: () => setModalOpen(false),
            });
        }
    };

    const handleDelete = (c: CategoryRow) => {
        if (!window.confirm(`Hapus kategori "${c.name}"?`)) return;
        router.delete(`/admin/categories/${c.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Admin Categories" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Kategori</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Admin Catalog
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Categories
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Kelola struktur kategori buku yang digunakan pada catalog customer.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreate}
                    className="portal-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                >
                    <Plus className="size-4" />
                    <span>Tambah Category</span>
                </button>
            </div>

            <section className="portal-card mt-6 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Categories</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Cari, lihat, tambah, edit, dan hapus master data sesuai permission admin.
                        </p>
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-slate-600">Cari</label>
                        <div className="relative mt-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) =>
                                    e.key === 'Enter' &&
                                    router.get('/admin/categories', { search: search || undefined }, { preserveState: true, replace: true })
                                }
                                placeholder="Cari category..."
                                className="h-9 w-52 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Nama</th>
                                <th className="px-4 py-3">Slug</th>
                                <th className="px-4 py-3">Urutan</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Dibuat</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {categories.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                                        Belum ada kategori.
                                    </td>
                                </tr>
                            ) : (
                                categories.map((c) => (
                                    <tr key={c.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5">
                                            <div className="font-bold text-slate-900">{c.name}</div>
                                            <div className="text-[11px] text-slate-400">
                                                {c.description || 'Tidak ada deskripsi.'}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700">
                                                {c.slug}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700">{c.sort_order}</td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={cn(
                                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    c.raw_status === 'active'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'bg-slate-100 text-slate-600',
                                                )}
                                            >
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-500">{c.created_at}</td>
                                        <td className="px-5 py-3.5 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEdit(c)}
                                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                                >
                                                    <Pencil className="size-3" />
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(c)}
                                                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                                                >
                                                    <Trash2 className="size-3" />
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-bold text-slate-950">
                                {editing ? 'Edit Category' : 'Tambah Category'}
                            </h3>
                            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>

                        <form onSubmit={submit} className="mt-4 space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Nama Kategori *</label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                                {form.errors.name && <p className="mt-1 text-xs text-rose-600">{form.errors.name}</p>}
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Slug (opsional)</label>
                                <input
                                    type="text"
                                    value={form.data.slug}
                                    onChange={(e) => form.setData('slug', e.target.value)}
                                    placeholder="otomatis dari nama"
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Urutan</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={form.data.sort_order}
                                        onChange={(e) => form.setData('sort_order', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Status</label>
                                    <select
                                        value={form.data.status}
                                        onChange={(e) => form.setData('status', e.target.value as 'active' | 'inactive')}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Deskripsi</label>
                                <textarea
                                    rows={2}
                                    value={form.data.description}
                                    onChange={(e) => form.setData('description', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                                    Batal
                                </button>
                                <button type="submit" disabled={form.processing} className="portal-btn-primary px-4 py-2 text-xs">
                                    Simpan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
