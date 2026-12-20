import { Head, router } from '@inertiajs/react';
import { BarChart3, Bell, ChevronRight, RefreshCw, Wallet } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type Props = {
    order_summary: {
        total_orders: number;
        total_spend: number;
        total_items: number;
    };
    billing_summary: {
        total_invoices: number;
        total_invoiced: number;
        total_outstanding: number;
    };
    reminder_summary: {
        active_cases: number;
        total_reminders: number;
    };
};

type ReportTab = 'pesanan' | 'tagihan' | 'pengingat';

export default function PartnerLaporan({
    order_summary,
    billing_summary,
    reminder_summary,
}: Props) {
    const [tab, setTab] = useState<ReportTab>('pesanan');

    return (
        <>
            <Head title="Laporan Usaha" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Laporan</span>
            </div>

            <div className="mt-4">
                <span className="portal-pill">Informasi Usaha</span>
                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Laporan Usaha
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-slate-500">
                    Pantau pesanan, tagihan, pengingat pembayaran, dan pengembalian barang usaha Anda dalam satu halaman.
                </p>
            </div>

            <div className="portal-card mt-5 flex flex-wrap items-center justify-between gap-3 p-3">
                <div className="flex flex-wrap items-center gap-2">
                    {[
                        { key: 'pesanan' as const, label: 'Laporan Pesanan', icon: BarChart3 },
                        { key: 'tagihan' as const, label: 'Laporan Tagihan', icon: Wallet },
                        { key: 'pengingat' as const, label: 'Laporan Pengingat', icon: Bell },
                    ].map((t) => {
                        const Icon = t.icon;
                        const active = tab === t.key;
                        return (
                            <button
                                key={t.key}
                                type="button"
                                onClick={() => setTab(t.key)}
                                className={cn(
                                    'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition',
                                    active
                                        ? 'bg-[#007bff] text-white shadow-[0_4px_10px_rgba(0,123,255,0.25)]'
                                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                                )}
                            >
                                <Icon className="size-3.5" />
                                <span>{t.label}</span>
                            </button>
                        );
                    })}
                </div>

                <button
                    type="button"
                    onClick={() => router.reload()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                    <RefreshCw className="size-3.5" />
                    <span>Perbarui Data</span>
                </button>
            </div>

            {tab === 'pesanan' && (
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="portal-card p-5">
                        <p className="text-xs text-slate-500">Total Pesanan</p>
                        <p className="mt-2 text-2xl font-extrabold text-slate-950">
                            {order_summary.total_orders}
                        </p>
                    </div>
                    <div className="portal-card p-5">
                        <p className="text-xs text-slate-500">Total Buku Dipesan</p>
                        <p className="mt-2 text-2xl font-extrabold text-slate-950">
                            {order_summary.total_items} item
                        </p>
                    </div>
                    <div className="portal-card p-5">
                        <p className="text-xs text-slate-500">Total Nilai Pembelian</p>
                        <p className="mt-2 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(order_summary.total_spend)}
                        </p>
                    </div>
                </div>
            )}

            {tab === 'tagihan' && (
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="portal-card p-5">
                        <p className="text-xs text-slate-500">Total Invoice</p>
                        <p className="mt-2 text-2xl font-extrabold text-slate-950">
                            {billing_summary.total_invoices}
                        </p>
                    </div>
                    <div className="portal-card p-5">
                        <p className="text-xs text-slate-500">Total Tagihan Masuk</p>
                        <p className="mt-2 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(billing_summary.total_invoiced)}
                        </p>
                    </div>
                    <div className="portal-card p-5">
                        <p className="text-xs text-slate-500">Sisa Tagihan</p>
                        <p className="mt-2 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(billing_summary.total_outstanding)}
                        </p>
                    </div>
                </div>
            )}

            {tab === 'pengingat' && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="portal-card p-5">
                        <p className="text-xs text-slate-500">Kasus Penanganan Aktif</p>
                        <p className="mt-2 text-2xl font-extrabold text-slate-950">
                            {reminder_summary.active_cases}
                        </p>
                    </div>
                    <div className="portal-card p-5">
                        <p className="text-xs text-slate-500">Total Pengingat Terkirim</p>
                        <p className="mt-2 text-2xl font-extrabold text-slate-950">
                            {reminder_summary.total_reminders}
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}
