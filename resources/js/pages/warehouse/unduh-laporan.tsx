import { Head } from '@inertiajs/react';
import { ChevronRight, Plus, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function WarehouseUnduhLaporan() {
    const [reportType, setReportType] = useState('Semua Laporan');
    const [fileFormat, setFileFormat] = useState('Semua Format');
    const [status, setStatus] = useState('Semua Status');

    return (
        <>
            <Head title="Unduh Laporan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">
                    Unduh Laporan
                </span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Laporan Usaha
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Unduh Laporan
                    </h1>
                    <p className="mt-1 max-w-2xl text-sm text-slate-500">
                        Buat dan unduh laporan dalam format Excel, CSV, atau PDF. File akan langsung dibuat setelah kamu memilih periode dan menekan tombol Buat Laporan.
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => toast.info('Daftar laporan dimuat ulang')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                    >
                        <RefreshCw className="size-3.5" />
                        <span>Muat Ulang</span>
                    </button>
                    <button
                        type="button"
                        onClick={() =>
                            toast.success('Permintaan pembuatan laporan dikirim')
                        }
                        className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                    >
                        <Plus className="size-4" />
                        <span>Buat Laporan</span>
                    </button>
                </div>
            </div>

            {/* Filter Card */}
            <div className="portal-card mt-5 p-5">
                <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Jenis Laporan
                        </label>
                        <select
                            value={reportType}
                            onChange={(e) => setReportType(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="Semua Laporan">Semua Laporan</option>
                            <option value="Persediaan Buku">Persediaan Buku</option>
                            <option value="Stok Gudang">Stok Gudang</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Jenis File
                        </label>
                        <select
                            value={fileFormat}
                            onChange={(e) => setFileFormat(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="Semua Format">Semua Format</option>
                            <option value="Excel (.xlsx)">Excel (.xlsx)</option>
                            <option value="CSV (.csv)">CSV (.csv)</option>
                            <option value="PDF (.pdf)">PDF (.pdf)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Status Pembuatan
                        </label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="Semua Status">Semua Status</option>
                            <option value="Selesai">Selesai</option>
                            <option value="Diproses">Diproses</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Table Card */}
            <div className="portal-card mt-5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[780px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <th className="py-3.5 pr-4 pl-5">Laporan</th>
                                <th className="py-3.5 pr-4">Jenis File</th>
                                <th className="py-3.5 pr-4">Status Pembuatan</th>
                                <th className="py-3.5 pr-4">Kemajuan</th>
                                <th className="py-3.5 pr-4">Dibuat Pada</th>
                                <th className="py-3.5 pr-4">Tersedia Sampai</th>
                                <th className="py-3.5 pr-5 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td
                                    colSpan={7}
                                    className="py-12 text-center text-xs text-slate-500"
                                >
                                    Belum ada laporan yang dibuat.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
