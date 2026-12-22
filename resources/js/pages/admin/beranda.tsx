import { Head, Link, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    BarChart3,
    Boxes,
    Calendar,
    ClipboardList,
    CreditCard,
    FileCheck,
    ShoppingCart,
    Store,
    Wallet,
} from 'lucide-react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type AgingBucket = {
    amount: number;
    count: number;
};

type PartnerCondition = {
    id: string;
    business_name: string;
    pic_name: string;
    invoice_count: number;
    total_billed: number;
    total_paid: number;
    outstanding: number;
    available_credit: number;
    paid_percent: number;
    status_label: string;
};

type Props = {
    sales: {
        total_sales: number;
        orders_count: number;
        paid_orders_count: number;
        completed_payments: number;
        attention_stock: number;
    };
    finance: {
        total_outstanding: number;
        monthly_payments: number;
        overdue_amount: number;
        overdue_count: number;
        overdue_percent: number;
        pending_payments: number;
    };
    aging: {
        not_due: AgingBucket;
        d1_30: AgingBucket;
        d31_60: AgingBucket;
        d61_90: AgingBucket;
        d90_plus: AgingBucket;
    };
    partner_conditions: PartnerCondition[];
    expected_income: {
        total: number;
        days: Array<{
            date: string;
            date_label: string;
            amount: number;
            invoice_count: number;
        }>;
    };
    today: {
        processing_orders: number;
        waiting_payment: number;
        pending_payments: number;
        low_stock: number;
        active_order_value: number;
    };
};

export default function AdminBeranda({
    sales,
    finance,
    aging,
    partner_conditions,
    expected_income,
    today,
}: Props) {
    const { props } = usePage<{ auth?: { user?: { name?: string } | null } }>();
    const displayName = props.auth?.user?.name ?? 'Super Admin';

    const agingCards = [
        {
            label: 'Belum Jatuh Tempo',
            bucket: aging.not_due,
            pill: 'bg-emerald-50 text-emerald-700',
        },
        {
            label: 'Terlambat 1–30 Hari',
            bucket: aging.d1_30,
            pill: 'bg-amber-50 text-amber-700',
        },
        {
            label: 'Terlambat 31–60 Hari',
            bucket: aging.d31_60,
            pill: 'bg-orange-50 text-orange-700',
        },
        {
            label: 'Terlambat 61–90 Hari',
            bucket: aging.d61_90,
            pill: 'bg-rose-50 text-rose-700',
        },
        {
            label: 'Terlambat > 90 Hari',
            bucket: aging.d90_plus,
            pill: 'bg-red-50 text-red-700',
        },
    ];

    return (
        <>
            <Head title="Beranda Admin" />

            <div className="text-xs font-semibold text-slate-800">Admin</div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                    Portal Admin
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Selamat datang, {displayName}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Berikut ringkasan pekerjaan dan kondisi usaha yang dapat dilihat oleh akun Anda.
                </p>
            </div>

            {/* Ringkasan Penjualan */}
            <section className="mt-8">
                <h2 className="text-base font-bold text-slate-950">Ringkasan Penjualan</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                    Gambaran penjualan pelanggan pada bulan ini.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Penjualan Pelanggan</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <Wallet className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(sales.total_sales)}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Jumlah penjualan pelanggan pada periode ini.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Pesanan Pelanggan</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <ShoppingCart className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {sales.orders_count}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            {sales.paid_orders_count} pesanan sudah dibayar.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Pembayaran Selesai</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <CreditCard className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {sales.completed_payments}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Pembayaran pelanggan yang sudah diterima.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Stok Perlu Diperhatikan</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <Boxes className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {sales.attention_stock}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Buku yang stoknya menipis atau sudah habis.
                        </p>
                    </div>
                </div>
            </section>

            {/* Keuangan Partner */}
            <section className="mt-8">
                <h2 className="text-base font-bold text-slate-950">Keuangan Partner</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                    Ringkasan tagihan, pembayaran, dan keterlambatan Partner.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Sisa Tagihan Partner</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <Wallet className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(finance.total_outstanding)}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Total tagihan Partner yang masih harus dibayar.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Pembayaran Bulan Ini</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <CreditCard className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(finance.monthly_payments)}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Pembayaran Partner yang sudah diperiksa pada bulan berjalan.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Tagihan Terlambat</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <AlertTriangle className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(finance.overdue_amount)}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            {finance.overdue_count} invoice overdue · {finance.overdue_percent}% dari outstanding.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Bukti Bayar Perlu Diperiksa</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <FileCheck className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {finance.pending_payments}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Bukti pembayaran Partner yang masih menunggu pemeriksaan Keuangan.
                        </p>
                    </div>
                </div>
            </section>

            {/* Umur Tagihan */}
            <section className="portal-card mt-6 p-5">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <BarChart3 className="size-4" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-950">Umur Tagihan</h3>
                        <p className="text-xs text-slate-500">
                            Kelompok tagihan berdasarkan lama keterlambatan dari tanggal jatuh tempo.
                        </p>
                    </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {agingCards.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-xl border border-slate-200/80 bg-slate-50/40 p-4"
                        >
                            <span
                                className={cn(
                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                    item.pill,
                                )}
                            >
                                {item.label}
                            </span>
                            <p className="mt-3 text-lg font-extrabold text-slate-950">
                                {formatRupiah(item.bucket.amount)}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                {item.bucket.count} invoice
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Kondisi Pembayaran Partner */}
            <section className="portal-card mt-6 overflow-hidden">
                <div className="border-b border-slate-100 p-5">
                    <h3 className="text-base font-bold text-slate-950">
                        Kondisi Pembayaran Partner
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                        Partner diurutkan berdasarkan sisa tagihan terbesar.
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Partner</th>
                                <th className="px-4 py-3">Invoice</th>
                                <th className="px-4 py-3">Total Tagihan</th>
                                <th className="px-4 py-3">Sudah Dibayar</th>
                                <th className="px-4 py-3">Sisa Tagihan</th>
                                <th className="px-4 py-3">Sisa Kredit</th>
                                <th className="px-4 py-3">Persentase Lunas</th>
                                <th className="px-4 py-3">Keterlambatan</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {partner_conditions.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="px-5 py-10 text-center text-slate-500">
                                        Belum ada data partner.
                                    </td>
                                </tr>
                            ) : (
                                partner_conditions.map((row) => (
                                    <tr key={row.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-2 font-semibold text-slate-900">
                                                <Store className="size-3.5 shrink-0 text-[#007bff]" />
                                                <span>{row.business_name}</span>
                                            </div>
                                            <div className="mt-0.5 text-[11px] text-slate-500">
                                                PIC: {row.pic_name}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 font-medium text-slate-700">
                                            {row.invoice_count}
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700">
                                            {formatRupiah(row.total_billed)}
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700">
                                            {formatRupiah(row.total_paid)}
                                        </td>
                                        <td className="px-4 py-3.5 font-bold text-slate-950">
                                            {formatRupiah(row.outstanding)}
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700">
                                            {formatRupiah(row.available_credit)}
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700">
                                            {row.paid_percent}%
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={cn(
                                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    row.status_label === 'Aman'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'bg-rose-50 text-rose-700',
                                                )}
                                            >
                                                {row.status_label}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <Link
                                                href={`/admin/receivables?search=${encodeURIComponent(row.business_name)}`}
                                                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                                            >
                                                Detail Piutang
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Perkiraan Pembayaran Masuk */}
            <section className="portal-card mt-6 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h3 className="text-base font-bold text-slate-950">
                            Perkiraan Pembayaran Masuk
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Prediksi berdasarkan invoice belum lunas yang jatuh tempo 30 hari ke depan.
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-2.5 text-right">
                        <div className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                            Total Expected Income
                        </div>
                        <div className="mt-0.5 text-base font-extrabold text-slate-950">
                            {formatRupiah(expected_income.total)}
                        </div>
                    </div>
                </div>

                {expected_income.days.length === 0 ? (
                    <div className="mt-4 rounded-xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-500">
                        Tidak ada invoice jatuh tempo dalam 30 hari ke depan.
                    </div>
                ) : (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {expected_income.days.map((day) => (
                            <div
                                key={day.date}
                                className="rounded-xl border border-slate-200/80 bg-white p-4"
                            >
                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                    <Calendar className="size-3.5 text-slate-400" />
                                    <span>{day.date_label}</span>
                                </div>
                                <p className="mt-2 text-base font-extrabold text-slate-950">
                                    {formatRupiah(day.amount)}
                                </p>
                                <p className="mt-1 text-[11px] text-slate-500">
                                    {day.invoice_count} invoice
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Pekerjaan Hari Ini */}
            <section className="mt-8 pb-6">
                <h2 className="text-base font-bold text-slate-950">Pekerjaan Hari Ini</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                    Ringkasan pekerjaan yang dapat ditangani sesuai hak akses akun.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Pesanan Sedang Diproses</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <ClipboardList className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {today.processing_orders}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            {today.waiting_payment} pesanan masih menunggu pembayaran.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Pembayaran Perlu Diperiksa</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <CreditCard className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {today.pending_payments}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Pembayaran pelanggan yang menunggu pemeriksaan admin.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Stok Menipis</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <Boxes className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {today.low_stock}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Buku yang jumlah stoknya sudah mendekati batas minimum.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">Nilai Pesanan yang Dimuat</span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <Wallet className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(today.active_order_value)}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Jumlah nilai pesanan aktif yang sedang ditampilkan.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
