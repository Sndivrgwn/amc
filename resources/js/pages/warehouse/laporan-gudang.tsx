import { Head, router } from '@inertiajs/react';
import { ChevronRight, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    filters: { from: string; to: string };
    summary: {
        total_units: number;
        reserved_units: number;
        low_stock_count: number;
        stock_value: number;
        movement_count: number;
    };
};

export default function WarehouseLaporanGudang({ filters, summary }: Props) {
    const [fromDate, setFromDate] = useState(filters.from);
    const [toDate, setToDate] = useState(filters.to);

    const applyFilter = () => {
        router.get(
            '/warehouse/laporan-gudang',
            { from: fromDate, to: toDate },
            { preserveState: true },
        );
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
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Gudang
                    </p>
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
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                >
                    <RefreshCw className="size-3.5" />
                    <span>Perbarui</span>
                </button>
            </div>

            <div className="portal-card mt-5 p-5">
                <div className="grid items-end gap-4 md:grid-cols-[1fr_1fr_auto_auto]">
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Dari Tanggal
                        </label>
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Sampai Tanggal
                        </label>
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={applyFilter}
                        className="portal-btn-primary h-10 px-5 text-xs shadow-[0_4px_10px_rgba(0,123,255,0.22)]"
                    >
                        Terapkan
                    </button>
                    <button
                        type="button"
                        onClick={() => router.get('/warehouse/laporan-gudang')}
                        className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Reset
                    </button>
                </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div className="portal-card p-5">
                    <p className="text-xs text-slate-500">Total Unit Stok</p>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">
                        {summary.total_units.toLocaleString('id-ID')}
                    </p>
                </div>
                <div className="portal-card p-5">
                    <p className="text-xs text-slate-500">Stok untuk Pesanan</p>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">
                        {summary.reserved_units.toLocaleString('id-ID')}
                    </p>
                </div>
                <div className="portal-card p-5">
                    <p className="text-xs text-slate-500">Buku Stok Menipis</p>
                    <p className="mt-2 text-xl font-extrabold text-rose-600">
                        {summary.low_stock_count}
                    </p>
                </div>
                <div className="portal-card p-5">
                    <p className="text-xs text-slate-500">Estimasi Nilai Stok</p>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">
                        {formatRupiah(summary.stock_value)}
                    </p>
                </div>
                <div className="portal-card p-5">
                    <p className="text-xs text-slate-500">Aktivitas Movement</p>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">
                        {summary.movement_count}
                    </p>
                </div>
            </div>
        </>
    );
}
