import { Head, router, useForm } from '@inertiajs/react';
import { ChevronRight, Plus, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

type ExportRow = {
    id: string;
    report_type: string;
    file_format: string;
    status: string;
    progress: number;
    created_at: string;
    expires_at: string;
};

type Props = {
    exports: ExportRow[];
};

export default function WarehouseUnduhLaporan({ exports }: Props) {
    const [localExports, setLocalExports] = useState<ExportRow[]>(exports);
    useEffect(() => setLocalExports(exports), [exports]);

    const form = useForm({
        report_type: 'book_inventory',
        file_format: 'xlsx',
    });

    const handleCreateExport = () => {
        const prev = localExports;
        // 0ms optimistic prepend
        setLocalExports((rows) => [
            {
                id: `temp-${Date.now()}`,
                report_type: form.data.report_type,
                file_format: form.data.file_format.toUpperCase(),
                status: 'Completed',
                progress: 100,
                created_at: 'Baru saja',
                expires_at: '7 hari lagi',
            },
            ...rows,
        ]);
        form.post('/warehouse/unduh-laporan', {
            preserveScroll: true,
            onError: () => {
                setLocalExports(prev);
                toast.error('Gagal membuat laporan.');
            },
        });
    };

    return (
        <>
            <Head title="Unduh Laporan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Unduh Laporan</span>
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
                        Buat dan unduh laporan dalam format Excel, CSV, atau PDF.
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => router.reload()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                    >
                        <RefreshCw className="size-3.5" />
                        <span>Muat Ulang</span>
                    </button>
                    <button
                        type="button"
                        disabled={form.processing}
                        onClick={handleCreateExport}
                        className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)] disabled:opacity-60"
                    >
                        <Plus className="size-4" />
                        <span>Buat Laporan</span>
                    </button>
                </div>
            </div>

            <div className="portal-card mt-5 p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">Jenis Laporan</label>
                        <select
                            value={form.data.report_type}
                            onChange={(e) => form.setData('report_type', e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="book_inventory">Persediaan Buku</option>
                            <option value="stock">Stok Gudang</option>
                            <option value="sales">Penjualan</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">Jenis File</label>
                        <select
                            value={form.data.file_format}
                            onChange={(e) => form.setData('file_format', e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="xlsx">Excel (.xlsx)</option>
                            <option value="csv">CSV (.csv)</option>
                            <option value="pdf">PDF (.pdf)</option>
                        </select>
                    </div>
                </div>
            </div>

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
                                <th className="py-3.5 pr-5">Tersedia Sampai</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {localExports.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-12 text-center text-xs text-slate-500">
                                        Belum ada laporan yang dibuat.
                                    </td>
                                </tr>
                            ) : (
                                localExports.map((ex) => (
                                    <tr key={ex.id}>
                                        <td className="py-3 pr-4 pl-5 font-bold text-slate-900">{ex.report_type}</td>
                                        <td className="py-3 pr-4">{ex.file_format}</td>
                                        <td className="py-3 pr-4">
                                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                                {ex.status}
                                            </span>
                                        </td>
                                        <td className="py-3 pr-4 font-semibold">{ex.progress}%</td>
                                        <td className="py-3 pr-4 text-slate-500">{ex.created_at}</td>
                                        <td className="py-3 pr-5 text-slate-500">{ex.expires_at}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
