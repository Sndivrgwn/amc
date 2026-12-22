import { Head, router } from '@inertiajs/react';
import { ChevronRight, Eye, Search, Users, Wallet, X } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type ReceivablePartner = {
    id: string;
    business_name: string;
    pic_name: string;
    email: string;
    status: string;
    outstanding: number;
    used_amount: number;
    reserved_amount: number;
    available_amount: number;
    condition: 'Lunas' | 'Belum Lunas';
    invoices: Array<{
        id: string;
        invoice_number: string;
        total_amount: number;
        paid_amount: number;
        outstanding_amount: number;
        due_date: string;
        status: string;
    }>;
    ledger: Array<{
        entry_number: string;
        entry_type: string;
        debit: number;
        credit: number;
        balance_after: number;
        description: string;
        occurred_at: string;
    }>;
};

type Props = {
    summary: {
        shown_count: number;
        with_debt_count: number;
        total_outstanding: number;
        total_credit_used: number;
    };
    partners: ReceivablePartner[];
    filters: {
        search: string;
        show: string;
    };
};

export default function AdminReceivables({ summary, partners, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [show, setShow] = useState(filters.show);
    const [detailPartner, setDetailPartner] = useState<ReceivablePartner | null>(null);

    const applyFilter = (nextSearch: string, nextShow: string) => {
        router.get(
            '/admin/receivables',
            {
                search: nextSearch || undefined,
                show: nextShow !== 'all' ? nextShow : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Tagihan Partner" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Tagihan Partner</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Keuangan</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Tagihan Partner
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Pantau Partner yang masih memiliki tagihan dan penggunaan kredit.
                </p>
            </div>

            {/* 4 KPI Cards */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">Partner Ditampilkan</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Users className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.shown_count}</p>
                    <p className="mt-2 text-xs text-slate-500">Jumlah partner pada halaman saat ini.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">Masih Punya Tagihan</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Wallet className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.with_debt_count}</p>
                    <p className="mt-2 text-xs text-slate-500">Partner pada halaman ini yang masih memiliki tagihan.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">Sisa Tagihan Halaman Ini</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Wallet className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">
                        {formatRupiah(summary.total_outstanding)}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">Total sisa tagihan Partner yang sedang ditampilkan.</p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-slate-500">Kredit Terpakai</span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <Wallet className="size-4" />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">
                        {formatRupiah(summary.total_credit_used)}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">Total kredit yang sedang terpakai oleh Partner pada halaman ini.</p>
                </div>
            </div>

            {/* Table */}
            <section className="portal-card mt-6 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Tagihan Partner</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Pantau sisa tagihan dan kredit setiap Partner secara real-time.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Cari partner</label>
                            <div className="relative mt-1">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && applyFilter(search, show)}
                                    placeholder="Nama usaha, PIC, email..."
                                    className="h-9 w-52 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Tampilkan</label>
                            <select
                                value={show}
                                onChange={(e) => {
                                    setShow(e.target.value);
                                    applyFilter(search, e.target.value);
                                }}
                                className="mt-1 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="all">Semua partner</option>
                                <option value="unpaid">Masih punya tagihan</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Partner</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Sisa Tagihan</th>
                                <th className="px-4 py-3 text-right">Kredit Terpakai</th>
                                <th className="px-4 py-3 text-right">Kredit Ditahan</th>
                                <th className="px-4 py-3 text-right">Sisa Kredit</th>
                                <th className="px-4 py-3">Kondisi</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {partners.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-5 py-10 text-center text-slate-500">
                                        Tidak ada data tagihan partner.
                                    </td>
                                </tr>
                            ) : (
                                partners.map((p) => (
                                    <tr key={p.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5">
                                            <div className="font-bold text-slate-900">{p.business_name}</div>
                                            <div className="text-[11px] text-slate-500">PIC: {p.pic_name}</div>
                                            <div className="text-[11px] text-slate-400">{p.email}</div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                                {p.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-right font-bold text-slate-950">
                                            {formatRupiah(p.outstanding)}
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-slate-700">
                                            {formatRupiah(p.used_amount)}
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-slate-700">
                                            {formatRupiah(p.reserved_amount)}
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-slate-700">
                                            {formatRupiah(p.available_amount)}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={cn(
                                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    p.condition === 'Lunas'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'bg-amber-50 text-amber-700',
                                                )}
                                            >
                                                {p.condition}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <button
                                                type="button"
                                                onClick={() => setDetailPartner(p)}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Eye className="size-3.5" />
                                                <span>Detail</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Detail Piutang Modal */}
            {detailPartner && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                            <div>
                                <h3 className="text-base font-bold text-slate-950">{detailPartner.business_name}</h3>
                                <p className="text-xs text-slate-500">PIC: {detailPartner.pic_name} · {detailPartner.email}</p>
                            </div>
                            <button type="button" onClick={() => setDetailPartner(null)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>

                        <h4 className="mt-4 text-xs font-bold tracking-wider text-slate-500 uppercase">Daftar Invoice</h4>
                        <div className="mt-2 overflow-x-auto rounded-xl border border-slate-200/80">
                            <table className="w-full text-left text-xs">
                                <thead className="bg-slate-50 text-[10.5px] font-bold text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-3 py-2">Invoice</th>
                                        <th className="px-3 py-2 text-right">Total</th>
                                        <th className="px-3 py-2 text-right">Dibayar</th>
                                        <th className="px-3 py-2 text-right">Sisa</th>
                                        <th className="px-3 py-2">Jatuh Tempo</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {detailPartner.invoices.length === 0 ? (
                                        <tr><td colSpan={5} className="px-3 py-6 text-center text-slate-500">Belum ada invoice.</td></tr>
                                    ) : (
                                        detailPartner.invoices.map((inv) => (
                                            <tr key={inv.id}>
                                                <td className="px-3 py-2 font-semibold text-slate-900">{inv.invoice_number}</td>
                                                <td className="px-3 py-2 text-right">{formatRupiah(inv.total_amount)}</td>
                                                <td className="px-3 py-2 text-right text-emerald-700">{formatRupiah(inv.paid_amount)}</td>
                                                <td className="px-3 py-2 text-right font-bold">{formatRupiah(inv.outstanding_amount)}</td>
                                                <td className="px-3 py-2 text-slate-500">{inv.due_date}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <h4 className="mt-5 text-xs font-bold tracking-wider text-slate-500 uppercase">Riwayat Buku Piutang (AR Ledger)</h4>
                        <div className="mt-2 space-y-2">
                            {detailPartner.ledger.length === 0 ? (
                                <p className="text-xs text-slate-500">Belum ada mutasi buku piutang.</p>
                            ) : (
                                detailPartner.ledger.map((e) => (
                                    <div key={e.entry_number} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5 text-xs">
                                        <div>
                                            <div className="font-semibold text-slate-900">{e.entry_number} · {e.entry_type}</div>
                                            <div className="text-[11px] text-slate-500">{e.description}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-bold text-slate-900">Saldo: {formatRupiah(e.balance_after)}</div>
                                            <div className="text-[11px] text-slate-400">{e.occurred_at}</div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
