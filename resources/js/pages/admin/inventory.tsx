import { Head, router, useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    Box,
    Boxes,
    ChevronRight,
    Pencil,
    Search,
    SlidersHorizontal,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type StockRow = {
    id: number;
    book_id: string;
    title: string;
    author: string;
    sku: string;
    total_qty: number;
    reserved_qty: number;
    available_qty: number;
    minimum_stock: number;
    status: string;
    updated_at: string;
    movements: Array<{
        id: number;
        type: string;
        qty: string;
        stock_transition: string;
        reserved_transition: string;
        reference: string;
        notes: string;
        date: string;
    }>;
};

type Props = {
    summary: {
        total_books: number;
        safe_stock: number;
        low_stock: number;
        out_of_stock: number;
    };
    stocks: {
        data: StockRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    filters: { search: string; status: string };
};

export default function AdminInventory({ summary, stocks, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [adjustTarget, setAdjustTarget] = useState<StockRow | null>(null);
    const [minTarget, setMinTarget] = useState<StockRow | null>(null);
    const [movementTarget, setMovementTarget] = useState<StockRow | null>(null);

    const adjustForm = useForm({
        action: 'stock_in' as 'stock_in' | 'stock_out' | 'correction',
        qty: '1',
        notes: '',
    });

    const minForm = useForm({ minimum_stock: '0' });

    const applyFilter = (nextSearch: string, nextStatus: string) => {
        router.get(
            '/admin/inventory',
            {
                search: nextSearch || undefined,
                status: nextStatus !== 'Semua' ? nextStatus : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const submitAdjust = (e: FormEvent) => {
        e.preventDefault();
        if (!adjustTarget) return;
        adjustForm.post(`/admin/inventory/${adjustTarget.book_id}/adjust`, {
            preserveScroll: true,
            onSuccess: () => {
                setAdjustTarget(null);
                adjustForm.reset();
            },
        });
    };

    const submitMin = (e: FormEvent) => {
        e.preventDefault();
        if (!minTarget) return;
        minForm.patch(`/admin/inventory/${minTarget.book_id}/minimum`, {
            preserveScroll: true,
            onSuccess: () => setMinTarget(null),
        });
    };

    return (
        <>
            <Head title="Admin Inventory" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Stok Buku</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                    Admin Inventory
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Inventory Management
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Pantau stok buku, atur minimum stock, lakukan adjustment, dan lihat riwayat stock movement.
                </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-500">Total Buku</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Boxes className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.total_books}</p>
                    <p className="mt-2 text-xs text-slate-500">Buku yang memiliki data stok.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-500">Stok Aman</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Box className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.safe_stock}</p>
                    <p className="mt-2 text-xs text-slate-500">Available stock di atas minimum stock.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-500">Stok Rendah</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <AlertTriangle className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.low_stock}</p>
                    <p className="mt-2 text-xs text-slate-500">Available stock sudah mencapai batas minimum.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-500">Stok Habis</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Box className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.out_of_stock}</p>
                    <p className="mt-2 text-xs text-slate-500">Available stock kosong atau minus.</p>
                </div>
            </div>

            <section className="portal-card mt-6 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Stock</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Cari stok berdasarkan buku, SKU, atau status stok.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-end gap-3">
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && applyFilter(search, status)}
                                placeholder="Cari judul, SKU..."
                                className="h-9 w-48 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                        <select
                            value={status}
                            onChange={(e) => {
                                setStatus(e.target.value);
                                applyFilter(search, e.target.value);
                            }}
                            className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="Semua">Semua</option>
                            <option value="Tersedia">Tersedia</option>
                            <option value="Stok Rendah">Stok Rendah</option>
                            <option value="Stok Habis">Stok Habis</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Buku</th>
                                <th className="px-3 py-3">SKU</th>
                                <th className="px-3 py-3 text-right">Total</th>
                                <th className="px-3 py-3 text-right">Untuk Pesanan</th>
                                <th className="px-3 py-3 text-right">Available</th>
                                <th className="px-3 py-3 text-right">Minimum</th>
                                <th className="px-3 py-3">Status</th>
                                <th className="px-3 py-3">Updated</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {stocks.data.map((s) => (
                                <tr key={s.id} className="hover:bg-slate-50/60">
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                                                <Box className="size-4" />
                                            </div>
                                            <div className="max-w-xs">
                                                <div className="font-bold text-slate-900">{s.title}</div>
                                                <div className="text-[11px] text-slate-500">{s.author}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3.5 text-slate-500">{s.sku}</td>
                                    <td className="px-3 py-3.5 text-right font-bold text-slate-900">{s.total_qty}</td>
                                    <td className="px-3 py-3.5 text-right text-slate-600">{s.reserved_qty}</td>
                                    <td className="px-3 py-3.5 text-right font-bold text-slate-950">{s.available_qty}</td>
                                    <td className="px-3 py-3.5 text-right text-slate-600">{s.minimum_stock}</td>
                                    <td className="px-3 py-3.5">
                                        <span
                                            className={cn(
                                                'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                s.status === 'Tersedia'
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : s.status === 'Stok Rendah'
                                                      ? 'bg-amber-50 text-amber-700'
                                                      : 'bg-rose-50 text-rose-700',
                                            )}
                                        >
                                            {s.status}
                                        </span>
                                    </td>
                                    <td className="px-3 py-3.5 text-slate-500">{s.updated_at}</td>
                                    <td className="px-5 py-3.5 text-right">
                                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => setAdjustTarget(s)}
                                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <SlidersHorizontal className="size-3" /> Adjustment
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setMinTarget(s);
                                                    minForm.setData('minimum_stock', String(s.minimum_stock));
                                                }}
                                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Pencil className="size-3" /> Minimum
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setMovementTarget(s)}
                                                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                                            >
                                                Movement
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Adjustment Modal */}
            {adjustTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-bold text-slate-950">Adjustment Stok</h3>
                            <button type="button" onClick={() => setAdjustTarget(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <p className="mt-2 text-xs text-slate-500">{adjustTarget.title} (Stok saat ini: {adjustTarget.total_qty})</p>
                        <form onSubmit={submitAdjust} className="mt-4 space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Jenis Adjustment</label>
                                <select
                                    value={adjustForm.data.action}
                                    onChange={(e) => adjustForm.setData('action', e.target.value as 'stock_in' | 'stock_out' | 'correction')}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm"
                                >
                                    <option value="stock_in">Stock Masuk (+)</option>
                                    <option value="stock_out">Stock Keluar (-)</option>
                                    <option value="correction">Koreksi (Set Nilai Akhir)</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Jumlah</label>
                                <input
                                    type="number"
                                    min="1"
                                    required
                                    value={adjustForm.data.qty}
                                    onChange={(e) => adjustForm.setData('qty', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Catatan</label>
                                <input
                                    type="text"
                                    value={adjustForm.data.notes}
                                    onChange={(e) => adjustForm.setData('notes', e.target.value)}
                                    placeholder="Contoh: Restock dari penerbit"
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm"
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setAdjustTarget(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                                    Batal
                                </button>
                                <button type="submit" disabled={adjustForm.processing} className="portal-btn-primary px-4 py-2 text-xs">
                                    Simpan Adjustment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Minimum Stock Modal */}
            {minTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-bold text-slate-950">Atur Minimum Stock</h3>
                            <button type="button" onClick={() => setMinTarget(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <form onSubmit={submitMin} className="mt-4 space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Batas Minimum</label>
                                <input
                                    type="number"
                                    min="0"
                                    required
                                    value={minForm.data.minimum_stock}
                                    onChange={(e) => minForm.setData('minimum_stock', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm"
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setMinTarget(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                                    Batal
                                </button>
                                <button type="submit" disabled={minForm.processing} className="portal-btn-primary px-4 py-2 text-xs">
                                    Simpan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Movement History Modal */}
            {movementTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <div>
                                <h3 className="text-base font-bold text-slate-950">Riwayat Stock Movement</h3>
                                <p className="text-xs text-slate-500">{movementTarget.title}</p>
                            </div>
                            <button type="button" onClick={() => setMovementTarget(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <div className="mt-4 space-y-2">
                            {movementTarget.movements.length === 0 ? (
                                <p className="py-8 text-center text-xs text-slate-500">Belum ada riwayat perubahan stok.</p>
                            ) : (
                                movementTarget.movements.map((m) => (
                                    <div key={m.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-xs">
                                        <div>
                                            <div className="font-bold text-slate-900">{m.type} ({m.qty})</div>
                                            <div className="text-[11px] text-slate-500">{m.notes} · {m.reference}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-semibold text-slate-800">Stok: {m.stock_transition}</div>
                                            <div className="text-[11px] text-slate-400">{m.date}</div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
