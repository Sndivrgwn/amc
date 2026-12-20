import { Head } from '@inertiajs/react';
import { AlertTriangle, ChevronRight, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function WarehouseLaporanGudang() {
    const [fromDate, setFromDate] = useState('2026-12-01');
    const [toDate, setToDate] = useState('2026-12-19');

    return (
        <>
            <Head title="Laporan Stok Gudang" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">
                    Laporan Gudang
                </span>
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
                    onClick={() => toast.info('Memperbarui laporan stok...')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                >
                    <RefreshCw className="size-3.5" />
                    <span>Perbarui</span>
                </button>
            </div>

            {/* Filter Bar */}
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
                        onClick={() => toast.success('Filter tanggal diterapkan')}
                        className="portal-btn-primary h-10 px-5 text-xs shadow-[0_4px_10px_rgba(0,123,255,0.22)]"
                    >
                        Terapkan
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setFromDate('2026-12-01');
                            setToDate('2026-12-19');
                        }}
                        className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Reset
                    </button>
                </div>
            </div>

            {/* Result Card matching Warehouse/laporan_stok.png */}
            <div className="portal-card mt-5 flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                    <AlertTriangle className="size-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-950">
                    Laporan stok gagal dimuat
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                    Jenis laporan ini tidak tersedia untuk partner.
                </p>
                <button
                    type="button"
                    onClick={() => toast.info('Mencoba memuat ulang...')}
                    className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                    Coba lagi
                </button>
            </div>
        </>
    );
}
