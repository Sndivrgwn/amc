import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    Box,
    Boxes,
    CheckCircle2,
    ChevronRight,
    Pencil,
    Save,
    SlidersHorizontal,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type MovementRow = {
    id: number;
    type: string;
    book_title: string;
    qty: string;
    stock_transition: string;
    reserved_transition: string;
    reference: string;
    notes: string;
    date: string;
};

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
    movements: MovementRow[];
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

type ActiveAction =
    | { type: 'none' }
    | { type: 'adjust'; stock: StockRow }
    | { type: 'minimum'; stock: StockRow };

export default function WarehouseStokBuku({ summary, stocks, filters }: Props) {
    const [localRows, setLocalRows] = useState<StockRow[]>(stocks.data);
    const [search, setSearch] = useState(filters.search ?? '');
    const [statusFilter, setStatusFilter] = useState(filters.status ?? 'Semua');
    const [action, setAction] = useState<ActiveAction>({ type: 'none' });
    const [selectedMovementBookId, setSelectedMovementBookId] = useState<string | null>(null);

    useEffect(() => setLocalRows(stocks.data), [stocks.data]);

    const adjustForm = useForm({
        action: 'stock_in',
        qty: '1',
        notes: '',
    });

    const minForm = useForm({
        minimum_stock: '0',
    });

    const applyFilters = (nextSearch: string, nextStatus: string) => {
        router.get(
            '/warehouse/stok-buku',
            { search: nextSearch, status: nextStatus },
            { preserveState: true, replace: true },
        );
    };

    const computeStatus = (avail: number, minStock: number) =>
        avail <= 0 ? 'Stok Habis' : avail <= minStock ? 'Stok Rendah' : 'Tersedia';

    const handleSaveAdjustment = (e: FormEvent) => {
        e.preventDefault();
        if (action.type !== 'adjust') return;
        const target = action.stock;
        const prev = localRows;
        const qtyNum = Math.max(1, Number(adjustForm.data.qty) || 1);
        const before = target.total_qty;
        const after =
            adjustForm.data.action === 'stock_in'
                ? before + qtyNum
                : adjustForm.data.action === 'stock_out'
                  ? Math.max(0, before - qtyNum)
                  : qtyNum;
        const avail = Math.max(0, after - target.reserved_qty);
        const delta = after - before;

        // 0ms optimistic update on table & movement audit log
        setLocalRows((rows) =>
            rows.map((r) =>
                r.book_id === target.book_id
                    ? {
                          ...r,
                          total_qty: after,
                          available_qty: avail,
                          status: computeStatus(avail, r.minimum_stock),
                          movements: [
                              {
                                  id: Date.now(),
                                  type:
                                      adjustForm.data.action === 'stock_in'
                                          ? 'Stock Masuk'
                                          : adjustForm.data.action === 'stock_out'
                                            ? 'Stock Keluar'
                                            : 'Koreksi',
                                  book_title: r.title,
                                  qty: delta >= 0 ? `+${delta}` : String(delta),
                                  stock_transition: `${before} → ${after}`,
                                  reserved_transition: `${r.reserved_qty} → ${r.reserved_qty}`,
                                  reference: 'Manual',
                                  notes: adjustForm.data.notes || '-',
                                  date: 'Baru saja',
                              },
                              ...r.movements,
                          ],
                      }
                    : r,
            ),
        );
        setAction({ type: 'none' });

        adjustForm.post(`/warehouse/stok-buku/${target.book_id}/adjust`, {
            preserveScroll: true,
            onError: () => {
                setLocalRows(prev);
                toast.error('Gagal menyimpan adjustment stok.');
            },
        });
    };

    const handleSaveMinimum = (e: FormEvent) => {
        e.preventDefault();
        if (action.type !== 'minimum') return;
        const target = action.stock;
        const prev = localRows;
        const nextMin = Math.max(0, Number(minForm.data.minimum_stock) || 0);

        // 0ms optimistic update
        setLocalRows((rows) =>
            rows.map((r) =>
                r.book_id === target.book_id
                    ? {
                          ...r,
                          minimum_stock: nextMin,
                          status: computeStatus(r.available_qty, nextMin),
                      }
                    : r,
            ),
        );
        setAction({ type: 'none' });

        minForm.patch(`/warehouse/stok-buku/${target.book_id}/minimum`, {
            preserveScroll: true,
            onError: () => {
                setLocalRows(prev);
                toast.error('Gagal memperbarui minimum stock.');
            },
        });
    };

    const selectedStock = localRows.find((s) => s.book_id === selectedMovementBookId) ?? null;

    return (
        <>
            <Head title="Inventory Management" />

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

            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">Total Buku</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Boxes className="size-4" />
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">{summary.total_books}</p>
                    <p className="mt-1.5 text-xs text-slate-500">Buku yang memiliki data stok.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">Stok Aman</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Box className="size-4" />
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">{summary.safe_stock}</p>
                    <p className="mt-1.5 text-xs text-slate-500">Available stock di atas minimum stock.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">Stok Rendah</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <AlertTriangle className="size-4" />
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">{summary.low_stock}</p>
                    <p className="mt-1.5 text-xs text-slate-500">Available stock sudah mencapai batas minimum.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">Stok Habis</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Box className="size-4" />
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">{summary.out_of_stock}</p>
                    <p className="mt-1.5 text-xs text-slate-500">Available stock kosong atau minus.</p>
                </div>
            </div>

            {action.type === 'adjust' && (
                <form onSubmit={handleSaveAdjustment} className="portal-card mt-5 p-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">Adjustment Stock</h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Buku: <strong className="text-slate-900">{action.stock.title}</strong>
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setAction({ type: 'none' })}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                        >
                            <X className="size-4" />
                        </button>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-xs font-semibold text-slate-800">Action</label>
                            <select
                                value={adjustForm.data.action}
                                onChange={(e) => adjustForm.setData('action', e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="stock_in">Stock Masuk</option>
                                <option value="stock_out">Stock Keluar</option>
                                <option value="correction">Koreksi Opname (Set Total)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-800">Jumlah</label>
                            <input
                                type="number"
                                min={1}
                                value={adjustForm.data.qty}
                                onChange={(e) => adjustForm.setData('qty', e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="block text-xs font-semibold text-slate-800">Catatan</label>
                        <textarea
                            rows={2}
                            value={adjustForm.data.notes}
                            onChange={(e) => adjustForm.setData('notes', e.target.value)}
                            placeholder="Contoh: Restock dari supplier, koreksi opname..."
                            className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>

                    <div className="mt-4 flex justify-end gap-2.5">
                        <button
                            type="button"
                            onClick={() => setAction({ type: 'none' })}
                            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={adjustForm.processing}
                            className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60"
                        >
                            <Save className="size-3.5" />
                            <span>Simpan Adjustment</span>
                        </button>
                    </div>
                </form>
            )}

            {action.type === 'minimum' && (
                <form onSubmit={handleSaveMinimum} className="portal-card mt-5 p-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">Update Minimum Stock</h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Buku: <strong className="text-slate-900">{action.stock.title}</strong>
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setAction({ type: 'none' })}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                        >
                            <X className="size-4" />
                        </button>
                    </div>

                    <div className="mt-4">
                        <label className="block text-xs font-semibold text-slate-800">Minimum Stock</label>
                        <input
                            type="number"
                            min={0}
                            value={minForm.data.minimum_stock}
                            onChange={(e) => minForm.setData('minimum_stock', e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>

                    <div className="mt-4 flex justify-end gap-2.5">
                        <button
                            type="button"
                            onClick={() => setAction({ type: 'none' })}
                            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={minForm.processing}
                            className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-60"
                        >
                            <Save className="size-3.5" />
                            <span>Simpan Minimum</span>
                        </button>
                    </div>
                </form>
            )}

            <div className="portal-card mt-5 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Stock</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Cari stok berdasarkan buku, SKU, atau status stok.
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
                                placeholder="Cari judul, SKU..."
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
                                className="mt-1 h-9 w-36 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="Semua">Semua</option>
                                <option value="Tersedia">Tersedia</option>
                                <option value="Stok Rendah">Stok Rendah</option>
                                <option value="Stok Habis">Stok Habis</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[940px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <th className="py-3 pr-4 pl-5">Buku</th>
                                <th className="py-3 pr-4">SKU</th>
                                <th className="py-3 pr-4">Total</th>
                                <th className="py-3 pr-4">Untuk Pesanan</th>
                                <th className="py-3 pr-4">Available</th>
                                <th className="py-3 pr-4">Minimum</th>
                                <th className="py-3 pr-4">Status</th>
                                <th className="py-3 pr-4">Updated</th>
                                <th className="py-3 pr-5 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {localRows.map((stock) => (
                                <tr key={stock.id} className="transition hover:bg-slate-50/70">
                                    <td className="py-3.5 pr-4 pl-5">
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                                                <Box className="size-4" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="max-w-[230px] truncate font-bold text-slate-900">
                                                    {stock.title}
                                                </p>
                                                <p className="text-[11px] text-slate-400">{stock.author}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3.5 pr-4 text-slate-400">{stock.sku}</td>
                                    <td className="py-3.5 pr-4 font-bold text-slate-900">{stock.total_qty}</td>
                                    <td className="py-3.5 pr-4 text-slate-500">{stock.reserved_qty}</td>
                                    <td className="py-3.5 pr-4 font-bold text-slate-900">{stock.available_qty}</td>
                                    <td className="py-3.5 pr-4 text-slate-500">{stock.minimum_stock}</td>
                                    <td className="py-3.5 pr-4">
                                        <span
                                            className={cn(
                                                'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                stock.status === 'Stok Habis'
                                                    ? 'bg-rose-50 text-rose-600'
                                                    : stock.status === 'Stok Rendah'
                                                      ? 'bg-amber-50 text-amber-700'
                                                      : 'bg-emerald-50 text-emerald-700',
                                            )}
                                        >
                                            {stock.status}
                                        </span>
                                    </td>
                                    <td className="py-3.5 pr-4 text-slate-500">{stock.updated_at}</td>
                                    <td className="py-3.5 pr-5">
                                        <div className="flex flex-col items-end gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    adjustForm.setData({ action: 'stock_in', qty: '1', notes: '' });
                                                    setAction({ type: 'adjust', stock });
                                                }}
                                                className="inline-flex w-28 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <SlidersHorizontal className="size-3" />
                                                <span>Adjustment</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    minForm.setData({ minimum_stock: String(stock.minimum_stock) });
                                                    setAction({ type: 'minimum', stock });
                                                }}
                                                className="inline-flex w-28 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Pencil className="size-3" />
                                                <span>Minimum</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setSelectedMovementBookId(stock.book_id)}
                                                className="w-28 py-1 text-center text-[11px] font-semibold text-slate-600 hover:text-[#007bff]"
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
            </div>

            <div className="portal-card mt-4 flex items-center justify-between px-4 py-3 text-xs text-slate-500">
                <span>
                    Halaman <strong className="text-slate-900">{stocks.current_page}</strong> dari{' '}
                    <strong className="text-slate-900">{stocks.last_page}</strong>
                </span>
                <div className="flex items-center gap-2">
                    <Link
                        href={stocks.prev_page_url ?? '#'}
                        as="button"
                        disabled={!stocks.prev_page_url}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 disabled:opacity-45"
                    >
                        Sebelumnya
                    </Link>
                    <Link
                        href={stocks.next_page_url ?? '#'}
                        as="button"
                        disabled={!stocks.next_page_url}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-800 disabled:opacity-45"
                    >
                        Berikutnya
                    </Link>
                </div>
            </div>

            <div className="portal-card mt-5 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">
                            {selectedStock
                                ? `Stock Movement: ${selectedStock.title}`
                                : 'Stock Movement Terbaru'}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            {selectedStock
                                ? 'Riwayat movement untuk buku yang dipilih.'
                                : 'Pilih tombol Movement pada salah satu buku untuk melihat riwayat stok.'}
                        </p>
                    </div>
                    {selectedStock && (
                        <button
                            type="button"
                            onClick={() => setSelectedMovementBookId(null)}
                            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Tutup
                        </button>
                    )}
                </div>

                {!selectedStock ? (
                    <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/50 px-6 py-12 text-center">
                        <Boxes className="size-7 text-slate-500" />
                        <p className="mt-3 text-sm font-bold text-slate-900">
                            Pilih buku untuk melihat movement
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            Klik tombol Movement pada table stock untuk melihat riwayat perubahan stok buku tersebut.
                        </p>
                    </div>
                ) : (
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left text-xs">
                            <thead>
                                <tr className="border-b border-slate-100 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                    <th className="py-2.5 pr-4">Tipe</th>
                                    <th className="py-2.5 pr-4">Buku</th>
                                    <th className="py-2.5 pr-4">Qty</th>
                                    <th className="py-2.5 pr-4">Stock</th>
                                    <th className="py-2.5 pr-4">Untuk Pesanan</th>
                                    <th className="py-2.5 pr-4">Reference</th>
                                    <th className="py-2.5 pr-4">Catatan</th>
                                    <th className="py-2.5">Tanggal</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {selectedStock.movements.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="py-8 text-center text-slate-400">
                                            Belum ada riwayat movement.
                                        </td>
                                    </tr>
                                ) : (
                                    selectedStock.movements.map((m) => (
                                        <tr key={m.id}>
                                            <td className="py-3 pr-4">
                                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                                    <CheckCircle2 className="size-3" />
                                                    {m.type}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4 font-bold text-slate-900">{m.book_title}</td>
                                            <td className="py-3 pr-4 font-bold text-emerald-600">{m.qty}</td>
                                            <td className="py-3 pr-4 font-semibold text-slate-800">{m.stock_transition}</td>
                                            <td className="py-3 pr-4 text-slate-600">{m.reserved_transition}</td>
                                            <td className="py-3 pr-4 text-slate-600">{m.reference}</td>
                                            <td className="py-3 pr-4 text-slate-600">{m.notes}</td>
                                            <td className="py-3 text-slate-500">{m.date}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}
