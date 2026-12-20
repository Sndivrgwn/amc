import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    BarChart3,
    Bell,
    BookOpen,
    Building2,
    Clock,
    CreditCard,
    DollarSign,
    FileText,
    Mail,
    MapPin,
    Percent,
    Phone,
    RotateCcw,
    ShoppingBag,
    ShoppingCart,
    User,
    Wallet,
} from 'lucide-react';
import { formatRupiah, PARTNER_PROFILE } from '@/data/mock-data';

const QUICK_MENU = [
    {
        title: 'Rincian Kredit',
        desc: 'Lihat batas kredit, kredit terpakai, dan sisa kredit.',
        href: '/partner/kredit',
        icon: Wallet,
    },
    {
        title: 'Daftar Buku',
        desc: 'Lihat buku, stok tersedia, dan harga khusus partner.',
        href: '/partner/buku',
        icon: BookOpen,
    },
    {
        title: 'Keranjang',
        desc: 'Atur jumlah buku di keranjang.',
        href: '/partner/keranjang',
        icon: ShoppingCart,
    },
    {
        title: 'Pesanan Saya',
        desc: 'Lihat riwayat dan status pesanan.',
        href: '/partner/pesanan',
        icon: ShoppingBag,
    },
    {
        title: 'Invoice & Pembayaran',
        desc: 'Lihat tagihan, status pembayaran, dan kirim bukti bayar.',
        href: '/partner/invoice',
        icon: FileText,
    },
    {
        title: 'Tagihan & Pembayaran',
        desc: 'Lihat sisa tagihan, batas kredit, dan pembayaran yang sudah tercatat.',
        href: '/partner/tagihan',
        icon: Percent,
    },
    {
        title: 'Pengingat Tagihan',
        desc: 'Lihat tagihan yang sedang ditangani dan pengingat yang pernah dikirim.',
        href: '/partner/pengingat',
        icon: Bell,
    },
    {
        title: 'Pengembalian Barang',
        desc: 'Pantau pengajuan dan hasil pemeriksaan barang dari gudang.',
        href: '/partner/pesanan',
        icon: RotateCcw,
    },
    {
        title: 'Potongan Tagihan',
        desc: 'Lihat nilai potongan, sisa yang tersedia, dan pengembalian dana.',
        href: '/partner/tagihan',
        icon: Percent,
    },
    {
        title: 'Laporan Usaha',
        desc: 'Pantau pesanan, tagihan, pengingat pembayaran, dan pengembalian barang.',
        href: '/partner/laporan',
        icon: BarChart3,
    },
];

export default function PartnerBeranda() {
    return (
        <>
            <Head title="Beranda Partner" />

            {/* Breadcrumb */}
            <div className="text-xs font-semibold text-slate-800">Partner</div>

            {/* Header */}
            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Portal Partner
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Selamat datang, {PARTNER_PROFILE.username}
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Lihat pesanan, pembayaran, tagihan, dan sisa kredit Anda dari satu tempat.
                    </p>
                </div>

                <Link
                    href="/partner/profil"
                    prefetch="hover"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
                >
                    <Building2 className="size-4 text-slate-500" />
                    <span>Lihat Profil</span>
                </Link>
            </div>

            {/* 4 Credit KPI Cards */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <CreditCard className="size-4.5" />
                    </div>
                    <p className="mt-4 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Batas Kredit
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                        {formatRupiah(PARTNER_PROFILE.creditLimit)}
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <DollarSign className="size-4.5" />
                    </div>
                    <p className="mt-4 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Kredit Terpakai
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                        {formatRupiah(PARTNER_PROFILE.creditUsed)}
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <Clock className="size-4.5" />
                    </div>
                    <p className="mt-4 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Kredit Ditahan
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                        {formatRupiah(PARTNER_PROFILE.creditHeld)}
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#007bff] text-white shadow-[0_4px_10px_rgba(0,123,255,0.28)]">
                        <Wallet className="size-4.5" />
                    </div>
                    <p className="mt-4 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Sisa Kredit
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                        {formatRupiah(PARTNER_PROFILE.creditAvailable)}
                    </p>
                </div>
            </div>

            {/* Pemakaian Kredit Bar */}
            <div className="portal-card mt-4 p-5">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="text-sm font-bold text-slate-900">
                            Pemakaian Kredit
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Menunjukkan bagian kredit yang sedang terpakai atau ditahan untuk pesanan.
                        </p>
                    </div>
                    <span className="text-lg font-extrabold text-slate-950">
                        {PARTNER_PROFILE.creditPercent}%
                    </span>
                </div>
                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full rounded-full bg-[#007bff]"
                        style={{
                            width: `${Math.max(1.5, PARTNER_PROFILE.creditPercent)}%`,
                        }}
                    />
                </div>
            </div>

            {/* Bottom 2-Column Section: Profile Partner + Menu Utama */}
            <div className="mt-5 grid gap-5 lg:grid-cols-[1.45fr_1fr]">
                {/* Left: Profile Partner */}
                <div className="portal-card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                            <div className="flex size-11 items-center justify-center rounded-2xl bg-[#eff6ff] text-[#007bff]">
                                <Building2 className="size-5" />
                            </div>
                            <div>
                                <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                    Profile Partner
                                </p>
                                <h2 className="text-base font-bold text-slate-950">
                                    {PARTNER_PROFILE.businessName}
                                </h2>
                            </div>
                        </div>

                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                            {PARTNER_PROFILE.status}
                        </span>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                            <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <User className="size-3.5 text-[#007bff]" />
                                <span>PIC</span>
                            </div>
                            <p className="mt-1.5 text-sm font-semibold text-slate-900">
                                {PARTNER_PROFILE.picName}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                            <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <Phone className="size-3.5 text-[#007bff]" />
                                <span>Telepon PIC</span>
                            </div>
                            <p className="mt-1.5 text-sm font-semibold text-slate-700">
                                {PARTNER_PROFILE.picPhone}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                            <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <Phone className="size-3.5 text-[#007bff]" />
                                <span>Telepon Usaha</span>
                            </div>
                            <p className="mt-1.5 text-sm font-semibold text-slate-700">
                                {PARTNER_PROFILE.businessPhone}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                            <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <Mail className="size-3.5 text-[#007bff]" />
                                <span>Email Akun</span>
                            </div>
                            <p className="mt-1.5 truncate text-sm font-semibold text-slate-900">
                                {PARTNER_PROFILE.email}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                            <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <MapPin className="size-3.5 text-[#007bff]" />
                                <span>Kota dan Provinsi</span>
                            </div>
                            <p className="mt-1.5 text-sm font-semibold text-slate-700">
                                {PARTNER_PROFILE.cityProvince}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right: Menu Utama */}
                <div className="portal-card p-6">
                    <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Akses Partner
                    </p>
                    <h2 className="mt-1 text-base font-bold text-slate-950">
                        Menu Utama
                    </h2>

                    <div className="mt-4 space-y-2.5">
                        {QUICK_MENU.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    prefetch="hover"
                                    className="group flex items-start gap-3.5 rounded-xl border border-slate-100 bg-white p-3.5 transition hover:border-[#007bff]/30 hover:bg-[#eff6ff]/40"
                                >
                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                        <Icon className="size-4" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="text-sm font-bold text-slate-900 group-hover:text-[#007bff]">
                                            {item.title}
                                        </div>
                                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                                            {item.desc}
                                        </p>
                                    </div>
                                    <ArrowRight className="mt-1 size-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#007bff]" />
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
}
