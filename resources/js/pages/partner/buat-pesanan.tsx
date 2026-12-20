import { Head, Link, router } from '@inertiajs/react';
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
import { useState } from 'react';
import { toast } from 'sonner';
import { useCart } from '@/contexts/cart-context';
import { formatRupiah, PARTNER_PROFILE } from '@/data/mock-data';

export default function PartnerBuatPesanan() {
    const { items, totalQty, totalTypes, subtotal } = useCart();
    const [paymentMethod, setPaymentMethod] = useState('QRIS');
    const [deliveryMethod, setDeliveryMethod] = useState('Ambil di Toko');
    const [paymentDate, setPaymentDate] = useState('2026-12-19');
    const [referenceNumber, setReferenceNumber] = useState('');
    const [notes, setNotes] = useState('');
    const [proofFileName, setProofFileName] = useState('');

    const displayItems =
        items.length > 0
            ? items
            : [
                  {
                      id: 'fallback-1',
                      book: { title: 'ARENA A1 - A2 - B1' },
                      unitPrice: 60_500,
                      quantity: 1,
                  },
              ];
    const displaySubtotal = items.length > 0 ? subtotal : 60_500;
    const displayQty = items.length > 0 ? totalQty : 1;
    const displayTypes = items.length > 0 ? totalTypes : 1;

    const handleSubmitOrder = () => {
        toast.success('Pesanan & bukti pembayaran berhasil dikirim', {
            description: 'Pesanan sedang diperiksa oleh bagian Keuangan.',
        });
        router.visit('/partner/pesanan');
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

            <div className="mt-6 grid gap-5 lg:grid-cols-[1.65fr_340px]">
                {/* Left Column Steps */}
                <div className="space-y-5">
                    {/* Step 1: Periksa Buku */}
                    <div className="portal-card p-5">
                        <h2 className="text-sm font-bold text-slate-950">
                            1. Periksa Buku
                        </h2>
                        <div className="mt-3.5 space-y-2.5">
                            {displayItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
                                >
                                    <div>
                                        <p className="text-xs font-bold text-slate-900">
                                            {item.book.title}
                                        </p>
                                        <p className="mt-0.5 text-[11px] text-slate-500">
                                            {item.quantity} × {formatRupiah(item.unitPrice)}
                                        </p>
                                    </div>
                                    <span className="text-xs font-extrabold text-slate-950">
                                        {formatRupiah(item.unitPrice * item.quantity)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Step 2: Cara Pembayaran */}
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
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="QRIS">QRIS</option>
                                <option value="Transfer Bank">Transfer Bank</option>
                                <option value="Kredit Partner">Kredit Partner</option>
                            </select>
                        </div>
                    </div>

                    {/* QRIS Card */}
                    {paymentMethod === 'QRIS' && (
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
                                    <span className="text-[11px] text-slate-400">
                                        NMID: ID1026000012345
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4">
                                <p className="text-xs font-bold text-slate-800">
                                    Cara pembayaran
                                </p>
                                <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-slate-500">
                                    <li>Scan gambar QRIS menggunakan aplikasi pembayaran.</li>
                                    <li>Masukkan nominal pembayaran.</li>
                                    <li>Simpan bukti transaksi.</li>
                                    <li>Upload bukti transaksi untuk diverifikasi admin.</li>
                                </ol>
                            </div>
                        </div>
                    )}

                    {/* Bukti Pembayaran */}
                    <div className="portal-card p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                <FileUp className="size-4" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-950">
                                    Bukti Pembayaran {paymentMethod}
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Lakukan pembayaran, lalu pilih bukti di bawah ini. Anda tidak perlu menulis nominal. Bagian Keuangan akan memeriksa jumlah uang yang benar-benar masuk.
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 rounded-xl border border-[#dbeafe] bg-[#eff6ff]/60 p-4">
                            <p className="text-[11px] font-medium text-slate-500">
                                Total Pesanan
                            </p>
                            <p className="mt-0.5 text-lg font-extrabold text-[#007bff]">
                                {formatRupiah(displaySubtotal)}
                            </p>
                            <p className="mt-1 text-[11px] text-slate-500">
                                Pembayaran boleh sebagian. Sisa tagihan akan mengikuti hasil pemeriksaan bagian Keuangan dan batas kredit yang tersedia.
                            </p>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Tanggal Pembayaran
                                </label>
                                <input
                                    type="date"
                                    value={paymentDate}
                                    onChange={(e) => setPaymentDate(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Nomor Referensi
                                </label>
                                <input
                                    type="text"
                                    value={referenceNumber}
                                    onChange={(e) => setReferenceNumber(e.target.value)}
                                    placeholder="Opsional, contoh TRX-123456"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-slate-800">
                                Bukti Pembayaran *
                            </label>
                            <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-7 text-center transition hover:border-[#007bff] hover:bg-[#eff6ff]/40">
                                <UploadCloud className="size-6 text-[#007bff]" />
                                <span className="mt-2 text-xs font-bold text-slate-800">
                                    {proofFileName || 'Pilih bukti pembayaran'}
                                </span>
                                <span className="mt-0.5 text-[11px] text-slate-400">
                                    JPG, PNG, WEBP, atau PDF · maksimal 5 MB
                                </span>
                                <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.webp,.pdf"
                                    className="hidden"
                                    onChange={(e) =>
                                        setProofFileName(
                                            e.target.files?.[0]?.name ?? '',
                                        )
                                    }
                                />
                            </label>
                        </div>
                    </div>

                    {/* Step 3: Cara Menerima Barang */}
                    <div className="portal-card p-5">
                        <div className="flex items-center gap-2">
                            <Truck className="size-4 text-[#007bff]" />
                            <h2 className="text-sm font-bold text-slate-950">
                                3. Cara Menerima Barang
                            </h2>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                            Jika memilih ambil di toko, petugas Gudang akan memindai kode invoice dan menekan tombol Sudah Diambil saat barang diserahkan.
                        </p>

                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-slate-800">
                                Penerimaan Barang
                            </label>
                            <select
                                value={deliveryMethod}
                                onChange={(e) => setDeliveryMethod(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="Ambil di Toko">Ambil di Toko</option>
                                <option value="Kirim Ekspedisi">Kirim Ekspedisi</option>
                            </select>
                        </div>
                    </div>

                    {/* Step 4: Catatan Pesanan */}
                    <div className="portal-card p-5">
                        <h2 className="text-sm font-bold text-slate-950">
                            4. Catatan Pesanan
                        </h2>
                        <label className="mt-3 block text-xs font-semibold text-slate-800">
                            Catatan
                        </label>
                        <textarea
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Opsional. Contoh: mohon siapkan buku dengan kondisi baik."
                            className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                </div>

                {/* Right Sticky Summary */}
                <div className="space-y-4 lg:sticky lg:top-20 lg:h-fit">
                    <div className="portal-card p-5">
                        <h2 className="text-sm font-bold text-slate-950">
                            Ringkasan Pesanan
                        </h2>

                        <div className="mt-4 space-y-2.5 text-xs">
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Total Buku</span>
                                <span className="font-bold text-slate-900">
                                    {displayQty} buku
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Judul Berbeda</span>
                                <span className="font-bold text-slate-900">
                                    {displayTypes} judul
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Cara Bayar</span>
                                <span className="font-bold text-slate-900">
                                    {paymentMethod}
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-500">
                                <span>Penerimaan</span>
                                <span className="font-bold text-slate-900">
                                    {deliveryMethod}
                                </span>
                            </div>
                            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                                <span className="font-semibold text-slate-700">
                                    Total
                                </span>
                                <span className="text-base font-extrabold text-slate-950">
                                    {formatRupiah(displaySubtotal)}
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
                            {formatRupiah(PARTNER_PROFILE.creditAvailable)}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                            Jika pembayaran hanya sebagian, sisa tagihan yang disetujui akan memakai kredit Partner sesuai batas yang tersedia.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleSubmitOrder}
                        className="portal-btn-primary flex h-11 w-full items-center justify-center gap-2 text-xs shadow-[0_6px_16px_rgba(0,123,255,0.28)]"
                    >
                        <Send className="size-4" />
                        <span>Buat Pesanan &amp; Kirim Bukti</span>
                    </button>
                    <p className="text-center text-[11px] text-slate-400">
                        Pesanan dan bukti pembayaran akan dikirim bersamaan untuk diperiksa bagian Keuangan.
                    </p>
                </div>
            </div>
        </>
    );
}
