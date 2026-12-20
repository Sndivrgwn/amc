import { Head, Link, router } from '@inertiajs/react';
import { ChevronRight, Download, RefreshCw, RotateCcw, Search } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    filters: { from: string; to: string; book_id: string; category_id: string };
    books_options: Array<{ id: string; title: string }>;
    categories_options: Array<{ id: number; name: string }>;
    rows: Array<{
        id: string;
        title: string;
        category: string;
        price: number;
        total_qty: number;
        available_qty: number;
        stock_value: number;
    }>;
};

export default function WarehouseLaporanUsaha({
    filters,
    books_options,
    categories_options,
    rows,
}: Props) {
    const [fromDate, setFromDate] = useState(filters.from);
    const [toDate, setToDate] = useState(filters.to);
    const [bookId, setBookId] = useState(filters.book_id);
    const [categoryId, setCategoryId] = useState(filters.category_id);

    const applyFilter = () => {
        router.get(
            '/warehouse/laporan',
            { from: fromDate, to: toDate, book_id: bookId, category_id: categoryId },
            { preserveState: true },
        );
    };

    return (
        <>
            <Head title="Laporan Usaha" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Laporan</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Laporan Usaha
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Laporan Usaha
                    </h1>
                    <p className="mt-1 max-w-2xl text-sm text-slate-500">
                        Pusat informasi untuk memantau penjualan, tagihan Partner, persediaan buku, dan penagihan.
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    <Link
                        href="/warehouse/unduh-laporan"
                        prefetch="hover"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs hover:bg-slate-50"
                    >
                        <Download className="size-3.5" />
                        <span>Unduh Laporan</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => router.reload()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                    >
                        <RefreshCw className="size-3.5" />
                        <span>Muat Ulang</span>
                    </button>
                </div>
            </div>

            <div className="portal-card mt-5 p-5">
                <h2 className="text-sm font-bold text-slate-950">Saring Persediaan Buku</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">Dari Tanggal</label>
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">Sampai Tanggal</label>
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">Buku</label>
                        <select
                            value={bookId}
                            onChange={(e) => setBookId(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="">Semua Buku</option>
                            {books_options.map((b) => (
                                <option key={b.id} value={b.id}>{b.title}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">Kategori</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="">Semua Kategori</option>
                            {categories_options.map((c) => (
                                <option key={c.id} value={String(c.id)}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={applyFilter}
                        className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs shadow-[0_4px_10px_rgba(0,123,255,0.22)]"
                    >
                        <Search className="size-3.5" />
                        <span>Terapkan Penyaringan</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => router.get('/warehouse/laporan')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        <RotateCcw className="size-3.5" />
                        <span>Atur Ulang</span>
                    </button>
                </div>
            </div>

            <div className="portal-card mt-5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <th className="py-3 pr-4 pl-5">Judul Buku</th>
                                <th className="py-3 pr-4">Kategori</th>
                                <th className="py-3 pr-4">Harga Retail</th>
                                <th className="py-3 pr-4">Total Stok</th>
                                <th className="py-3 pr-4">Tersedia</th>
                                <th className="py-3 pr-5 text-right">Nilai Persediaan</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {rows.map((row) => (
                                <tr key={row.id}>
                                    <td className="py-3 pr-4 pl-5 font-bold text-slate-900">{row.title}</td>
                                    <td className="py-3 pr-4 text-slate-600">{row.category}</td>
                                    <td className="py-3 pr-4">{formatRupiah(row.price)}</td>
                                    <td className="py-3 pr-4 font-semibold">{row.total_qty}</td>
                                    <td className="py-3 pr-4 font-semibold text-emerald-700">{row.available_qty}</td>
                                    <td className="py-3 pr-5 text-right font-bold text-slate-900">
                                        {formatRupiah(row.stock_value)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
