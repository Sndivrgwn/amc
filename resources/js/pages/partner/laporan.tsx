import { Head } from '@inertiajs/react';
import {
    AlertTriangle,
    BarChart3,
    Bell,
    ChevronRight,
    RefreshCw,
    Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type ReportTab = 'pesanan' | 'tagihan' | 'pengingat';

const REPORT_META: Record<
    ReportTab,
    { title: string; subtitle: string; errorTitle: string }
> = {
    pesanan: {
        title: 'Laporan Pesanan',
        subtitle:
            'Lihat jumlah pesanan, nilai pembelian, dan buku yang paling banyak dipesan.',
        errorTitle: 'Laporan pesanan gagal dimuat',
    },
    tagihan: {
        title: 'Laporan Tagihan',
        subtitle:
            'Lihat ringkasan saldo tagihan, pembayaran, dan jatuh tempo invoice usaha Anda.',
        errorTitle: 'Laporan tagihan gagal dimuat',
    },
    pengingat: {
        title: 'Laporan Pengingat',
        subtitle:
            'Lihat riwayat pengiriman pengingat tagihan dan status penanganannya.',
        errorTitle: 'Laporan pengingat gagal dimuat',
    },
};

export default function PartnerLaporan() {
    const [tab, setTab] = useState<ReportTab>('pesanan');
    const meta = REPORT_META[tab];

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

            {/* Tabs Card */}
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
                    onClick={() => toast.info('Memuat ulang laporan...')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                    <RefreshCw className="size-3.5" />
                    <span>Perbarui Data</span>
                </button>
            </div>

            {/* Section Title */}
            <div className="mt-6">
                <h2 className="text-base font-bold text-slate-950">
                    {meta.title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">{meta.subtitle}</p>
            </div>

            {/* State Card matching User/laporan_*.png */}
            <div className="portal-card mt-4 flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                    <AlertTriangle className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-950">
                    {meta.errorTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                    Anda tidak memiliki izin untuk mengakses resource ini.
                </p>
                <button
                    type="button"
                    onClick={() => toast.info('Mencoba memuat ulang laporan...')}
                    className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                    Coba Lagi
                </button>
            </div>
        </>
    );
}
