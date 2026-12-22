import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, ChevronRight, Eye, Printer, Truck } from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    order: {
        id: string;
        order_number: string;
        partner_name: string;
        status: string;
        status_label: string;
        payment_label: string;
        total_amount: number;
        stock_status: string;
        credit_status: string;
        credit_reserved: number;
        payment_term_days: number;
        notes: string | null;
        created_at: string;
        items: Array<{
            id: number;
            title: string;
            variant: string;
            unit: string;
            qty: number;
            unit_price: number;
            subtotal: number;
        }>;
        shipment: {
            id: string;
            recipient_name: string;
            recipient_phone: string;
            recipient_address: string;
            sender_name: string;
            sender_store: string;
            source: string;
            is_printed: boolean;
        } | null;
    };
};

export default function AdminPartnerOrderDetail({ order }: Props) {
    const [status, setStatus] = useState(order.status);
    const [showResi, setShowResi] = useState(false);

    const handleStatusChange = (next: string) => {
        setStatus(next);
        router.patch(
            `/admin/partner-orders/${order.id}/status`,
            { status: next },
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title={`Detail ${order.order_number}`} />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <Link href="/admin/partner-orders" className="hover:text-slate-900">
                    Pesanan Partner
                </Link>
                <ChevronRight className="size-3.5" />
                <span className="truncate font-semibold text-slate-900">{order.order_number}</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Admin</p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        {order.order_number}
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Lihat rincian pesanan Partner. Pesanan aktif setelah pembayaran diperiksa bagian Keuangan.
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    <select
                        value={status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 focus:border-[#007bff] focus:outline-none"
                    >
                        <option value="pending">Menunggu</option>
                        <option value="accepted">Diterima</option>
                        <option value="processing">Diproses</option>
                        <option value="ready_for_pickup">Siap Diambil</option>
                        <option value="shipped">Dikirim</option>
                        <option value="completed">Selesai</option>
                        <option value="cancelled">Dibatalkan</option>
                    </select>
                    <Link
                        href="/admin/partner-orders"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        <ArrowLeft className="size-3.5" />
                        <span>Kembali</span>
                    </Link>
                </div>
            </div>

            {/* 4 Summary Cards */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Partner</div>
                    <div className="mt-1.5 text-base font-bold text-slate-950">{order.partner_name}</div>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Status Pesanan</div>
                    <div className="mt-1.5 text-base font-bold text-slate-950">{order.status_label}</div>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Cara Bayar</div>
                    <div className="mt-1.5 text-base font-bold text-slate-950">{order.payment_label}</div>
                </div>
                <div className="portal-card p-5">
                    <div className="text-xs text-slate-500">Total Pesanan</div>
                    <div className="mt-1.5 text-base font-extrabold text-slate-950">
                        {formatRupiah(order.total_amount)}
                    </div>
                </div>
            </div>

            {/* Stok & Kredit */}
            <section className="portal-card mt-5 p-5">
                <h2 className="text-sm font-bold text-slate-950">Stok &amp; Kredit</h2>
                <div className="mt-3 grid gap-4 text-xs sm:grid-cols-4">
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Status Stok</span>
                        <span className="font-bold text-slate-900">{order.stock_status}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Status Kredit</span>
                        <span className="font-bold text-slate-900">{order.credit_status}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Kredit Ditahan</span>
                        <span className="font-bold text-slate-900">{formatRupiah(order.credit_reserved)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Tempo Pembayaran</span>
                        <span className="font-bold text-slate-900">{order.payment_term_days} hari</span>
                    </div>
                </div>
            </section>

            {/* Buku Pesanan */}
            <section className="portal-card mt-5 overflow-hidden">
                <div className="border-b border-slate-100 p-5">
                    <h2 className="text-sm font-bold text-slate-950">Buku Pesanan</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Buku</th>
                                <th className="px-4 py-3">Satuan</th>
                                <th className="px-4 py-3 text-right">Jumlah</th>
                                <th className="px-4 py-3 text-right">Total Buku</th>
                                <th className="px-4 py-3 text-right">Harga</th>
                                <th className="px-5 py-3 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {order.items.map((item) => (
                                <tr key={item.id}>
                                    <td className="px-5 py-3.5">
                                        <div className="font-semibold text-slate-900">{item.title}</div>
                                        <div className="text-[11px] text-slate-400">{item.variant}</div>
                                    </td>
                                    <td className="px-4 py-3.5 text-slate-600">{item.unit}</td>
                                    <td className="px-4 py-3.5 text-right text-slate-700">{item.qty}</td>
                                    <td className="px-4 py-3.5 text-right font-bold text-slate-900">{item.qty}</td>
                                    <td className="px-4 py-3.5 text-right text-slate-700">
                                        {formatRupiah(item.unit_price)}
                                    </td>
                                    <td className="px-5 py-3.5 text-right font-bold text-slate-950">
                                        {formatRupiah(item.subtotal)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Resi Pengiriman Customer */}
            <section className="portal-card mt-5 p-5">
                <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <Truck className="size-4" />
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-slate-950">Resi Pengiriman Customer</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Jika Partner mengunggah resi, file asli akan digunakan. Jika tidak, sistem membuat label pengiriman otomatis berdasarkan data pesanan dan identitas Partner. Warehouse atau Finance dapat mencetaknya.
                        </p>
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setShowResi((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        <Eye className="size-3.5" />
                        <span>Lihat Resi</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setShowResi(true);
                            setTimeout(() => window.print(), 200);
                        }}
                        className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                    >
                        <Printer className="size-3.5" />
                        <span>Cetak Resi</span>
                    </button>
                </div>

                {showResi && (
                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs">
                        {order.shipment ? (
                            <div className="grid gap-3 sm:grid-cols-2">
                                <div>
                                    <div className="font-bold text-slate-900">Penerima</div>
                                    <p className="mt-1 text-slate-700">{order.shipment.recipient_name}</p>
                                    <p className="text-slate-500">{order.shipment.recipient_phone}</p>
                                    <p className="text-slate-500">{order.shipment.recipient_address}</p>
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900">Pengirim</div>
                                    <p className="mt-1 text-slate-700">{order.shipment.sender_name}</p>
                                    <p className="text-slate-500">{order.shipment.sender_store}</p>
                                </div>
                            </div>
                        ) : (
                            <p className="text-slate-500">
                                Pesanan ini menggunakan metode ambil di tempat atau belum memiliki label pengiriman.
                            </p>
                        )}
                    </div>
                )}

                <p className="mt-3 text-[11px] text-slate-400">
                    File diambil melalui koneksi terautentikasi. PDF akan dibuka di PDF Viewer browser, sedangkan gambar dapat langsung dicetak.
                </p>
            </section>
        </>
    );
}
