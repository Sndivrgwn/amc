import { Head } from '@inertiajs/react';
import {
    Building2,
    ChevronRight,
    Database,
    FileText,
    History,
    Percent,
    Receipt,
    RefreshCw,
    Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { formatRupiah, PARTNER_PROFILE } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type TabKey = 'ringkasan' | 'rincian' | 'riwayat';

function SummarySections() {
    return (
        <div className="space-y-4">
            {/* Informasi Usaha */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <Building2 className="size-4" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-950">
                            Informasi Usaha
                        </h3>
                        <p className="text-xs text-slate-500">
                            Informasi usaha yang terdaftar pada akun partner.
                        </p>
                    </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">Nama Usaha</p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {PARTNER_PROFILE.businessName}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Penanggung Jawab
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {PARTNER_PROFILE.picName}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">Status Akun</p>
                        <span className="mt-1 inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                            Aktif
                        </span>
                    </div>
                </div>
            </div>

            {/* Ringkasan Tagihan */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <Percent className="size-4" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-950">
                            Ringkasan Tagihan
                        </h3>
                        <p className="text-xs text-slate-500">
                            Jumlah tagihan dan pembayaran yang tercatat sampai saat ini.
                        </p>
                    </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Sisa Tagihan Saat Ini
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(90_000)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Total Tagihan Masuk
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(90_000)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Total Pembayaran
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(0)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Aktivitas Terakhir
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            16 Des 2026, 18.53
                        </p>
                    </div>
                </div>
            </div>

            {/* Informasi Kredit */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <Wallet className="size-4" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-950">
                            Informasi Kredit
                        </h3>
                        <p className="text-xs text-slate-500">
                            Batas kredit yang dapat digunakan untuk melakukan pemesanan.
                        </p>
                    </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">Batas Kredit</p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(PARTNER_PROFILE.creditLimit)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Kredit Terpakai
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(PARTNER_PROFILE.creditUsed)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Kredit untuk Pesanan Berjalan
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(PARTNER_PROFILE.creditHeld)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Sisa Kredit yang Bisa Digunakan
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(PARTNER_PROFILE.creditAvailable)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Ringkasan Invoice */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <FileText className="size-4" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-950">
                            Ringkasan Invoice
                        </h3>
                        <p className="text-xs text-slate-500">
                            Ringkasan invoice yang masih berjalan atau belum lunas.
                        </p>
                    </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Jumlah Invoice Belum Lunas
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">1</p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Total Invoice Belum Lunas
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(90_000)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Tagihan Belum Jatuh Tempo
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(90_000)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Tagihan Segera Jatuh Tempo
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(0)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <p className="text-[11px] text-slate-400">
                            Tagihan Lewat Jatuh Tempo
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-950">
                            {formatRupiah(0)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function PartnerTagihanSaya() {
    const [tab, setTab] = useState<TabKey>('ringkasan');

    return (
        <>
            <Head title="Tagihan dan Pembayaran" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Tagihan Saya</span>
            </div>

            <div className="mt-4">
                <span className="portal-pill">Keuangan Partner</span>
                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Tagihan dan Pembayaran
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-slate-500">
                    Lihat jumlah tagihan yang belum dibayar, sisa batas kredit, rincian perubahan tagihan, dan riwayat pembayaran usaha Anda.
                </p>
            </div>

            {/* Tabs Bar */}
            <div className="portal-card mt-5 flex flex-wrap items-center justify-between gap-3 p-3">
                <div className="flex flex-wrap items-center gap-2">
                    {[
                        { key: 'ringkasan' as const, label: 'Ringkasan', icon: Percent },
                        { key: 'rincian' as const, label: 'Rincian Tagihan', icon: Receipt },
                        { key: 'riwayat' as const, label: 'Riwayat Pembayaran', icon: History },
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
                    onClick={() => toast.success('Data tagihan diperbarui')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                    <RefreshCw className="size-3.5" />
                    <span>Perbarui Data</span>
                </button>
            </div>

            {/* Tab Content */}
            <div className="mt-6">
                {tab === 'ringkasan' && <SummarySections />}

                {tab === 'rincian' && (
                    <div className="space-y-5">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">
                                Rincian Tagihan
                            </h2>
                            <p className="text-xs text-slate-500">
                                Lihat perubahan tagihan dari waktu ke waktu.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3">
                            {[
                                { label: 'Saldo Awal', val: formatRupiah(0) },
                                { label: 'Total Tagihan Masuk', val: formatRupiah(90_000) },
                                { label: 'Total Pembayaran', val: formatRupiah(0) },
                                { label: 'Saldo Akhir', val: formatRupiah(90_000) },
                            ].map((m) => (
                                <div key={m.label} className="portal-card p-4">
                                    <p className="text-xs text-slate-400">{m.label}</p>
                                    <p className="mt-1 text-base font-extrabold text-slate-950">
                                        {m.val}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="portal-card p-5">
                            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-950">
                                <FileText className="size-4 text-[#007bff]" />
                                <span>Summary</span>
                            </div>
                            <SummarySections />
                        </div>

                        <div className="portal-card p-5">
                            <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                                <FileText className="size-4 text-[#007bff]" />
                                <span>Period</span>
                            </div>
                            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                                    <p className="text-[11px] text-slate-400">From</p>
                                    <p className="mt-1 text-sm font-semibold text-slate-600">
                                        Belum ada
                                    </p>
                                </div>
                                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                                    <p className="text-[11px] text-slate-400">To</p>
                                    <p className="mt-1 text-sm font-bold text-slate-950">
                                        2026-12-19
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="portal-card p-5">
                            <div className="flex items-center gap-2.5">
                                <div className="flex size-8 items-center justify-center rounded-lg bg-[#eff6ff] text-[#007bff]">
                                    <Receipt className="size-4" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-950">
                                        Rincian Perubahan Tagihan
                                    </h3>
                                    <p className="text-xs text-slate-500">
                                        Perubahan saldo akibat invoice, pembayaran, atau penyesuaian.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 overflow-x-auto">
                                <table className="w-full min-w-[760px] text-left text-xs">
                                    <thead>
                                        <tr className="border-b border-slate-100 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                            <th className="py-2.5 pr-4">Entry Number</th>
                                            <th className="py-2.5 pr-4">Entry Type</th>
                                            <th className="py-2.5 pr-4">Debit</th>
                                            <th className="py-2.5 pr-4">Informasi Kredit</th>
                                            <th className="py-2.5 pr-4">Net Amount</th>
                                            <th className="py-2.5 pr-4">Balance Before</th>
                                            <th className="py-2.5 pr-4">Balance After</th>
                                            <th className="py-2.5 pr-4">Occurred At</th>
                                            <th className="py-2.5">Keterangan</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-slate-700">
                                        <tr>
                                            <td className="py-3 pr-4 font-semibold text-slate-900">
                                                AR-20261216-000006
                                            </td>
                                            <td className="py-3 pr-4">invoice_issued</td>
                                            <td className="py-3 pr-4 font-semibold">
                                                Rp 90.000
                                            </td>
                                            <td className="py-3 pr-4">Rp 0</td>
                                            <td className="py-3 pr-4 font-semibold">
                                                Rp 90.000
                                            </td>
                                            <td className="py-3 pr-4">Rp 0</td>
                                            <td className="py-3 pr-4 font-semibold">
                                                Rp 90.000
                                            </td>
                                            <td className="py-3 pr-4">
                                                16 Des 2026, 18.53
                                            </td>
                                            <td className="py-3">
                                                Invoice INV-20261216-0005 diterbitkan.
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {tab === 'riwayat' && (
                    <div>
                        <h2 className="text-base font-bold text-slate-950">
                            Riwayat Pembayaran
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Lihat pembayaran yang sudah tercatat.
                        </p>

                        <div className="portal-card mt-4 flex items-center gap-3 p-5 text-xs text-slate-500">
                            <Database className="size-4 text-slate-400" />
                            <span>Belum ada data yang tersedia.</span>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
