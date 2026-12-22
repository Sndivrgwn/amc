import { Head, Link, router } from '@inertiajs/react';
import { ChevronRight, Eye, Search } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type OrderRow = {
    id: string;
    order_number: string;
    partner_name: string;
    status: string;
    status_label: string;
    payment_label: string;
    total_amount: number;
    created_at: string;
};

type Props = {
    orders: {
        data: OrderRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    filters: {
        search: string;
        status: string;
        payment: string;
    };
};

export default function AdminPartnerOrders({ orders, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [payment, setPayment] = useState(filters.payment);

    const applyFilter = (nextSearch: string, nextStatus: string, nextPayment: string) => {
        router.get(
            '/admin/partner-orders',
            {
                search: nextSearch || undefined,
                status: nextStatus !== 'Semua' ? nextStatus : undefined,
                payment: nextPayment !== 'Semua' ? nextPayment : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const statusBadge = (s: string) => {
        switch (s) {
            case 'completed':
                return 'bg-emerald-50 text-emerald-700';
            case 'cancelled':
                return 'bg-rose-50 text-rose-700';
            case 'pending':
                return 'bg-amber-50 text-amber-700';
            default:
                return 'bg-[#eff6ff] text-[#007bff]';
        }
    };

    return (
        <>
            <Head title="Pesanan Partner" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Pesanan Partner</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Admin</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Pesanan Partner
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Pantau pesanan Partner. Pesanan aktif setelah pembayaran diperiksa bagian Keuangan.
                </p>
            </div>

            <section className="portal-card mt-6 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Pesanan Partner</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Lihat pesanan Partner dan status pengambilannya.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Cari</label>
                            <div className="relative mt-1">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && applyFilter(search, status, payment)}
                                    placeholder="Nomor pesanan / partner..."
                                    className="h-9 w-48 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs text-slate-900 focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Status</label>
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    applyFilter(search, e.target.value, payment);
                                }}
                                className="mt-1 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="Semua">Semua</option>
                                <option value="pending">Menunggu</option>
                                <option value="accepted">Diterima</option>
                                <option value="processing">Diproses</option>
                                <option value="ready_for_pickup">Siap Diambil</option>
                                <option value="shipped">Dikirim</option>
                                <option value="completed">Selesai</option>
                                <option value="cancelled">Dibatalkan</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Pembayaran</label>
                            <select
                                value={payment}
                                onChange={(e) => {
                                    setPayment(e.target.value);
                                    applyFilter(search, status, e.target.value);
                                }}
                                className="mt-1 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="Semua">Semua</option>
                                <option value="credit">Bayar Tempo</option>
                                <option value="qris">QRIS</option>
                                <option value="transfer">Transfer Bank</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Pesanan</th>
                                <th className="px-4 py-3">Partner</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Pembayaran</th>
                                <th className="px-4 py-3 text-right">Total</th>
                                <th className="px-4 py-3">Waktu</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.data.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
                                        Belum ada pesanan partner.
                                    </td>
                                </tr>
                            ) : (
                                orders.data.map((o) => (
                                    <tr key={o.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5 font-bold text-slate-900">{o.order_number}</td>
                                        <td className="px-4 py-3.5 text-slate-700">{o.partner_name}</td>
                                        <td className="px-4 py-3.5">
                                            <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold', statusBadge(o.status))}>
                                                {o.status_label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700">{o.payment_label}</td>
                                        <td className="px-4 py-3.5 text-right font-bold text-slate-950">
                                            {formatRupiah(o.total_amount)}
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-500">{o.created_at}</td>
                                        <td className="px-5 py-3.5 text-right">
                                            <Link
                                                href={`/admin/partner-orders/${o.id}`}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Eye className="size-3.5" />
                                                <span>Detail</span>
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    );
}
