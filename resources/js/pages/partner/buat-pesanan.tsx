import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    ChevronRight,
    CreditCard,
    FileUp,
    QrCode,
    Send,
    Truck,
    UploadCloud,
    Wallet,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    items: Array<{
        id: number;
        title: string;
        qty: number;
        unit_price: number;
        subtotal: number;
    }>;
    summary: {
        total_qty: number;
        total_titles: number;
        subtotal: number;
    };
    available_credit: number;
    payment_methods: Array<{
        id: number;
        code: string;
        name: string;
        instructions?: string | null;
    }>;
};

export default function PartnerBuatPesanan({
    items,
    summary,
    available_credit,
    payment_methods,
}: Props) {
    const defaultMethod = payment_methods[0];
    const form = useForm<{
        payment_method_id: number;
        fulfillment_method: 'pickup' | 'delivery';
        payment_date: string;
        reference_number: string;
        notes: string;
        proof_file: File | null;
    }>({
        payment_method_id: defaultMethod?.id ?? 1,
        fulfillment_method: 'pickup',
        payment_date: new Date().toISOString().slice(0, 10),
        reference_number: '',
        notes: '',
        proof_file: null,
    });

    const selectedMethod = payment_methods.find(
        (m) => m.id === Number(form.data.payment_method_id),
    );

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        form.post('/partner/buat-pesanan', { forceFormData: true });
    };

    return (
        <>
            <Head title="Periksa dan Buat Pesanan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Buat Pesanan</span>
            </div>

            <Link
                href="/partner/keranjang"
                prefetch="hover"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
            >
                <ArrowLeft className="size-3.5" />
                <span>Kembali ke Keranjang</span>
            </Link>

            <div className="mt-4">
                <span className="portal-pill">
                    <CreditCard className="size-3.5" />
                    <span>Buat Pesanan</span>
                </span>
                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Periksa dan Buat Pesanan
                </h1>
                <p className="mt-1 max-w-3xl text-sm text-slate-500">
                    Periksa buku, pilih cara pembayaran, lalu kirim bukti pembayaran pada halaman ini. Sistem akan membuat invoice terlebih dahulu dan langsung memasukkan bukti Anda ke invoice tersebut.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="mt-6 grid gap-5 lg:grid-cols-[1.65fr_340px]"
            >
                <div className="space-y-5">
                    <div className="portal-card p-5">
                        <h2 className="text-sm font-bold text-slate-950">
                            1. Periksa Buku
                        </h2>
                        {items.length === 0 ? (
                            <p className="mt-3 text-xs text-slate-500">
                                Keranjang kosong.{' '}
                                <Link
                                    href="/partner/buku"
                                    className="font-semibold text-[#007bff] hover:underline"
                                >
                                    Pilih buku dulu
                                </Link>
                            </p>
                        ) : (
                            <div className="mt-3.5 space-y-2.5">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
                                    >
                                        <div>
                                            <p className="text-xs font-bold text-slate-900">
                                                {item.title}
                                            </p>
                                            <p className="mt-0.5 text-[11px] text-slate-500">
                                                {item.qty} × {formatRupiah(item.unit_price)}
                                            </p>
                                        </div>
                                        <span className="text-xs font-extrabold text-slate-950">
                                            {formatRupiah(item.subtotal)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="portal-card p-5">
                        <div className="flex items-center gap-2">
                            <CreditCard className="size-4 text-[#007bff]" />
                            <h2 className="text-sm font-bold text-slate-950">
                                2. Cara Pembayaran
                            </h2>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                            Pilih cara pembayaran yang akan digunakan untuk pesanan ini.
                        </p>

                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-slate-800">
                                Pilih Cara Pembayaran
                            </label>
                            <select
                                value={form.data.payment_method_id}
                                onChange={(e) =>
                                    form.setData(
                                        'payment_method_id',
                                        Number(e.target.value),
                                    )
                                }
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-[#007bff] focus:outline-none"
                            >
                                {payment_methods.map((m) => (
                                    <option key={m.id} value={m.id}>
                                        {m.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {selectedMethod?.code === 'qris' && (
                        <div className="portal-card p-5">
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                        <QrCode className="size-4.5" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-slate-950">
                                            QRIS Toko Buku
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Scan kode QR di bawah ini untuk melakukan pembayaran.
                                        </p>
                                    </div>
                                </div>
                                <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                                    Aktif
                                </span>
                            </div>

                            <div className="mt-4 flex items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/70 p-8">
                                <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                                    <QrCode className="size-40 text-slate-900" strokeWidth={1.5} />
                                    <span className="mt-3 text-xs font-bold tracking-wider text-slate-700">
                                        QRIS TOKO BUKU AMC
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="portal-card p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <FileUp className="size-4" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-950">
                                    Bukti Pembayaran ({selectedMethod?.name ?? 'QRIS'})
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Lakukan pembayaran, lalu pilih bukti di bawah ini. Bagian Keuangan akan memeriksa jumlah uang yang masuk.
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 rounded-xl border border-[#dbeafe] bg-[#eff6ff]/60 p-4">
                            <p className="text-[11px] font-medium text-slate-500">
                                Total Pesanan
                            </p>
                            <p className="mt-0.5 text-lg font-extrabold text-[#007bff]">
                                {formatRupiah(summary.subtotal)}
                            </p>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Tanggal Pembayaran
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
                                    Nomor Referensi
                                </label>
                                <input
                                    type="text"
                                    value={form.data.reference_number}
                                    onChange={(e) =>
                                        form.setData('reference_number', e.target.value)
                                    }
                                    placeholder="Opsional, contoh TRX-123456"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-slate-800">
                                Bukti Pembayaran (Opsional saat checkout)
                            </label>
                            <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-7 text-center transition hover:border-[#007bff] hover:bg-[#eff6ff]/40">
                                <UploadCloud className="size-6 text-[#007bff]" />
                                <span className="mt-2 text-xs font-bold text-slate-800">
                                    {form.data.proof_file?.name ?? 'Pilih bukti pembayaran'}
                                </span>
                                <span className="mt-0.5 text-[11px] text-slate-400">
                                    JPG, PNG, WEBP, atau PDF · maksimal 5 MB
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
                        </div>
                    </div>

                    <div className="portal-card p-5">
                        <div className="flex items-center gap-2">
                            <Truck className="size-4 text-[#007bff]" />
                            <h2 className="text-sm font-bold text-slate-950">
                                3. Cara Menerima Barang
                            </h2>
                        </div>
                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-slate-800">
                                Penerimaan Barang
                            </label>
                            <select
                                value={form.data.fulfillment_method}
                                onChange={(e) =>
                                    form.setData(
                                        'fulfillment_method',
                                        e.target.value as 'pickup' | 'delivery',
                                    )
                                }
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="pickup">Ambil di Toko</option>
                                <option value="delivery">Kirim Ekspedisi</option>
                            </select>
                        </div>
                    </div>

                    <div className="portal-card p-5">
                        <h2 className="text-sm font-bold text-slate-950">
                            4. Catatan Pesanan
                        </h2>
                        <textarea
                            rows={3}
                            value={form.data.notes}
                            onChange={(e) => form.setData('notes', e.target.value)}
                            placeholder="Opsional. Contoh: mohon siapkan buku dengan kondisi baik."
                            className="mt-3 w-full rounded-xl border border-slate-200 p-3 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                </div>

                <div className="space-y-4 lg:sticky lg:top-20 lg:h-fit">
                    <div className="portal-card p-5">
                        <h2 className="text-sm font-bold text-slate-950">
                            Ringkasan Pesanan
                        </h2>

                        <div className="mt-4 space-y-2.5 text-xs">
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Total Buku</span>
                                <span className="font-bold text-slate-900">
                                    {summary.total_qty} buku
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Judul Berbeda</span>
                                <span className="font-bold text-slate-900">
                                    {summary.total_titles} judul
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Cara Bayar</span>
                                <span className="font-bold text-slate-900">
                                    {selectedMethod?.name ?? '-'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Penerimaan</span>
                                <span className="font-bold text-slate-900">
                                    {form.data.fulfillment_method === 'pickup'
                                        ? 'Ambil di Toko'
                                        : 'Kirim Ekspedisi'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                                <span className="font-semibold text-slate-700">
                                    Total
                                </span>
                                <span className="text-base font-extrabold text-slate-950">
                                    {formatRupiah(summary.subtotal)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="portal-card p-5">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                            <Wallet className="size-3.5 text-[#007bff]" />
                            <span>Sisa Kredit</span>
                        </div>
                        <p className="mt-1.5 text-lg font-extrabold text-[#007bff]">
                            {formatRupiah(available_credit)}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                            Jika pembayaran hanya sebagian, sisa tagihan akan memakai kredit Partner sesuai batas tersedia.
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={form.processing || items.length === 0}
                        className="portal-btn-primary flex h-11 w-full items-center justify-center gap-2 text-xs shadow-[0_6px_16px_rgba(0,123,255,0.28)] disabled:opacity-50"
                    >
                        <Send className="size-4" />
                        <span>
                            {form.processing
                                ? 'Memproses Pesanan...'
                                : 'Buat Pesanan & Kirim Bukti'}
                        </span>
                    </button>
                </div>
            </form>
        </>
    );
}
