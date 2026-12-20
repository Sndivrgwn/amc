import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Calendar, ChevronRight, Package } from 'lucide-react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    orders: Array<{
        id: string;
        order_number: string;
        status: string;
        created_at: string;
        total_items: number;
        total_amount: number;
    }>;
};

export default function PartnerPesananSaya({ orders }: Props) {
    return (
        <>
            <Head title="Riwayat Pesanan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Pesanan Saya</span>
            </div>

            <div className="mt-4">
                <span className="portal-pill">Pesanan Saya</span>
                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Riwayat Pesanan
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-slate-500">
                    Lihat status, total, dan rincian pesanan Anda. Cancel order dalam 24 jam dapat dilakukan melalui detail pesanan yang masih memenuhi syarat.
                </p>
            </div>

            <div className="mt-6 space-y-4">
                {orders.length === 0 ? (
                    <div className="portal-card p-12 text-center text-xs text-slate-500">
                        Belum ada riwayat pesanan.
                    </div>
                ) : (
                    orders.map((order) => (
                        <div key={order.id} className="portal-card p-6">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                        Order Partner
                                    </p>
                                    <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-slate-950">
                                        {order.order_number}
                                    </h2>
                                </div>
                                <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                                    {order.status}
                                </span>
                            </div>

                            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                    <Calendar className="size-4 text-[#007bff]" />
                                    <p className="mt-2 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                        Dibuat
                                    </p>
                                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                                        {order.created_at}
                                    </p>
                                </div>
                                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                    <Package className="size-4 text-[#007bff]" />
                                    <p className="mt-2 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                        Total Item
                                    </p>
                                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                                        {order.total_items} item
                                    </p>
                                </div>
                                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                                    <Package className="size-4 text-[#007bff]" />
                                    <p className="mt-2 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                        Total Order
                                    </p>
                                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                                        {formatRupiah(order.total_amount)}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex justify-end">
                                <Link
                                    href={`/partner/pesanan/${order.id}`}
                                    prefetch="hover"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#007bff] hover:underline"
                                >
                                    <span>Lihat Detail</span>
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </>
    );
}
