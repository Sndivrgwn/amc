import { Head, useForm } from '@inertiajs/react';
import { ChevronRight, Download, FileSpreadsheet } from 'lucide-react';
import type { FormEvent } from 'react';

type ExportRow = {
    id: string;
    report_type: string;
    file_format: string;
    status: string;
    progress: number;
    period: string;
    created_by: string;
    created_at: string;
    expires_at: string;
};

type Props = {
    exports: ExportRow[];
};

const REPORT_LABELS: Record<string, string> = {
    book_inventory: 'Persediaan Buku',
    stock: 'Stok Gudang',
    sales: 'Penjualan Partner',
    receivables: 'Tagihan & Piutang',
};

export default function AdminReportExports({ exports }: Props) {
    const form = useForm({
        report_type: 'sales',
        file_format: 'csv',
        period_from: '',
        period_to: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post('/admin/report-exports', { preserveScroll: true });
    };

    return (
        <>
            <Head title="Unduh Laporan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Unduh Laporan</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Laporan</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Unduh Laporan
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Buat ekspor laporan dalam format CSV, XLSX, atau PDF lalu unduh kapan saja.
                </p>
            </div>

            <form onSubmit={submit} className="portal-card mt-6 grid gap-4 p-5 sm:grid-cols-4 sm:items-end">
                <div>
                    <label className="text-xs font-semibold text-slate-700">Jenis Laporan</label>
                    <select
                        value={form.data.report_type}
                        onChange={(e) => form.setData('report_type', e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs"
                    >
                        <option value="sales">Penjualan Partner</option>
                        <option value="receivables">Tagihan &amp; Piutang</option>
                        <option value="book_inventory">Persediaan Buku</option>
                        <option value="stock">Stok Gudang</option>
                    </select>
                </div>
                <div>
                    <label className="text-xs font-semibold text-slate-700">Format File</label>
                    <select
                        value={form.data.file_format}
                        onChange={(e) => form.setData('file_format', e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs"
                    >
                        <option value="csv">CSV</option>
                        <option value="xlsx">Excel (XLSX)</option>
                        <option value="pdf">PDF</option>
                    </select>
                </div>
                <div>
                    <label className="text-xs font-semibold text-slate-700">Dari Tanggal</label>
                    <input
                        type="date"
                        value={form.data.period_from}
                        onChange={(e) => form.setData('period_from', e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-xs"
                    />
                </div>
                <div>
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="portal-btn-primary flex h-10 w-full items-center justify-center gap-2 text-xs"
                    >
                        <FileSpreadsheet className="size-4" />
                        <span>{form.processing ? 'Memproses...' : 'Buat Laporan'}</span>
                    </button>
                </div>
            </form>

            <section className="portal-card mt-6 overflow-hidden">
                <div className="border-b border-slate-100 p-5">
                    <h2 className="text-base font-bold text-slate-950">Riwayat Ekspor Laporan</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Laporan</th>
                                <th className="px-4 py-3">Format</th>
                                <th className="px-4 py-3">Periode</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Dibuat</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {exports.length === 0 ? (
                                <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-500">Belum ada file ekspor.</td></tr>
                            ) : (
                                exports.map((e) => (
                                    <tr key={e.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5 font-bold text-slate-900">
                                            {REPORT_LABELS[e.report_type] ?? e.report_type}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                                                {e.file_format}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-600">{e.period}</td>
                                        <td className="px-4 py-3.5">
                                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                                {e.status} ({e.progress}%)
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-500">{e.created_at}</td>
                                        <td className="px-5 py-3.5 text-right">
                                            <a
                                                href={`/admin/report-exports/${e.id}/download`}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Download className="size-3.5" />
                                                <span>Unduh</span>
                                            </a>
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
