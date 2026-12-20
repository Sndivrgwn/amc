import { Head } from '@inertiajs/react';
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
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import type { BookItem } from '@/data/mock-data';
import { MOCK_BOOKS, MOCK_STOCK_MOVEMENTS } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type ActiveAction =
    | { type: 'none' }
    | { type: 'adjust'; book: BookItem }
    | { type: 'minimum'; book: BookItem };

export default function WarehouseStokBuku() {
    const [books, setBooks] = useState<BookItem[]>(MOCK_BOOKS);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('Semua');
    const [action, setAction] = useState<ActiveAction>({ type: 'none' });
    const [selectedMovementBook, setSelectedMovementBook] =
        useState<BookItem | null>(null);

    // Adjustment form
    const [adjustType, setAdjustType] = useState('Stock Masuk');
    const [adjustQty, setAdjustQty] = useState('1');
    const [adjustNote, setAdjustNote] = useState('');

    // Minimum stock form
    const [minStockValue, setMinStockValue] = useState('0');

    const totalBooks = books.length;
    const outOfStock = books.filter((b) => b.stock <= 0).length;
    const lowStock = books.filter(
        (b) => b.stock > 0 && b.stock <= b.minimumStock,
    ).length;
    const safeStock = totalBooks - outOfStock - lowStock;

    const filteredBooks = useMemo(() => {
        const q = search.trim().toLowerCase();
        return books.filter((b) => {
            const label =
                b.stock <= 0
                    ? 'Stok Habis'
                    : b.stock <= b.minimumStock
                      ? 'Stok Rendah'
                      : 'Tersedia';
            if (statusFilter !== 'Semua' && label !== statusFilter) {
                return false;
            }
            if (!q) return true;
            return (
                b.title.toLowerCase().includes(q) ||
                b.sku.toLowerCase().includes(q)
            );
        });
    }, [books, search, statusFilter]);

    const handleSaveAdjustment = (e: FormEvent) => {
        e.preventDefault();
        if (action.type !== 'adjust') return;
        const delta = Math.max(0, Number(adjustQty) || 0);
        setBooks((prev) =>
            prev.map((b) => {
                if (b.id !== action.book.id) return b;
                const nextStock =
                    adjustType === 'Stock Masuk'
                        ? b.stock + delta
                        : Math.max(0, b.stock - delta);
                return { ...b, stock: nextStock };
            }),
        );
        toast.success(`Adjustment ${adjustType} berhasil disimpan`);
        setAction({ type: 'none' });
    };

    const handleSaveMinimum = (e: FormEvent) => {
        e.preventDefault();
        if (action.type !== 'minimum') return;
        const nextMin = Math.max(0, Number(minStockValue) || 0);
        setBooks((prev) =>
            prev.map((b) =>
                b.id === action.book.id ? { ...b, minimumStock: nextMin } : b,
            ),
        );
        toast.success('Minimum stock berhasil diperbarui');
        setAction({ type: 'none' });
    };

    const movements = selectedMovementBook
        ? MOCK_STOCK_MOVEMENTS[selectedMovementBook.id] ?? [
              {
                  id: 'mv-default',
                  type: 'Stock Masuk' as const,
                  bookTitle: selectedMovementBook.title,
                  qtyChange: `+${selectedMovementBook.stock}`,
                  stockTransition: `0 → ${selectedMovementBook.stock}`,
                  reservedTransition: '0 → 0',
                  reference: 'Manual',
                  notes: 'Stok awal gudang',
                  date: `${selectedMovementBook.updatedAt} pukul 10.00`,
              },
          ]
        : [];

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

            {/* 4 KPI Cards */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">
                            Total Buku
                        </span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Boxes className="size-4" />
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">
                        {totalBooks}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">
                        Buku yang memiliki data stok.
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">
                            Stok Aman
                        </span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Box className="size-4" />
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">
                        {safeStock}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">
                        Available stock di atas minimum stock.
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">
                            Stok Rendah
                        </span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <AlertTriangle className="size-4" />
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">
                        {lowStock}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">
                        Available stock sudah mencapai batas minimum.
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">
                            Stok Habis
                        </span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Box className="size-4" />
                        </div>
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">
                        {outOfStock}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">
                        Available stock kosong atau minus.
                    </p>
                </div>
            </div>

            {/* Inline Adjustment Stock Panel (Warehouse/adjustment_stok.png) */}
            {action.type === 'adjust' && (
                <form
                    onSubmit={handleSaveAdjustment}
                    className="portal-card mt-5 p-6"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">
                                Adjustment Stock
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Tambah, kurangi, atau koreksi stok buku.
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

                    <div className="mt-4 border-t border-slate-100 pt-4">
                        <p className="text-xs font-bold text-slate-900">
                            Adjustment Stock
                        </p>
                        <p className="text-xs text-slate-500">
                            Buku:{' '}
                            <strong className="text-slate-900">
                                {action.book.title}
                            </strong>
                        </p>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Action
                                </label>
                                <select
                                    value={adjustType}
                                    onChange={(e) => setAdjustType(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                >
                                    <option value="Stock Masuk">Stock Masuk</option>
                                    <option value="Stock Keluar">Stock Keluar</option>
                                    <option value="Koreksi Opname">
                                        Koreksi Opname
                                    </option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Jumlah
                                </label>
                                <input
                                    type="number"
                                    min={1}
                                    value={adjustQty}
                                    onChange={(e) => setAdjustQty(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-slate-800">
                                Catatan
                            </label>
                            <textarea
                                rows={3}
                                value={adjustNote}
                                onChange={(e) => setAdjustNote(e.target.value)}
                                placeholder="Contoh: Restock dari supplier, koreksi hasil stock opname, atau barang rusak."
                                className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                            />
                        </div>

                        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-800">
                            <p className="font-bold">Catatan penting</p>
                            <p className="mt-0.5 text-[11.5px]">
                                Semua perubahan stok akan masuk ke stock movement sebagai audit trail. Action Reserved dan Released tidak dibuat manual karena dikelola otomatis oleh sistem order.
                            </p>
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
                                className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                            >
                                <Save className="size-3.5" />
                                <span>Simpan Adjustment</span>
                            </button>
                        </div>
                    </div>
                </form>
            )}

            {/* Inline Update Minimum Stock Panel (Warehouse/adjust_minimum_stok.png) */}
            {action.type === 'minimum' && (
                <form
                    onSubmit={handleSaveMinimum}
                    className="portal-card mt-5 p-6"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">
                                Minimum Stock
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Tentukan batas minimum untuk indikator stok rendah.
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

                    <div className="mt-4 border-t border-slate-100 pt-4">
                        <p className="text-xs font-bold text-slate-900">
                            Update Minimum Stock
                        </p>
                        <p className="text-xs text-slate-500">
                            Buku:{' '}
                            <strong className="text-slate-900">
                                {action.book.title}
                            </strong>
                        </p>

                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-slate-800">
                                Minimum Stock
                            </label>
                            <input
                                type="number"
                                min={0}
                                value={minStockValue}
                                onChange={(e) => setMinStockValue(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                            />
                        </div>

                        <div className="mt-4 rounded-xl border border-[#dbeafe] bg-[#eff6ff]/70 p-3.5 text-xs text-[#0056b3]">
                            <p className="font-bold">Panduan</p>
                            <p className="mt-0.5 text-[11.5px]">
                                Jika available stock kurang dari atau sama dengan minimum stock, sistem akan menandai buku sebagai stok rendah.
                            </p>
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
                                className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                            >
                                <Save className="size-3.5" />
                                <span>Simpan Minimum</span>
                            </button>
                        </div>
                    </div>
                </form>
            )}

            {/* Daftar Stock Table */}
            <div className="portal-card mt-5 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">
                            Daftar Stock
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Cari stok berdasarkan buku, SKU, atau status stok.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">
                                Cari
                            </label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari judul, SKU..."
                                className="mt-1 h-9 w-52 rounded-xl border border-slate-200 px-3 text-xs focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">
                                Status
                            </label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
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
                            {filteredBooks.map((book) => {
                                const isOut = book.stock <= 0;
                                const isLow =
                                    !isOut && book.stock <= book.minimumStock;
                                return (
                                    <tr
                                        key={book.id}
                                        className="transition hover:bg-slate-50/70"
                                    >
                                        <td className="py-3.5 pr-4 pl-5">
                                            <div className="flex items-center gap-3">
                                                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                                                    <Box className="size-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="max-w-[230px] truncate font-bold text-slate-900">
                                                        {book.title}
                                                    </p>
                                                    <p className="text-[11px] text-slate-400">
                                                        Author belum tersedia
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pr-4 text-slate-400">
                                            -
                                        </td>
                                        <td className="py-3.5 pr-4 font-bold text-slate-900">
                                            {book.stock}
                                        </td>
                                        <td className="py-3.5 pr-4 text-slate-500">
                                            {book.reserved}
                                        </td>
                                        <td className="py-3.5 pr-4 font-bold text-slate-900">
                                            {book.stock - book.reserved}
                                        </td>
                                        <td className="py-3.5 pr-4 text-slate-500">
                                            {book.minimumStock}
                                        </td>
                                        <td className="py-3.5 pr-4">
                                            <span
                                                className={cn(
                                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    isOut
                                                        ? 'bg-rose-50 text-rose-600'
                                                        : isLow
                                                          ? 'bg-amber-50 text-amber-700'
                                                          : 'bg-emerald-50 text-emerald-700',
                                                )}
                                            >
                                                {isOut
                                                    ? 'Stok Habis'
                                                    : isLow
                                                      ? 'Stok Rendah'
                                                      : 'Tersedia'}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pr-4 text-slate-500">
                                            {book.updatedAt}
                                        </td>
                                        <td className="py-3.5 pr-5">
                                            <div className="flex flex-col items-end gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setAdjustType('Stock Masuk');
                                                        setAdjustQty('1');
                                                        setAdjustNote('');
                                                        setAction({
                                                            type: 'adjust',
                                                            book,
                                                        });
                                                    }}
                                                    className="inline-flex w-28 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                                >
                                                    <SlidersHorizontal className="size-3" />
                                                    <span>Adjustment</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setMinStockValue(
                                                            String(
                                                                book.minimumStock,
                                                            ),
                                                        );
                                                        setAction({
                                                            type: 'minimum',
                                                            book,
                                                        });
                                                    }}
                                                    className="inline-flex w-28 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                                >
                                                    <Pencil className="size-3" />
                                                    <span>Minimum</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedMovementBook(book)
                                                    }
                                                    className="w-28 py-1 text-center text-[11px] font-semibold text-slate-600 hover:text-[#007bff]"
                                                >
                                                    Movement
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination Footer */}
            <div className="portal-card mt-4 flex items-center justify-between px-4 py-3 text-xs text-slate-500">
                <span>
                    Halaman <strong className="text-slate-900">1</strong> dari{' '}
                    <strong className="text-slate-900">8</strong>
                </span>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        disabled
                        className="rounded-xl border border-slate-200 px-3 py-1.5 font-semibold text-slate-400"
                    >
                        Sebelumnya
                    </button>
                    <button
                        type="button"
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-800 hover:bg-slate-50"
                    >
                        Berikutnya
                    </button>
                </div>
            </div>

            {/* Bottom Stock Movement Card (Warehouse/stok_buku.png & stock_movement.png) */}
            <div className="portal-card mt-5 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">
                            {selectedMovementBook
                                ? `Stock Movement: ${selectedMovementBook.title}`
                                : 'Stock Movement Terbaru'}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            {selectedMovementBook
                                ? 'Riwayat movement untuk buku yang dipilih.'
                                : 'Pilih tombol Movement pada salah satu buku untuk melihat riwayat stok.'}
                        </p>
                    </div>
                    {selectedMovementBook && (
                        <button
                            type="button"
                            onClick={() => setSelectedMovementBook(null)}
                            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Tampilkan Semua
                        </button>
                    )}
                </div>

                {!selectedMovementBook ? (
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
                                {movements.map((m) => (
                                    <tr key={m.id}>
                                        <td className="py-3 pr-4">
                                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                                <CheckCircle2 className="size-3" />
                                                {m.type}
                                            </span>
                                        </td>
                                        <td className="py-3 pr-4 font-bold text-slate-900">
                                            {m.bookTitle}
                                        </td>
                                        <td className="py-3 pr-4 font-bold text-emerald-600">
                                            {m.qtyChange}
                                        </td>
                                        <td className="py-3 pr-4 font-semibold text-slate-800">
                                            {m.stockTransition}
                                        </td>
                                        <td className="py-3 pr-4 text-slate-600">
                                            {m.reservedTransition}
                                        </td>
                                        <td className="py-3 pr-4 text-slate-600">
                                            {m.reference}
                                        </td>
                                        <td className="py-3 pr-4 text-slate-600">
                                            {m.notes}
                                        </td>
                                        <td className="py-3 text-slate-500">
                                            {m.date}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}
