import { Head, router } from '@inertiajs/react';
import { ChevronRight, Eye, FileDown, Printer, Search, X } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type InvoiceRow = {
    id: string;
    invoice_number: string;
    order_number: string;
    partner_name: string;
    pic_name: string;
    account_name: string;
    account_email: string;
    status: string;
    status_label: string;
    total_amount: number;
    paid_amount: number;
    outstanding_amount: number;
    due_date: string;
    issued_at: string;
    items: Array<{ title: string; qty: number; unit_price: number; subtotal: number }>;
};

type Props = {
    invoices: {
        data: InvoiceRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    filters: {
        search: string;
        status: string;
    };
};

export default function AdminInvoices({ invoices, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [activeInvoice, setActiveInvoice] = useState<InvoiceRow | null>(null);

    const applyFilter = (nextSearch: string, nextStatus: string) => {
        router.get(
            '/admin/invoices',
            {
                search: nextSearch || undefined,
                status: nextStatus !== 'Semua' ? nextStatus : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const badgeStyle = (s: string) => {
        switch (s) {
            case 'paid':
                return 'bg-emerald-50 text-emerald-700';
            case 'void':
            case 'overdue':
                return 'bg-rose-50 text-rose-700';
            default:
                return 'bg-amber-50 text-amber-700';
        }
    };

    return (
        <>
            <Head title="Invoice Partner" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Invoice Partner</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Keuangan</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Invoice Partner
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Pantau seluruh tagihan invoice Partner, status pelunasan, dan unduh salinan PDF.
                </p>
            </div>

            <section className="portal-card mt-6 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Invoice</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Cari berdasarkan nomor invoice, nama usaha, atau PIC.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-end gap-3">
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && applyFilter(search, status)}
                                placeholder="Cari invoice / partner..."
                                className="h-9 w-56 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                        <select
                            value={status}
                            onChange={(e) => {
                                setStatus(e.target.value);
                                applyFilter(search, e.target.value);
                            }}
                            className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="Semua">Semua Status</option>
                            <option value="unpaid">Belum Dibayar</option>
                            <option value="partial">Sebagian</option>
                            <option value="paid">Lunas</option>
                            <option value="overdue">Terlambat</option>
                            <option value="void">Dibatalkan</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Invoice</th>
                                <th className="px-4 py-3">Partner</th>
                                <th className="px-4 py-3">PIC</th>
                                <th className="px-4 py-3">Akun</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Total</th>
                                <th className="px-4 py-3 text-right">Dibayar</th>
                                <th className="px-4 py-3 text-right">Sisa</th>
                                <th className="px-4 py-3">Jatuh Tempo</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {invoices.data.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="px-5 py-10 text-center text-slate-500">
                                        Belum ada data invoice.
                                    </td>
                                </tr>
                            ) : (
                                invoices.data.map((inv) => (
                                    <tr key={inv.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5 font-bold text-slate-900">{inv.invoice_number}</td>
                                        <td className="px-4 py-3.5 text-slate-700">{inv.partner_name}</td>
                                        <td className="px-4 py-3.5 text-slate-600">{inv.pic_name}</td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-semibold text-slate-900">{inv.account_name}</div>
                                            <div className="text-[11px] text-slate-400">{inv.account_email}</div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold', badgeStyle(inv.status))}>
                                                {inv.status_label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-slate-700">{formatRupiah(inv.total_amount)}</td>
                                        <td className="px-4 py-3.5 text-right text-slate-700">{formatRupiah(inv.paid_amount)}</td>
                                        <td className="px-4 py-3.5 text-right font-bold text-slate-950">{formatRupiah(inv.outstanding_amount)}</td>
                                        <td className="px-4 py-3.5 text-slate-600">{inv.due_date}</td>
                                        <td className="px-5 py-3.5 text-right">
                                            <div className="inline-flex items-center gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveInvoice(inv)}
                                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                                >
                                                    <Eye className="size-3.5" />
                                                    <span>Lihat</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setActiveInvoice(inv);
                                                        setTimeout(() => window.print(), 200);
                                                    }}
                                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                                >
                                                    <FileDown className="size-3.5" />
                                                    <span>PDF</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Detail / Printable Invoice Modal */}
            {activeInvoice && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                            <div>
                                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Invoice Partner</p>
                                <h3 className="mt-0.5 text-lg font-extrabold text-slate-950">{activeInvoice.invoice_number}</h3>
                                <p className="text-xs text-slate-500">Pesanan: {activeInvoice.order_number} · Diterbitkan {activeInvoice.issued_at}</p>
                            </div>
                            <div className="flex items-center gap-2 print:hidden">
                                <button
                                    type="button"
                                    onClick={() => window.print()}
                                    className="portal-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
                                >
                                    <Printer className="size-3.5" />
                                    Cetak / PDF
                                </button>
                                <button type="button" onClick={() => setActiveInvoice(null)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
                                    <X className="size-4" />
                                </button>
                            </div>
                        </div>

                        <div className="mt-4 grid gap-4 text-xs sm:grid-cols-2">
                            <div>
                                <div className="text-slate-400">Ditagihkan Kepada</div>
                                <div className="mt-1 font-bold text-slate-900">{activeInvoice.partner_name}</div>
                                <div className="text-slate-600">PIC: {activeInvoice.pic_name}</div>
                                <div className="text-slate-500">{activeInvoice.account_email}</div>
                            </div>
                            <div className="sm:text-right">
                                <div className="text-slate-400">Jatuh Tempo</div>
                                <div className="mt-1 font-bold text-slate-900">{activeInvoice.due_date}</div>
                                <div className="mt-1">
                                    <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold', badgeStyle(activeInvoice.status))}>
                                        {activeInvoice.status_label}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 overflow-x-auto">
                            <table className="w-full min-w-[460px] text-left text-xs">
                                <thead className="border-y border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                                    <tr>
                                        <th className="py-2.5 pr-3">Judul Buku</th>
                                        <th className="px-3 py-2.5 text-right">Qty</th>
                                        <th className="px-3 py-2.5 text-right">Harga</th>
                                        <th className="py-2.5 pl-3 text-right">Subtotal</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {activeInvoice.items.map((it, idx) => (
                                        <tr key={idx}>
                                            <td className="py-2.5 pr-3 font-medium text-slate-800">{it.title}</td>
                                            <td className="px-3 py-2.5 text-right text-slate-700">{it.qty}</td>
                                            <td className="px-3 py-2.5 text-right text-slate-700">{formatRupiah(it.unit_price)}</td>
                                            <td className="py-2.5 pl-3 text-right font-semibold text-slate-900">{formatRupiah(it.subtotal)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs">
                            <div className="flex justify-between">
                                <span className="text-slate-500">Total Tagihan</span>
                                <span className="font-bold text-slate-900">{formatRupiah(activeInvoice.total_amount)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Sudah Dibayar</span>
                                <span className="font-semibold text-emerald-700">{formatRupiah(activeInvoice.paid_amount)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="font-bold text-slate-900">Sisa Tagihan</span>
                                <span className="font-extrabold text-slate-950">{formatRupiah(activeInvoice.outstanding_amount)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
