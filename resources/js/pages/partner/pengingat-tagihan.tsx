import { Head } from '@inertiajs/react';
import {
    AlertCircle,
    Bell,
    ChevronRight,
    RefreshCw,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function PartnerPengingatTagihan() {
    const [tab, setTab] = useState<'status' | 'riwayat'>('status');

    return (
        <>
            <Head title="Pengingat Tagihan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">
                    Pengingat Tagihan
                </span>
            </div>

            <div className="mt-4">
                <span className="portal-pill">Keuangan Partner</span>
                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Pengingat Tagihan
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-slate-500">
                    Lihat tagihan yang sedang ditangani, pengingat yang pernah dikirim, serta atur cara Anda menerima pemberitahuan.
                </p>
            </div>

            {/* Tabs Card */}
            <div className="portal-card mt-5 flex flex-wrap items-center justify-between gap-3 p-3">
                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setTab('status')}
                        className={cn(
                            'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition',
                            tab === 'status'
                                ? 'bg-[#007bff] text-white shadow-[0_4px_10px_rgba(0,123,255,0.25)]'
                                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                        )}
                    >
                        <AlertCircle className="size-3.5" />
                        <span>Status Penanganan</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setTab('riwayat')}
                        className={cn(
                            'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition',
                            tab === 'riwayat'
                                ? 'bg-[#007bff] text-white shadow-[0_4px_10px_rgba(0,123,255,0.25)]'
                                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                        )}
                    >
                        <Bell className="size-3.5" />
                        <span>Riwayat Pengingat</span>
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() => toast.success('Data pengingat diperbarui')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                    <RefreshCw className="size-3.5" />
                    <span>Perbarui Data</span>
                </button>
            </div>

            {/* Empty States matching User/pengingat_tagihan_status.png & riwayat.png */}
            <div className="portal-card mt-5 flex flex-col items-center justify-center px-6 py-16 text-center">
                {tab === 'status' ? (
                    <>
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                            <AlertCircle className="size-5" />
                        </div>
                        <h2 className="mt-4 text-base font-bold text-slate-950">
                            Tidak ada tagihan yang sedang ditangani
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Saat ini tidak ada penanganan tagihan aktif pada akun usaha Anda.
                        </p>
                    </>
                ) : (
                    <>
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                            <Bell className="size-5" />
                        </div>
                        <h2 className="mt-4 text-base font-bold text-slate-950">
                            Belum ada pengingat tagihan
                        </h2>
                        <p className="mt-1 max-w-sm text-xs text-slate-500">
                            Pengingat yang dikirim melalui email, WhatsApp, SMS, atau saluran lain akan muncul di sini.
                        </p>
                    </>
                )}
            </div>
        </>
    );
}
