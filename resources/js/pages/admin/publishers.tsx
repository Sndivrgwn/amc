import { Head, router, useForm } from '@inertiajs/react';
import { ChevronRight, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';

type PublisherRow = {
    id: number;
    name: string;
    books_count: number;
    created_at: string;
};

type Props = {
    publishers: PublisherRow[];
    filters: { search: string };
};

export default function AdminPublishers({ publishers, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<PublisherRow | null>(null);
    const form = useForm({ name: '' });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/publishers/${editing.id}`, {
                preserveScroll: true,
                onSuccess: () => setModalOpen(false),
            });
        } else {
            form.post('/admin/publishers', {
                preserveScroll: true,
                onSuccess: () => setModalOpen(false),
            });
        }
    };

    return (
        <>
            <Head title="Penerbit" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Penerbit</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Admin Catalog</p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Publishers
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">Kelola master data penerbit buku pada katalog.</p>
                </div>
                <button
                    type="button"
                    onClick={() => {
                        setEditing(null);
                        form.setData('name', '');
                        setModalOpen(true);
                    }}
                    className="portal-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs"
                >
                    <Plus className="size-4" />
                    <span>Tambah Penerbit</span>
                </button>
            </div>

            <section className="portal-card mt-6 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Penerbit</h2>
                        <p className="mt-0.5 text-xs text-slate-500">{publishers.length} penerbit tercatat.</p>
                    </div>
                    <div className="relative">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === 'Enter' &&
                                router.get('/admin/publishers', { search: search || undefined }, { preserveState: true, replace: true })
                            }
                            placeholder="Cari penerbit..."
                            className="h-9 w-52 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Nama Penerbit</th>
                                <th className="px-4 py-3">Jumlah Buku</th>
                                <th className="px-4 py-3">Dibuat</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {publishers.map((p) => (
                                <tr key={p.id} className="hover:bg-slate-50/60">
                                    <td className="px-5 py-3.5 font-bold text-slate-900">{p.name}</td>
                                    <td className="px-4 py-3.5 text-slate-700">{p.books_count} buku</td>
                                    <td className="px-4 py-3.5 text-slate-500">{p.created_at}</td>
                                    <td className="px-5 py-3.5 text-right">
                                        <div className="inline-flex gap-2">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setEditing(p);
                                                    form.setData('name', p.name);
                                                    setModalOpen(true);
                                                }}
                                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Pencil className="size-3" /> Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => window.confirm(`Hapus penerbit "${p.name}"?`) && router.delete(`/admin/publishers/${p.id}`, { preserveScroll: true })}
                                                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                                            >
                                                <Trash2 className="size-3" /> Hapus
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-bold text-slate-950">{editing ? 'Edit Penerbit' : 'Tambah Penerbit'}</h3>
                            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <form onSubmit={submit} className="mt-4 space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Nama Penerbit *</label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div className="flex justify-end gap-2">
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
