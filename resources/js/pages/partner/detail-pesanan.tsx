import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Box, ChevronRight, FileText, XCircle } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    order: {
        id: string;
        order_number: string;
        status: string;
        total_items: number;
        subtotal: number;
        total_amount: number;
        invoice_id: string | null;
        can_cancel: boolean;
        items: Array<{
            id: number;
            title: string;
            variant?: string | null;
            qty: number;
            unit_price: number;
            subtotal: number;
        }>;
    };
};

export default function PartnerDetailPesanan({ order }: Props) {
    const [status, setStatus] = useState(order.status);
    const [canCancel, setCanCancel] = useState(order.can_cancel);

    const handleCancel = () => {
        const prevStatus = status;
        setStatus('Dibatalkan');
        setCanCancel(false);
        router.post(
            `/partner/pesanan/${order.id}/cancel`,
            {},
            {
                preserveScroll: true,
                onError: () => {
                    setStatus(prevStatus);
                    setCanCancel(true);
                },
            },
        );
    };
    return (
        <>
            <Head title={`Pesanan ${order.order_number}`} />

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <Link href="/partner/pesanan" className="hover:text-slate-900">
                    Pesanan Saya
                </Link>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">{order.id}</span>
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
                    <span className="portal-pill">Pesanan Partner</span>
                    <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        {order.order_number}
                    </h1>
                </div>
                <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                    {status}
                </span>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-[1.65fr_340px]">
                <div className="portal-card h-fit p-6">
                    <h2 className="text-base font-bold text-slate-950">
                        Daftar Buku
                    </h2>
                    <div className="mt-4 space-y-3">
                        {order.items.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3.5"
                            >
                                <div>
                                    <p className="text-sm font-bold text-slate-950">
                                        {item.title}
                                    </p>
                                    {item.variant && (
                                        <p className="text-[11px] font-medium text-[#007bff]">
                                            Variasi: {item.variant}
                                        </p>
                                    )}
                                    <p className="mt-0.5 text-xs text-slate-500">
                                        {item.qty} × {formatRupiah(item.unit_price)}
                                    </p>
                                </div>
                                <span className="text-sm font-extrabold text-slate-950">
                                    {formatRupiah(item.subtotal)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="portal-card p-5">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                            <Box className="size-4 text-[#007bff]" />
                            <span>Ringkasan</span>
                        </div>
                        <div className="mt-4 space-y-2.5 text-xs">
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Total Buku</span>
                                <span className="font-bold text-slate-900">
                                    {order.total_items} item
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Subtotal</span>
                                <span className="font-bold text-slate-900">
                                    {formatRupiah(order.subtotal)}
                                </span>
                            </div>
                            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                                <span className="font-semibold text-slate-700">
                                    Total Pesanan
                                </span>
                                <span className="text-base font-extrabold text-slate-950">
                                    {formatRupiah(order.total_amount)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {order.invoice_id && (
                        <Link
                            href={`/partner/invoice/${order.invoice_id}`}
                            prefetch="hover"
                            className="portal-btn-primary flex h-11 w-full items-center justify-center gap-2 text-xs shadow-[0_6px_16px_rgba(0,123,255,0.28)]"
                        >
                            <FileText className="size-4" />
                            <span>Lihat Invoice &amp; Bayar</span>
                        </Link>
                    )}

                    <div className="portal-card p-5">
                        <h3 className="text-sm font-bold text-slate-950">
                            Pembatalan Pesanan
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            Cancel order dalam 24 jam sejak pesanan dibuat, selama pesanan belum diproses gudang dan pembayaran belum diverifikasi.
                        </p>
                        <button
                            type="button"
                            disabled={!canCancel}
                            onClick={handleCancel}
                            className="mt-4 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                        >
                            <XCircle className="size-3.5" />
                            <span>Batalkan Pesanan</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
