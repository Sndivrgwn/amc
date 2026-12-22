import { Head, router } from '@inertiajs/react';
import { AlertTriangle, Box, Boxes, ChevronRight, RefreshCw, Warehouse } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type Props = {
    filters: { from: string; to: string };
    generated_at: string;
    summary: {
        total_books: number;
        physical_units: number;
        available_units: number;
        reserved_units: number;
        low_stock_count: number;
        out_of_stock_count: number;
        stock_value: number;
        movement_count: number;
        movement_qty_sum: number;
    };
    alert_rows: Array<{
        id: number;
        title: string;
        sku: string;
        category: string;
        total_qty: number;
        reserved_qty: number;
        available_qty: number;
        minimum_stock: number;
        status: 'Habis' | 'Menipis';
        stock_value: number;
    }>;
};

export default function AdminWarehouseReports({ filters, generated_at, summary, alert_rows }: Props) {
    const [from, setFrom] = useState(filters.from);
    const [to, setTo] = useState(filters.to);

    const apply = () => {
        router.get('/admin/warehouse-reports', { from, to }, { preserveState: true, replace: true });
    };

    const reset = () => {
        router.get('/admin/warehouse-reports', {}, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Laporan Stok Gudang" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Laporan Gudang</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Gudang</p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Laporan Stok Gudang
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Pantau jumlah stok, stok untuk pesanan, stok menipis, nilai stok, dan riwayat perubahan.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => router.reload()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                    <RefreshCw className="size-3.5" />
                    <span>Perbarui</span>
                </button>
            </div>

            {/* Filter Card */}
            <div className="portal-card mt-5 flex flex-wrap items-end gap-4 p-5">
                <div className="flex-1 min-w-[200px]">
                    <label className="text-xs font-semibold text-slate-700">Dari Tanggal</label>
                    <input
                        type="date"
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-xs focus:border-[#007bff] focus:outline-none"
                    />
                </div>
                <div className="flex-1 min-w-[200px]">
                    <label className="text-xs font-semibold text-slate-700">Sampai Tanggal</label>
                    <input
                        type="date"
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-xs focus:border-[#007bff] focus:outline-none"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button type="button" onClick={apply} className="portal-btn-primary h-10 px-5 text-xs">
                        Terapkan
                    </button>
                    <button
                        type="button"
                        onClick={reset}
                        className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Reset
                    </button>
                </div>
            </div>

            {/* 4 KPI Cards */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-500">Total Buku</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Boxes className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.total_books}</p>
                    <p className="mt-2 text-xs text-slate-500">{summary.physical_units.toLocaleString('id-ID')} unit fisik</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-500">Stok Tersedia</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Box className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">
                        {summary.available_units.toLocaleString('id-ID')}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">{summary.reserved_units} unit untuk pesanan</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-500">Stok Menipis</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <AlertTriangle className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.low_stock_count}</p>
                    <p className="mt-2 text-xs text-slate-500">{summary.out_of_stock_count} buku habis</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs text-slate-500">Nilai Stok</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Warehouse className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{formatRupiah(summary.stock_value)}</p>
                    <p className="mt-2 text-xs text-slate-500">{summary.movement_count} perubahan pada periode ini</p>
                </div>
            </div>

            {/* 5-Column Summary Strip */}
            <section className="portal-card mt-5 p-5">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {[
                        { label: 'Bisa Dijual', value: summary.physical_units },
                        { label: 'Untuk Pesanan', value: summary.reserved_units },
                        { label: 'Tersedia', value: summary.available_units },
                        { label: 'Stok Fisik', value: summary.physical_units },
                        { label: 'Jumlah Perubahan', value: summary.movement_qty_sum },
                    ].map((cell) => (
                        <div key={cell.label} className="rounded-xl border border-slate-200/80 bg-slate-50/40 p-4">
                            <div className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                {cell.label}
                            </div>
                            <div className="mt-1.5 text-lg font-extrabold text-slate-950">
                                {cell.value.toLocaleString('id-ID')}
                            </div>
                        </div>
                    ))}
                </div>
                <p className="mt-3 text-[11px] text-slate-400">Laporan dibuat: {generated_at}</p>
            </section>

            {/* Stok Menipis & Habis */}
            <section className="portal-card mt-5 overflow-hidden">
                <div className="border-b border-slate-100 p-5">
                    <h2 className="text-base font-bold text-slate-950">Stok Menipis &amp; Habis</h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                        Buku yang stok tersedianya sudah mencapai atau melewati batas minimum.
                    </p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Buku</th>
                                <th className="px-4 py-3">Kategori</th>
                                <th className="px-4 py-3 text-right">Stok Fisik</th>
                                <th className="px-4 py-3 text-right">Untuk Pesanan</th>
                                <th className="px-4 py-3 text-right">Tersedia</th>
                                <th className="px-4 py-3 text-right">Batas Minimum</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-5 py-3 text-right">Nilai Stok</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {alert_rows.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-5 py-10 text-center text-slate-500">
                                        Semua stok buku dalam kondisi aman.
                                    </td>
                                </tr>
                            ) : (
                                alert_rows.map((r) => (
                                    <tr key={r.id}>
                                        <td className="px-5 py-3.5">
                                            <div className="font-bold text-slate-900">{r.title}</div>
                                            <div className="text-[11px] text-slate-400">SKU: {r.sku}</div>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700">{r.category}</td>
                                        <td className="px-4 py-3.5 text-right">{r.total_qty}</td>
                                        <td className="px-4 py-3.5 text-right">{r.reserved_qty}</td>
                                        <td className="px-4 py-3.5 text-right font-bold">{r.available_qty}</td>
                                        <td className="px-4 py-3.5 text-right">{r.minimum_stock}</td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={cn(
                                                    'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    r.status === 'Habis'
                                                        ? 'bg-rose-50 text-rose-700'
                                                        : 'bg-amber-50 text-amber-700',
                                                )}
                                            >
                                                {r.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right font-semibold text-slate-900">
                                            {formatRupiah(r.stock_value)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    );
}
