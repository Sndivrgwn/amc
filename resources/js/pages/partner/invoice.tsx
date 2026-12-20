import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    Barcode,
    Calendar,
    ChevronRight,
    Download,
    FileText,
    FileUp,
    QrCode,
    UploadCloud,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    invoice: {
        id: string;
        invoice_number: string;
        status: string;
        total_amount: number;
        paid_amount: number;
        outstanding_amount: number;
        due_date: string;
        pickup_code: string;
        payments: Array<{
            id: string;
            payment_date: string;
            method: string;
            reference_number: string;
            verified_amount: number | null;
            status: string;
        }>;
    } | null;
    payment_methods: Array<{
        id: number;
        code: string;
        name: string;
    }>;
};

export default function PartnerInvoice({ invoice, payment_methods }: Props) {
    const form = useForm<{
        payment_date: string;
        payment_method_id: number;
        reference_number: string;
        proof_file: File | null;
    }>({
        payment_date: new Date().toISOString().slice(0, 10),
        payment_method_id: payment_methods[0]?.id ?? 1,
        reference_number: '',
        proof_file: null,
    });

    const handleUploadProof = (e: FormEvent) => {
        e.preventDefault();
        if (!invoice) return;
        form.post(`/partner/invoice/${invoice.id}/payments`, {
            forceFormData: true,
            onSuccess: () => form.reset('reference_number', 'proof_file'),
        });
    };

    if (!invoice) {
        return (
            <>
                <Head title="Invoice & Pembayaran" />
                <div className="portal-card p-12 text-center text-sm text-slate-500">
                    Belum ada invoice yang diterbitkan.
                </div>
            </>
        );
    }

    return (
        <>
            <Head title={`Invoice ${invoice.invoice_number}`} />

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span>Invoice &amp; Pembayaran</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">{invoice.id}</span>
            </div>

            <Link
                href="/partner/pesanan"
                prefetch="hover"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
            >
                <ArrowLeft className="size-3.5" />
                <span>Kembali ke Pesanan</span>
            </Link>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Invoice Partner
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        {invoice.invoice_number}
                    </h1>
                </div>

                <div className="flex items-center gap-2.5">
                    <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200/70">
                        {invoice.status}
                    </span>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
                    >
                        <Download className="size-3.5" />
                        <span>Unduh PDF</span>
                    </button>
                </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="portal-card p-5">
                    <FileText className="size-4 text-[#007bff]" />
                    <p className="mt-3 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Total Invoice
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-slate-950">
                        {formatRupiah(invoice.total_amount)}
                    </p>
                </div>
                <div className="portal-card p-5">
                    <FileText className="size-4 text-[#007bff]" />
                    <p className="mt-3 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Terbayar
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-slate-950">
                        {formatRupiah(invoice.paid_amount)}
                    </p>
                </div>
                <div className="portal-card p-5">
                    <FileText className="size-4 text-[#007bff]" />
                    <p className="mt-3 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Sisa Tagihan
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-slate-950">
                        {formatRupiah(invoice.outstanding_amount)}
                    </p>
                </div>
                <div className="portal-card p-5">
                    <Calendar className="size-4 text-[#007bff]" />
                    <p className="mt-3 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Jatuh Tempo
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-slate-950">
                        {invoice.due_date}
                    </p>
                </div>
            </div>

            <div className="portal-card mt-5 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                    <Barcode className="size-4 text-[#007bff]" />
                    <span>Kode Pengambilan</span>
                </div>
                <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/40 px-6 py-8">
                    <QrCode className="size-36 text-slate-950" strokeWidth={1.5} />
                    <p className="mt-3 font-mono text-xs font-bold tracking-wider text-slate-800">
                        {invoice.pickup_code}
                    </p>
                </div>
            </div>

            <div className="portal-card mt-5 p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                    <FileText className="size-4 text-[#007bff]" />
                    <span>Riwayat Pembayaran</span>
                </div>
                {invoice.payments.length === 0 ? (
                    <p className="mt-2.5 text-xs text-slate-500">
                        Belum ada bukti pembayaran untuk invoice ini.
                    </p>
                ) : (
                    <div className="mt-4 space-y-2.5">
                        {invoice.payments.map((p) => (
                            <div
                                key={p.id}
                                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-xs"
                            >
                                <div>
                                    <p className="font-bold text-slate-900">
                                        {p.method} · {p.payment_date}
                                    </p>
                                    <p className="text-slate-500">
                                        Ref: {p.reference_number}
                                    </p>
                                </div>
                                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-700">
                                    {p.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
                <div className="portal-card p-6">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <QrCode className="size-4.5" />
                            </div>
                            <div>
                                <h2 className="text-sm font-bold text-slate-950">
                                    QRIS Toko Buku
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Scan kode QR di bawah ini untuk melakukan pembayaran.
                                </p>
                            </div>
                        </div>
                        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                            Aktif
                        </span>
                    </div>

                    <div className="mt-4 flex items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/60 p-8">
                        <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                            <QrCode className="size-40 text-slate-900" strokeWidth={1.5} />
                            <span className="mt-3 text-xs font-bold text-slate-700">
                                QRIS TOKO BUKU AMC
                            </span>
                        </div>
                    </div>
                </div>

                <div className="portal-card p-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                            <FileUp className="size-4" />
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-slate-950">
                                Unggah Bukti Pembayaran
                            </h2>
                            <p className="text-xs text-slate-500">
                                Pembayaran dapat berupa cicilan atau pelunasan. Bagian Keuangan akan memeriksa bukti yang Anda kirim.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleUploadProof} className="mt-5 space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Tanggal pembayaran
                                </label>
                                <input
                                    type="date"
                                    value={form.data.payment_date}
                                    onChange={(e) =>
                                        form.setData('payment_date', e.target.value)
                                    }
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Metode pembayaran
                                </label>
                                <select
                                    value={form.data.payment_method_id}
                                    onChange={(e) =>
                                        form.setData(
                                            'payment_method_id',
                                            Number(e.target.value),
                                        )
                                    }
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                >
                                    {payment_methods.map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-800">
                                Nomor referensi
                            </label>
                            <input
                                type="text"
                                value={form.data.reference_number}
                                onChange={(e) =>
                                    form.setData('reference_number', e.target.value)
                                }
                                placeholder="Opsional"
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                            />
                        </div>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-8 text-center transition hover:border-[#007bff] hover:bg-[#eff6ff]/40">
                            <UploadCloud className="size-6 text-slate-500" />
                            <span className="mt-2 text-xs font-bold text-slate-800">
                                {form.data.proof_file?.name ?? 'Pilih bukti pembayaran'}
                            </span>
                            <span className="mt-0.5 text-[11px] text-slate-400">
                                JPG, PNG, atau PDF. Maksimal 5 MB.
                            </span>
                            <input
                                type="file"
                                accept=".jpg,.jpeg,.png,.webp,.pdf"
                                className="hidden"
                                onChange={(e) =>
                                    form.setData(
                                        'proof_file',
                                        e.target.files?.[0] ?? null,
                                    )
                                }
                            />
                        </label>
                        {form.errors.proof_file && (
                            <p className="text-xs text-rose-600">
                                {form.errors.proof_file}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="portal-btn-primary flex h-11 w-full items-center justify-center gap-2 text-xs shadow-[0_6px_16px_rgba(0,123,255,0.28)] disabled:opacity-60"
                        >
                            <UploadCloud className="size-4" />
                            <span>
                                {form.processing
                                    ? 'Mengunggah...'
                                    : 'Unggah Bukti Pembayaran'}
                            </span>
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}
