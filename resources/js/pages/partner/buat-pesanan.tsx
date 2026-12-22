import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    ChevronRight,
    CreditCard,
    FileUp,
    MapPin,
    QrCode,
    Send,
    Store,
    Truck,
    UploadCloud,
    Wallet,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { RegionCombobox, type RegionOption } from '@/components/region-combobox';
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
    partner_profile?: {
        business_name: string;
        pic_name: string;
        phone: string;
        province: string;
        city: string;
        address: string;
    };
};

async function fetchRegions(url: string): Promise<RegionOption[]> {
    try {
        const res = await fetch(url, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) return [];
        const json = (await res.json()) as { data?: RegionOption[] };
        return Array.isArray(json.data) ? json.data : [];
    } catch {
        return [];
    }
}

export default function PartnerBuatPesanan({
    items,
    summary,
    available_credit,
    payment_methods,
    partner_profile,
}: Props) {
    const defaultMethod = payment_methods[0];
    const form = useForm<{
        payment_method_id: number;
        fulfillment_method: 'pickup' | 'delivery';
        payment_date: string;
        reference_number: string;
        notes: string;
        proof_file: File | null;
        shipping_label_file: File | null;
        recipient_name: string;
        recipient_phone: string;
        recipient_province: string;
        recipient_city: string;
        recipient_district: string;
        recipient_village: string;
        recipient_postal_code: string;
        recipient_address: string;
        sender_store: string;
        sender_name: string;
        sender_phone: string;
        sender_province: string;
        sender_city: string;
        sender_district: string;
        sender_village: string;
        sender_postal_code: string;
        sender_address: string;
    }>({
        payment_method_id: defaultMethod?.id ?? 1,
        fulfillment_method: 'pickup',
        payment_date: new Date().toISOString().slice(0, 10),
        reference_number: '',
        notes: '',
        proof_file: null,
        shipping_label_file: null,
        recipient_name: '',
        recipient_phone: '',
        recipient_province: '',
        recipient_city: '',
        recipient_district: '',
        recipient_village: '',
        recipient_postal_code: '',
        recipient_address: '',
        sender_store: partner_profile?.business_name ?? '',
        sender_name: partner_profile?.pic_name ?? '',
        sender_phone: partner_profile?.phone ?? '',
        sender_province: partner_profile?.province ?? '',
        sender_city: partner_profile?.city ?? '',
        sender_district: '',
        sender_village: '',
        sender_postal_code: '',
        sender_address: partner_profile?.address ?? '',
    });

    const [provinces, setProvinces] = useState<RegionOption[]>([]);
    const [loadingProvinces, setLoadingProvinces] = useState(false);

    // Recipient cascading regions
    const [recipientProvinceCode, setRecipientProvinceCode] = useState<string | null>(null);
    const [recipientCityCode, setRecipientCityCode] = useState<string | null>(null);
    const [recipientDistrictCode, setRecipientDistrictCode] = useState<string | null>(null);
    const [recipientCities, setRecipientCities] = useState<RegionOption[]>([]);
    const [recipientDistricts, setRecipientDistricts] = useState<RegionOption[]>([]);
    const [recipientVillages, setRecipientVillages] = useState<RegionOption[]>([]);
    const [loadingRecipientCities, setLoadingRecipientCities] = useState(false);
    const [loadingRecipientDistricts, setLoadingRecipientDistricts] = useState(false);
    const [loadingRecipientVillages, setLoadingRecipientVillages] = useState(false);

    // Sender cascading regions
    const [senderProvinceCode, setSenderProvinceCode] = useState<string | null>(null);
    const [senderCityCode, setSenderCityCode] = useState<string | null>(null);
    const [senderDistrictCode, setSenderDistrictCode] = useState<string | null>(null);
    const [senderCities, setSenderCities] = useState<RegionOption[]>([]);
    const [senderDistricts, setSenderDistricts] = useState<RegionOption[]>([]);
    const [senderVillages, setSenderVillages] = useState<RegionOption[]>([]);
    const [loadingSenderCities, setLoadingSenderCities] = useState(false);
    const [loadingSenderDistricts, setLoadingSenderDistricts] = useState(false);
    const [loadingSenderVillages, setLoadingSenderVillages] = useState(false);

    const isDelivery = form.data.fulfillment_method === 'delivery';
    const hasShippingLabel = form.data.shipping_label_file !== null;

    useEffect(() => {
        if (!isDelivery || provinces.length > 0) return;

        let active = true;
        setLoadingProvinces(true);
        fetchRegions('/partner/wilayah/provinces').then((list) => {
            if (!active) return;
            setProvinces(list);
            setLoadingProvinces(false);

            if (partner_profile?.province) {
                const matched = list.find(
                    (p) =>
                        p.name.toLowerCase() ===
                        partner_profile.province.trim().toLowerCase(),
                );
                if (matched) {
                    setSenderProvinceCode(matched.code);
                }
            }
        });

        return () => {
            active = false;
        };
    }, [isDelivery, provinces.length, partner_profile?.province]);

    // Load recipient cities
    useEffect(() => {
        if (!recipientProvinceCode) {
            setRecipientCities([]);
            return;
        }
        let active = true;
        setLoadingRecipientCities(true);
        fetchRegions(`/partner/wilayah/regencies/${recipientProvinceCode}`).then((list) => {
            if (!active) return;
            setRecipientCities(list);
            setLoadingRecipientCities(false);
        });
        return () => {
            active = false;
        };
    }, [recipientProvinceCode]);

    // Load recipient districts
    useEffect(() => {
        if (!recipientCityCode) {
            setRecipientDistricts([]);
            return;
        }
        let active = true;
        setLoadingRecipientDistricts(true);
        fetchRegions(`/partner/wilayah/districts/${recipientCityCode}`).then((list) => {
            if (!active) return;
            setRecipientDistricts(list);
            setLoadingRecipientDistricts(false);
        });
        return () => {
            active = false;
        };
    }, [recipientCityCode]);

    // Load recipient villages
    useEffect(() => {
        if (!recipientDistrictCode) {
            setRecipientVillages([]);
            return;
        }
        let active = true;
        setLoadingRecipientVillages(true);
        fetchRegions(`/partner/wilayah/villages/${recipientDistrictCode}`).then((list) => {
            if (!active) return;
            setRecipientVillages(list);
            setLoadingRecipientVillages(false);
        });
        return () => {
            active = false;
        };
    }, [recipientDistrictCode]);

    // Load sender cities
    useEffect(() => {
        if (!senderProvinceCode) {
            setSenderCities([]);
            return;
        }
        let active = true;
        setLoadingSenderCities(true);
        fetchRegions(`/partner/wilayah/regencies/${senderProvinceCode}`).then((list) => {
            if (!active) return;
            setSenderCities(list);
            setLoadingSenderCities(false);

            if (partner_profile?.city && !senderCityCode) {
                const matched = list.find(
                    (c) =>
                        c.name.toLowerCase() ===
                        partner_profile.city.trim().toLowerCase(),
                );
                if (matched) {
                    setSenderCityCode(matched.code);
                }
            }
        });
        return () => {
            active = false;
        };
    }, [senderProvinceCode, partner_profile?.city, senderCityCode]);

    // Load sender districts
    useEffect(() => {
        if (!senderCityCode) {
            setSenderDistricts([]);
            return;
        }
        let active = true;
        setLoadingSenderDistricts(true);
        fetchRegions(`/partner/wilayah/districts/${senderCityCode}`).then((list) => {
            if (!active) return;
            setSenderDistricts(list);
            setLoadingSenderDistricts(false);
        });
        return () => {
            active = false;
        };
    }, [senderCityCode]);

    // Load sender villages
    useEffect(() => {
        if (!senderDistrictCode) {
            setSenderVillages([]);
            return;
        }
        let active = true;
        setLoadingSenderVillages(true);
        fetchRegions(`/partner/wilayah/villages/${senderDistrictCode}`).then((list) => {
            if (!active) return;
            setSenderVillages(list);
            setLoadingSenderVillages(false);
        });
        return () => {
            active = false;
        };
    }, [senderDistrictCode]);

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
                        <p className="mt-1 text-xs text-slate-500">
                            Jika memilih ambil di toko, petugas Gudang akan memindai kode Invoice dan menekan tombol Sudah Diambil saat barang diserahkan.
                        </p>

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
                                <option value="delivery">Dikirim ke Alamat</option>
                            </select>
                        </div>

                        {isDelivery && (
                            <div className="mt-5 space-y-6">
                                {/* Resi Pengiriman ke Customer (Opsional) */}
                                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-900">
                                                Resi Pengiriman ke Customer (Opsional)
                                            </h3>
                                            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                                                Unggah foto atau PDF resi jika sudah tersedia. Setelah resi diunggah, alamat pengiriman di bawah menjadi opsional. Tanpa resi, lengkapi alamat penerima dan data pengirim untuk pembuatan label pengiriman otomatis.
                                            </p>
                                        </div>
                                        {hasShippingLabel && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    form.setData(
                                                        'shipping_label_file',
                                                        null,
                                                    )
                                                }
                                                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                                            >
                                                <X className="size-3" />
                                                <span>Hapus</span>
                                            </button>
                                        )}
                                    </div>

                                    <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-6 text-center transition hover:border-[#007bff] hover:bg-[#eff6ff]/40">
                                        <UploadCloud className="size-6 text-[#007bff]" />
                                        <span className="mt-2 text-xs font-bold text-slate-800">
                                            {form.data.shipping_label_file?.name ??
                                                'Pilih file resi'}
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
                                                    'shipping_label_file',
                                                    e.target.files?.[0] ?? null,
                                                )
                                            }
                                        />
                                    </label>
                                    {form.errors.shipping_label_file && (
                                        <p className="mt-1.5 text-xs text-rose-600">
                                            {form.errors.shipping_label_file}
                                        </p>
                                    )}
                                </div>

                                {/* Alamat Pengiriman */}
                                <div className="border-t border-slate-100 pt-5">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="size-4 text-[#007bff]" />
                                        <h3 className="text-xs font-bold text-slate-950">
                                            Alamat Pengiriman{' '}
                                            <span className="font-semibold text-slate-600">
                                                {hasShippingLabel
                                                    ? '(Opsional karena resi sudah diunggah)'
                                                    : '(Wajib jika tanpa resi)'}
                                            </span>
                                        </h3>
                                    </div>
                                    <p className="mt-1 text-[11px] text-slate-500">
                                        {hasShippingLabel
                                            ? 'Resi pengiriman sudah diunggah. Anda dapat mengosongkan alamat penerima di bawah ini.'
                                            : 'Belum ada resi yang diunggah. Lengkapi alamat penerima agar sistem dapat membuat label pengiriman.'}
                                    </p>

                                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Nama Penerima{' '}
                                                {!hasShippingLabel && (
                                                    <span className="text-rose-500">*</span>
                                                )}
                                            </label>
                                            <input
                                                type="text"
                                                value={form.data.recipient_name}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'recipient_name',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                            />
                                            {form.errors.recipient_name && (
                                                <p className="mt-1 text-xs text-rose-600">
                                                    {form.errors.recipient_name}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Nomor Telepon{' '}
                                                {!hasShippingLabel && (
                                                    <span className="text-rose-500">*</span>
                                                )}
                                            </label>
                                            <input
                                                type="text"
                                                value={form.data.recipient_phone}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'recipient_phone',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                            />
                                            {form.errors.recipient_phone && (
                                                <p className="mt-1 text-xs text-rose-600">
                                                    {form.errors.recipient_phone}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Provinsi
                                            </label>
                                            <RegionCombobox
                                                value={form.data.recipient_province}
                                                options={provinces}
                                                loading={loadingProvinces}
                                                placeholder="Ketik untuk cari provinsi..."
                                                onChange={(name, code) => {
                                                    form.setData((prev) => ({
                                                        ...prev,
                                                        recipient_province: name,
                                                        recipient_city: '',
                                                        recipient_district: '',
                                                        recipient_village: '',
                                                    }));
                                                    setRecipientProvinceCode(code);
                                                    setRecipientCityCode(null);
                                                    setRecipientDistrictCode(null);
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Kota / Kabupaten
                                            </label>
                                            <RegionCombobox
                                                value={form.data.recipient_city}
                                                options={recipientCities}
                                                loading={loadingRecipientCities}
                                                disabled={!recipientProvinceCode}
                                                placeholder={
                                                    recipientProvinceCode
                                                        ? 'Ketik untuk cari kota/kabupaten...'
                                                        : 'Pilih provinsi dahulu'
                                                }
                                                onChange={(name, code) => {
                                                    form.setData((prev) => ({
                                                        ...prev,
                                                        recipient_city: name,
                                                        recipient_district: '',
                                                        recipient_village: '',
                                                    }));
                                                    setRecipientCityCode(code);
                                                    setRecipientDistrictCode(null);
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Kecamatan
                                            </label>
                                            <RegionCombobox
                                                value={form.data.recipient_district}
                                                options={recipientDistricts}
                                                loading={loadingRecipientDistricts}
                                                disabled={!recipientCityCode}
                                                placeholder={
                                                    recipientCityCode
                                                        ? 'Ketik untuk cari kecamatan...'
                                                        : 'Pilih kota/kabupaten dahulu'
                                                }
                                                onChange={(name, code) => {
                                                    form.setData((prev) => ({
                                                        ...prev,
                                                        recipient_district: name,
                                                        recipient_village: '',
                                                    }));
                                                    setRecipientDistrictCode(code);
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Kelurahan / Desa
                                            </label>
                                            <RegionCombobox
                                                value={form.data.recipient_village}
                                                options={recipientVillages}
                                                loading={loadingRecipientVillages}
                                                disabled={!recipientDistrictCode}
                                                placeholder={
                                                    recipientDistrictCode
                                                        ? 'Ketik untuk cari kelurahan/desa...'
                                                        : 'Pilih kecamatan dahulu'
                                                }
                                                onChange={(name) => {
                                                    form.setData(
                                                        'recipient_village',
                                                        name,
                                                    );
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Kode Pos
                                            </label>
                                            <input
                                                type="text"
                                                value={form.data.recipient_postal_code}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'recipient_postal_code',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                            />
                                            <p className="mt-1 text-[11px] text-slate-400">
                                                Terisi otomatis jika data tersedia. Dapat diubah.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <label className="block text-xs font-semibold text-slate-800">
                                            Alamat Lengkap{' '}
                                            {!hasShippingLabel && (
                                                <span className="text-rose-500">*</span>
                                            )}
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={form.data.recipient_address}
                                            onChange={(e) =>
                                                form.setData(
                                                    'recipient_address',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Nama jalan, nomor bangunan, patokan, dan detail lainnya."
                                            className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                        />
                                        {form.errors.recipient_address && (
                                            <p className="mt-1 text-xs text-rose-600">
                                                {form.errors.recipient_address}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Data Pengirim (Opsional) */}
                                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
                                    <div className="flex items-center gap-1.5">
                                        <Store className="size-4 text-[#007bff]" />
                                        <h3 className="text-xs font-bold text-slate-950">
                                            Data Pengirim{' '}
                                            <span className="font-normal text-slate-500">
                                                (Opsional)
                                            </span>
                                        </h3>
                                    </div>
                                    <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                                        Data yang tersedia dari profil Partner akan terisi otomatis. Lengkapi atau ubah sesuai kebutuhan. Perubahan ini hanya berlaku untuk pesanan ini dan tidak mengubah profil usaha.
                                    </p>

                                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Nama Usaha
                                            </label>
                                            <input
                                                type="text"
                                                value={form.data.sender_store}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'sender_store',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Nama Pengirim / PIC
                                            </label>
                                            <input
                                                type="text"
                                                value={form.data.sender_name}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'sender_name',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Nomor Telepon Pengirim
                                            </label>
                                            <input
                                                type="text"
                                                value={form.data.sender_phone}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'sender_phone',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Provinsi Pengirim
                                            </label>
                                            <RegionCombobox
                                                value={form.data.sender_province}
                                                options={provinces}
                                                loading={loadingProvinces}
                                                placeholder="Ketik untuk cari provinsi..."
                                                onChange={(name, code) => {
                                                    form.setData((prev) => ({
                                                        ...prev,
                                                        sender_province: name,
                                                        sender_city: '',
                                                        sender_district: '',
                                                        sender_village: '',
                                                    }));
                                                    setSenderProvinceCode(code);
                                                    setSenderCityCode(null);
                                                    setSenderDistrictCode(null);
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Kota / Kabupaten Pengirim
                                            </label>
                                            <RegionCombobox
                                                value={form.data.sender_city}
                                                options={senderCities}
                                                loading={loadingSenderCities}
                                                disabled={!senderProvinceCode}
                                                placeholder={
                                                    senderProvinceCode
                                                        ? 'Ketik untuk cari kota/kabupaten...'
                                                        : 'Pilih provinsi dahulu'
                                                }
                                                onChange={(name, code) => {
                                                    form.setData((prev) => ({
                                                        ...prev,
                                                        sender_city: name,
                                                        sender_district: '',
                                                        sender_village: '',
                                                    }));
                                                    setSenderCityCode(code);
                                                    setSenderDistrictCode(null);
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Kecamatan Pengirim
                                            </label>
                                            <RegionCombobox
                                                value={form.data.sender_district}
                                                options={senderDistricts}
                                                loading={loadingSenderDistricts}
                                                disabled={!senderCityCode}
                                                placeholder={
                                                    senderCityCode
                                                        ? 'Ketik untuk cari kecamatan...'
                                                        : 'Pilih kota/kabupaten dahulu'
                                                }
                                                onChange={(name, code) => {
                                                    form.setData((prev) => ({
                                                        ...prev,
                                                        sender_district: name,
                                                        sender_village: '',
                                                    }));
                                                    setSenderDistrictCode(code);
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Kelurahan / Desa Pengirim
                                            </label>
                                            <RegionCombobox
                                                value={form.data.sender_village}
                                                options={senderVillages}
                                                loading={loadingSenderVillages}
                                                disabled={!senderDistrictCode}
                                                placeholder={
                                                    senderDistrictCode
                                                        ? 'Ketik untuk cari kelurahan/desa...'
                                                        : 'Pilih kecamatan dahulu'
                                                }
                                                onChange={(name) => {
                                                    form.setData(
                                                        'sender_village',
                                                        name,
                                                    );
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold text-slate-800">
                                                Kode Pos Pengirim
                                            </label>
                                            <input
                                                type="text"
                                                value={form.data.sender_postal_code}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'sender_postal_code',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                            />
                                            <p className="mt-1 text-[11px] text-slate-400">
                                                Terisi otomatis jika data tersedia. Dapat diubah.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <label className="block text-xs font-semibold text-slate-800">
                                            Alamat Lengkap Pengirim
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={form.data.sender_address}
                                            onChange={(e) =>
                                                form.setData(
                                                    'sender_address',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Nama jalan, nomor bangunan, patokan, dan detail alamat usaha."
                                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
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
                                        : 'Dikirim ke Alamat'}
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
