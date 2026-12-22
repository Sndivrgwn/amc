import { Head, router } from '@inertiajs/react';
import { AlertTriangle, CheckCircle2, ChevronRight, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

type CheckItem = {
    key: string;
    title: string;
    description: string;
    status: 'match' | 'mismatch';
    mismatch_count: number;
    details: Array<Record<string, string | number>>;
};

type Props = {
    checked_at: string;
    checks: CheckItem[];
    totals: {
        partners: number;
        orders: number;
        invoices: number;
        payments: number;
    };
};

export default function AdminReconciliation({ checked_at, checks, totals }: Props) {
    return (
        <>
            <Head title="Pencocokan Data" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Pencocokan Data</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Keuangan</p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Pencocokan Data
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Periksa kesesuaian saldo kredit Partner, invoice, pesanan, dan stok gudang. Terakhir diperiksa: {checked_at}.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => router.post('/admin/reconciliation/sync', {}, { preserveScroll: true })}
                    className="portal-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs"
                >
                    <RefreshCw className="size-3.5" />
                    <span>Sinkronkan Saldo Kredit</span>
                </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Total Partner</div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">{totals.partners}</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Total Pesanan</div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">{totals.orders}</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Total Invoice</div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">{totals.invoices}</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Total Pembayaran</div>
                    <p className="mt-2 text-2xl font-extrabold text-slate-950">{totals.payments}</p>
                </div>
            </div>

            <div className="mt-6 space-y-4">
                {checks.map((chk) => (
                    <section key={chk.key} className="portal-card p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                                {chk.status === 'match' ? (
                                    <CheckCircle2 className="mt-0.5 size-5 text-emerald-600" />
                                ) : (
                                    <AlertTriangle className="mt-0.5 size-5 text-amber-600" />
                                )}
                                <div>
                                    <h2 className="text-sm font-bold text-slate-950">{chk.title}</h2>
                                    <p className="mt-0.5 text-xs text-slate-500">{chk.description}</p>
                                </div>
                            </div>
                            <span
                                className={cn(
                                    'rounded-full px-3 py-1 text-[11px] font-semibold',
                                    chk.status === 'match'
                                        ? 'bg-emerald-50 text-emerald-700'
                                        : 'bg-amber-50 text-amber-700',
                                )}
                            >
                                {chk.status === 'match' ? 'Cocok' : `${chk.mismatch_count} Selisih Ditemukan`}
                            </span>
                        </div>

                        {chk.details.length > 0 && (
                            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200/80">
                                <pre className="p-3 text-[11px] text-slate-700">
                                    {JSON.stringify(chk.details, null, 2)}
                                </pre>
                            </div>
                        )}
                    </section>
                ))}
            </div>
        </>
    );
}
