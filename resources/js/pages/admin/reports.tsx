import { Head, Link, router } from '@inertiajs/react';
import { ChevronRight, Download, RefreshCw, RotateCcw, Search } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type Props = {
    filters: { tab: string; from: string; to: string; partner_id: string };
    period_label: string;
    generated_at: string;
    partners_options: Array<{ id: string; business_name: string }>;
    summary: {
        total_sales: number;
        orders_count: number;
        total_outstanding: number;
        overdue_total: number;
        ready_stock: number;
        low_stock_books: number;
        active_cases: number;
        collected_amount: number;
    };
    top_sales_partners: Array<{ partner_name: string; orders_count: number; sales_total: number }>;
    top_debt_partners: Array<{ partner_name: string; invoice_count: number; outstanding: number }>;
    inventory_rows: Array<{ id: string; title: string; category: string; price: number; total_qty: number; available_qty: number; stock_value: number }>;
    reminder_rows: Array<{ id: number; partner_name: string; invoice_number: string; channel: string; status: string; sent_at: string }>;
};

const TABS = [
    { key: 'summary', label: 'Ringkasan Usaha' },
    { key: 'sales', label: 'Penjualan Partner' },
    { key: 'receivables', label: 'Tagihan Belum Dibayar' },
    { key: 'inventory', label: 'Persediaan Buku' },
    { key: 'reminders', label: 'Pengingat dan Penagihan' },
];

export default function AdminReports({
    filters,
    period_label,
    generated_at,
    partners_options,
    summary,
    top_sales_partners,
    top_debt_partners,
    inventory_rows,
    reminder_rows,
}: Props) {
    const [tab, setTab] = useState(filters.tab || 'summary');
    const [from, setFrom] = useState(filters.from);
    const [to, setTo] = useState(filters.to);
    const [partnerId, setPartnerId] = useState(filters.partner_id);

    const applyFilter = (nextTab = tab) => {
        router.get(
            '/admin/reports',
            {
                tab: nextTab,
                from,
                to,
                partner_id: partnerId || undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Business Reports" />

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
                    <p className="mt-1 text-sm text-slate-500">
                        Pusat informasi untuk memantau penjualan, tagihan Partner, persediaan buku, dan penagihan. Angka disertai keterangan agar mudah dipahami.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Link
                        href="/admin/report-exports"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        <Download className="size-3.5" />
                        <span>Unduh Laporan</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => router.reload()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        <RefreshCw className="size-3.5" />
                        <span>Muat Ulang</span>
                    </button>
                </div>
            </div>

            {/* Jenis Laporan Tabs */}
            <section className="portal-card mt-5 p-5">
                <div className="text-xs font-semibold text-slate-600">Jenis Laporan</div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                    {TABS.map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            onClick={() => {
                                setTab(t.key);
                                applyFilter(t.key);
                            }}
                            className={cn(
                                'rounded-xl px-4 py-2 text-xs font-semibold transition',
                                tab === t.key
                                    ? 'bg-[#007bff] text-white shadow-xs'
                                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                            )}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </section>

            {/* Filter Card */}
            <section className="portal-card mt-4 p-5">
                <h2 className="text-sm font-bold text-slate-950">Saring Ringkasan Usaha</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                    Pilihan ini hanya menyaring laporan dan tidak mengubah data transaksi.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                        <label className="text-xs font-semibold text-slate-700">Dari Tanggal</label>
                        <input
                            type="date"
                            value={from}
                            onChange={(e) => setFrom(e.target.value)}
                            className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-xs focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-700">Sampai Tanggal</label>
                        <input
                            type="date"
                            value={to}
                            onChange={(e) => setTo(e.target.value)}
                            className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-xs focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-700">Partner</label>
                        <select
                            value={partnerId}
                            onChange={(e) => setPartnerId(e.target.value)}
                            className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="">Semua Partner</option>
                            {partners_options.map((p) => (
                                <option key={p.id} value={p.id}>
                                    {p.business_name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => applyFilter(tab)}
                        className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2.5 text-xs"
                    >
                        <Search className="size-3.5" />
                        <span>Terapkan Penyaringan</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => router.get('/admin/reports')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        <RotateCcw className="size-3.5" />
                        <span>Atur Ulang</span>
                    </button>
                </div>
            </section>

            {/* Info Banner */}
            <div className="mt-4 rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] px-4 py-3 text-xs text-[#1e40af]">
                Ringkasan ini membantu melihat kondisi usaha secara umum. Total nilai penjualan tidak selalu sama dengan uang yang sudah diterima karena sebagian pesanan Partner dapat belum lunas. Laporan ini bukan laporan laba-rugi.
            </div>

            {/* Periode Laporan */}
            <div className="portal-card mt-4 flex flex-wrap items-center justify-between gap-2 p-4">
                <div>
                    <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                        Periode Laporan
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-slate-950">{period_label}</div>
                </div>
                <div className="text-xs text-slate-400">Dibuat pada {generated_at}</div>
            </div>

            {/* 8 KPI Cards */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Total Nilai Penjualan</div>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">{formatRupiah(summary.total_sales)}</p>
                    <p className="mt-2 text-[11px] text-slate-500">Jumlah nilai pesanan yang tercatat pada periode laporan.</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Jumlah Pesanan</div>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">{summary.orders_count}</p>
                    <p className="mt-2 text-[11px] text-slate-500">Banyaknya pesanan yang masuk dalam laporan.</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Sisa Tagihan</div>
                    <p className="mt-2 text-xl font-extrabold text-rose-600">{formatRupiah(summary.total_outstanding)}</p>
                    <p className="mt-2 text-[11px] text-slate-500">Uang yang masih harus dibayarkan oleh Partner.</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Total Tagihan Terlambat</div>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">{formatRupiah(summary.overdue_total)}</p>
                    <p className="mt-2 text-[11px] text-slate-500">Jumlah uang dari tagihan yang sudah melewati jatuh tempo.</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Stok Siap Dijual</div>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">{summary.ready_stock.toLocaleString('id-ID')}</p>
                    <p className="mt-2 text-[11px] text-slate-500">Jumlah buku yang tersedia dan tidak sedang disiapkan untuk pesanan.</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Buku dengan Stok Menipis</div>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">{summary.low_stock_books}</p>
                    <p className="mt-2 text-[11px] text-slate-500">Jumlah judul buku yang stoknya mendekati batas minimum.</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Kasus Penagihan yang Masih Berjalan</div>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">{summary.active_cases}</p>
                    <p className="mt-2 text-[11px] text-slate-500">Jumlah penagihan yang belum selesai dan perlu ditindaklanjuti.</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Uang yang Berhasil Diterima dari Penagihan</div>
                    <p className="mt-2 text-xl font-extrabold text-slate-950">{formatRupiah(summary.collected_amount)}</p>
                    <p className="mt-2 text-[11px] text-slate-500">Jumlah pembayaran terverifikasi pada periode laporan.</p>
                </div>
            </div>

            {/* Tab-specific tables */}
            {(tab === 'summary' || tab === 'sales' || tab === 'receivables') && (
                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                    <section className="portal-card overflow-hidden">
                        <div className="border-b border-slate-100 p-5">
                            <h3 className="text-sm font-bold text-slate-950">Partner dengan Penjualan Terbesar</h3>
                            <p className="mt-0.5 text-xs text-slate-500">Daftar Partner dengan nilai pesanan terbesar pada periode yang dipilih.</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[380px] text-left text-xs">
                                <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-5 py-3">Nama Partner</th>
                                        <th className="px-4 py-3 text-right">Jumlah Pesanan</th>
                                        <th className="px-5 py-3 text-right">Nilai Penjualan</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {top_sales_partners.length === 0 ? (
                                        <tr><td colSpan={3} className="px-5 py-10 text-center text-slate-500">Tidak ada data pada periode ini.</td></tr>
                                    ) : (
                                        top_sales_partners.map((row, i) => (
                                            <tr key={i}>
                                                <td className="px-5 py-3 font-semibold text-slate-900">{row.partner_name}</td>
                                                <td className="px-4 py-3 text-right text-slate-700">{row.orders_count}</td>
                                                <td className="px-5 py-3 text-right font-bold text-slate-950">{formatRupiah(row.sales_total)}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="portal-card overflow-hidden">
                        <div className="border-b border-slate-100 p-5">
                            <h3 className="text-sm font-bold text-slate-950">Sisa Tagihan Terbesar</h3>
                            <p className="mt-0.5 text-xs text-slate-500">Partner dengan jumlah tagihan yang belum lunas paling besar.</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[380px] text-left text-xs">
                                <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-5 py-3">Nama Partner</th>
                                        <th className="px-4 py-3 text-right">Jumlah Tagihan</th>
                                        <th className="px-5 py-3 text-right">Sisa Tagihan</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {top_debt_partners.length === 0 ? (
                                        <tr><td colSpan={3} className="px-5 py-10 text-center text-slate-500">Tidak ada sisa tagihan.</td></tr>
                                    ) : (
                                        top_debt_partners.map((row, i) => (
                                            <tr key={i}>
                                                <td className="px-5 py-3 font-semibold text-slate-900">{row.partner_name}</td>
                                                <td className="px-4 py-3 text-right text-slate-700">{row.invoice_count}</td>
                                                <td className="px-5 py-3 text-right font-bold text-slate-950">{formatRupiah(row.outstanding)}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            )}

            {tab === 'inventory' && (
                <section className="portal-card mt-5 overflow-hidden">
                    <div className="border-b border-slate-100 p-5">
                        <h3 className="text-sm font-bold text-slate-950">Persediaan Buku</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                                <tr>
                                    <th className="px-5 py-3">Judul Buku</th>
                                    <th className="px-4 py-3">Kategori</th>
                                    <th className="px-4 py-3 text-right">Harga</th>
                                    <th className="px-4 py-3 text-right">Stok Fisik</th>
                                    <th className="px-4 py-3 text-right">Tersedia</th>
                                    <th className="px-5 py-3 text-right">Nilai Stok</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {inventory_rows.map((row) => (
                                    <tr key={row.id}>
                                        <td className="px-5 py-3 font-semibold text-slate-900">{row.title}</td>
                                        <td className="px-4 py-3 text-slate-600">{row.category}</td>
                                        <td className="px-4 py-3 text-right">{formatRupiah(row.price)}</td>
                                        <td className="px-4 py-3 text-right">{row.total_qty}</td>
                                        <td className="px-4 py-3 text-right font-bold">{row.available_qty}</td>
                                        <td className="px-5 py-3 text-right font-bold text-slate-950">{formatRupiah(row.stock_value)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}

            {tab === 'reminders' && (
                <section className="portal-card mt-5 overflow-hidden">
                    <div className="border-b border-slate-100 p-5">
                        <h3 className="text-sm font-bold text-slate-950">Riwayat Pengingat &amp; Penagihan</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                                <tr>
                                    <th className="px-5 py-3">Waktu</th>
                                    <th className="px-4 py-3">Partner</th>
                                    <th className="px-4 py-3">Invoice</th>
                                    <th className="px-4 py-3">Channel</th>
                                    <th className="px-5 py-3 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {reminder_rows.length === 0 ? (
                                    <tr><td colSpan={5} className="px-5 py-8 text-center text-slate-500">Belum ada pengingat terkirim.</td></tr>
                                ) : (
                                    reminder_rows.map((r) => (
                                        <tr key={r.id}>
                                            <td className="px-5 py-3 text-slate-500">{r.sent_at}</td>
                                            <td className="px-4 py-3 font-semibold text-slate-900">{r.partner_name}</td>
                                            <td className="px-4 py-3 text-slate-700">{r.invoice_number}</td>
                                            <td className="px-4 py-3">{r.channel}</td>
                                            <td className="px-5 py-3 text-right font-semibold text-emerald-700">{r.status}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}
        </>
    );
}
