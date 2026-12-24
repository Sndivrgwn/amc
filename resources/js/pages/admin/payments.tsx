import { Head, router, useForm } from '@inertiajs/react';
import { CheckCircle2, ChevronRight, CreditCard, Search, X, XCircle } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type PaymentRow = {
    id: string;
    invoice_id: string;
    invoice_number: string;
    invoice_total: number;
    invoice_outstanding: number;
    partner_name: string;
    partner_email: string;
    method_name: string;
    payment_date: string;
    reference_number: string;
    proof_file_url: string;
    verified_amount: number | null;
    status: 'pending_verification' | 'verified' | 'rejected';
    status_label: string;
    rejection_reason: string | null;
    verified_by: string | null;
    verified_at: string | null;
};

type Props = {
    summary: {
        pending_count: number;
        verified_count: number;
        verified_total: number;
        rejected_count: number;
    };
    payments: {
        data: PaymentRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    filters: {
        search: string;
        status: string;
    };
};

export default function AdminPayments({ summary, payments, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [verifyTarget, setVerifyTarget] = useState<PaymentRow | null>(null);
    const [rejectTarget, setRejectTarget] = useState<PaymentRow | null>(null);

    const verifyForm = useForm({ verified_amount: '' });
    const rejectForm = useForm({ rejection_reason: '' });

    const applyFilter = (nextSearch: string, nextStatus: string) => {
        router.get(
            '/admin/payments',
            {
                search: nextSearch || undefined,
                status: nextStatus !== 'Semua' ? nextStatus : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const submitVerify = (e: FormEvent) => {
        e.preventDefault();
        if (!verifyTarget) return;
        verifyForm.post(`/admin/payments/${verifyTarget.id}/verify`, {
            preserveScroll: true,
            onSuccess: () => setVerifyTarget(null),
        });
    };

    const submitReject = (e: FormEvent) => {
        e.preventDefault();
        if (!rejectTarget) return;
        rejectForm.post(`/admin/payments/${rejectTarget.id}/reject`, {
            preserveScroll: true,
            onSuccess: () => setRejectTarget(null),
        });
    };

    return (
        <>
            <Head title="Pembayaran & Tagihan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Pembayaran &amp; Tagihan</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Keuangan</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Pembayaran &amp; Tagihan
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Periksa bukti pembayaran Partner, verifikasi nominal, atau tolak bukti yang tidak sesuai.
                </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Menunggu Verifikasi</span>
                        <CreditCard className="size-4 text-amber-500" />
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{summary.pending_count}</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Pembayaran Terverifikasi</div>
                    <p className="mt-3 text-2xl font-extrabold text-emerald-700">{summary.verified_count}</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Total Nominal Terverifikasi</div>
                    <p className="mt-3 text-2xl font-extrabold text-slate-950">{formatRupiah(summary.verified_total)}</p>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Ditolak</div>
                    <p className="mt-3 text-2xl font-extrabold text-rose-600">{summary.rejected_count}</p>
                </div>
            </div>

            <section className="portal-card mt-6 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Bukti Pembayaran</h2>
                        <p className="mt-0.5 text-xs text-slate-500">Verifikasi akan otomatis memperbarui status invoice dan kredit Partner.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && applyFilter(search, status)}
                                placeholder="Cari invoice / referensi / partner..."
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
                            <option value="pending_verification">Menunggu Verifikasi</option>
                            <option value="verified">Terverifikasi</option>
                            <option value="rejected">Ditolak</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Invoice</th>
                                <th className="px-4 py-3">Partner</th>
                                <th className="px-4 py-3">Metode &amp; Ref</th>
                                <th className="px-4 py-3">Tanggal Bayar</th>
                                <th className="px-4 py-3 text-right">Nominal</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {payments.data.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
                                        Belum ada data pembayaran.
                                    </td>
                                </tr>
                            ) : (
                                payments.data.map((p) => (
                                    <tr key={p.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5">
                                            <div className="font-bold text-slate-900">{p.invoice_number}</div>
                                            <div className="text-[11px] text-slate-400">
                                                Sisa: {formatRupiah(p.invoice_outstanding)}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-semibold text-slate-900">{p.partner_name}</div>
                                            <div className="text-[11px] text-slate-400">{p.partner_email}</div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="text-slate-700">{p.method_name}</div>
                                            <div className="text-[11px] text-slate-400">{p.reference_number}</div>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-600">{p.payment_date}</td>
                                        <td className="px-4 py-3.5 text-right font-bold text-slate-950">
                                            {p.verified_amount !== null ? formatRupiah(p.verified_amount) : formatRupiah(p.invoice_outstanding)}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={cn(
                                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    p.status === 'verified'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : p.status === 'rejected'
                                                          ? 'bg-rose-50 text-rose-700'
                                                          : 'bg-amber-50 text-amber-700',
                                                )}
                                            >
                                                {p.status_label}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            {p.status === 'pending_verification' ? (
                                                <div className="inline-flex items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setVerifyTarget(p);
                                                            verifyForm.setData('verified_amount', String(p.invoice_outstanding || p.invoice_total));
                                                        }}
                                                        className="inline-flex items-center gap-1 rounded-lg bg-[#007bff] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0069d9]"
                                                    >
                                                        <CheckCircle2 className="size-3.5" />
                                                        <span>Verifikasi</span>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setRejectTarget(p);
                                                            rejectForm.setData('rejection_reason', '');
                                                        }}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                                                    >
                                                        <XCircle className="size-3.5" />
                                                        <span>Tolak</span>
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-[11px] text-slate-400">
                                                    {p.verified_at ? `Diperiksa ${p.verified_at}` : '-'}
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Verify Modal */}
            {verifyTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-base font-bold text-slate-950">Verifikasi Pembayaran</h3>
                            <button type="button" onClick={() => setVerifyTarget(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                            Invoice {verifyTarget.invoice_number} · {verifyTarget.partner_name}
                        </p>
                        <form onSubmit={submitVerify} className="mt-4 space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Nominal Diverifikasi (Rp)</label>
                                <input
                                    type="number"
                                    min="1"
                                    required
                                    value={verifyForm.data.verified_amount}
                                    onChange={(e) => verifyForm.setData('verified_amount', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setVerifyTarget(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                                    Batal
                                </button>
                                <button type="submit" disabled={verifyForm.processing} className="portal-btn-primary px-4 py-2 text-xs">
                                    Konfirmasi Verifikasi
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Reject Modal */}
            {rejectTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-base font-bold text-slate-950">Tolak Bukti Pembayaran</h3>
                            <button type="button" onClick={() => setRejectTarget(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <form onSubmit={submitReject} className="mt-4 space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Alasan Penolakan *</label>
                                <textarea
                                    rows={3}
                                    required
                                    value={rejectForm.data.rejection_reason}
                                    onChange={(e) => rejectForm.setData('rejection_reason', e.target.value)}
                                    placeholder="Contoh: Nominal transfer tidak sesuai atau bukti buram."
                                    className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setRejectTarget(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                                    Batal
                                </button>
                                <button type="submit" disabled={rejectForm.processing} className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700">
                                    Tolak Pembayaran
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
