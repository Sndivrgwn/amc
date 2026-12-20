import { Head, usePage } from '@inertiajs/react';
import { Boxes, ClipboardList, Wallet } from 'lucide-react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    stats: {
        processing_orders: number;
        waiting_payment: number;
        low_stock: number;
        active_order_value: number;
    };
};

export default function WarehouseBeranda({ stats }: Props) {
    const { props } = usePage<{ auth?: { user?: { username?: string; name?: string } | null } }>();
    const username = props.auth?.user?.username ?? props.auth?.user?.name ?? 'Admin';

    return (
        <>
            <Head title="Beranda Admin" />

            <div className="text-xs font-semibold text-slate-800">Admin</div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                    Portal Admin
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Selamat datang, {username}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Berikut ringkasan pekerjaan dan kondisi usaha yang dapat dilihat oleh akun Anda.
                </p>
            </div>

            <div className="mt-8">
                <h2 className="text-base font-bold text-slate-950">
                    Pekerjaan Hari Ini
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                    Ringkasan pekerjaan yang dapat ditangani sesuai hak akses akun.
                </p>

                <div className="mt-4 grid max-w-4xl gap-4 sm:grid-cols-3">
                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">
                                Pesanan Sedang Diproses
                            </span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <ClipboardList className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {stats.processing_orders}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            {stats.waiting_payment} pesanan masih menunggu pembayaran.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">
                                Stok Menipis
                            </span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <Boxes className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {stats.low_stock}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            Buku yang jumlah stoknya sudah mendekati batas minimum.
                        </p>
                    </div>

                    <div className="portal-card flex flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">
                                Nilai Pesanan yang Dimuat
                            </span>
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <Wallet className="size-4" />
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-extrabold text-slate-950">
                            {formatRupiah(stats.active_order_value)}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            Jumlah nilai pesanan aktif yang sedang ditampilkan.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
