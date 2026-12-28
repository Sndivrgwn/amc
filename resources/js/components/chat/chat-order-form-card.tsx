import {
    BookOpen,
    Building2,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    FileCheck2,
    Loader2,
    Paperclip,
    Send,
    Sparkles,
    X,
} from 'lucide-react';
import type { ChangeEvent } from 'react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import type {
    ChatMessageItem,
    ChatOrderFormCard as ChatOrderFormCardType,
} from '@/components/chat/chat-types';
import { chatRequest } from '@/lib/echo';
import { cn } from '@/lib/utils';

export type OrderFormSubmittedPayload = {
    formId: string;
    message: ChatMessageItem;
    ai_message: ChatMessageItem;
    session_meta: Record<string, unknown>;
};

type ChatOrderFormCardProps = {
    card: ChatOrderFormCardType;
    sessionId?: string;
    isSessionClosed?: boolean;
    onSubmitted?: (payload: OrderFormSubmittedPayload) => void;
};

const PAPER_SIZES = ['A4', 'B5', 'A5'] as const;
const COVER_TYPES = ['Softcover', 'Hardcover'] as const;
const COLOR_MODES = ['Hitam Putih', 'Full Color'] as const;
const BINDING_TYPES = ['Blok Lem', 'Spiral'] as const;
const PAPER_TYPE_PRESETS = [
    'HVS 70 gsm',
    'HVS 80 gsm',
    'Bookpaper 57 gsm',
    'Bookpaper 72 gsm',
    'Art Paper 120 gsm',
    'Art Paper 150 gsm',
    'Lainnya',
] as const;

const STEPS = [
    { id: 1, label: 'Profil Usaha', shortLabel: '1. Profil' },
    { id: 2, label: 'Format Pesanan', shortLabel: '2. Format' },
    { id: 3, label: 'Konfirmasi', shortLabel: '3. Kirim' },
] as const;

export function ChatOrderFormCard({
    card,
    sessionId,
    isSessionClosed = false,
    onSubmitted,
}: ChatOrderFormCardProps) {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [submitting, setSubmitting] = useState(false);
    const [localSubmitted, setLocalSubmitted] = useState(
        Boolean(card.submitted),
    );
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [businessName, setBusinessName] = useState(
        card.defaults.business_name ?? '',
    );
    const [picName, setPicName] = useState(card.defaults.pic_name ?? '');
    const [phone, setPhone] = useState(card.defaults.phone ?? '');
    const [email, setEmail] = useState(card.defaults.email ?? '');
    const [address, setAddress] = useState(card.defaults.address ?? '');
    const [city, setCity] = useState(card.defaults.city ?? '');
    const [province, setProvince] = useState(card.defaults.province ?? '');

    const [title, setTitle] = useState(card.defaults.title ?? '');
    const [paperSize, setPaperSize] = useState<'A4' | 'B5' | 'A5'>(
        card.defaults.paper_size ?? 'A5',
    );
    const [coverType, setCoverType] = useState<'Softcover' | 'Hardcover'>(
        card.defaults.cover_type ?? 'Softcover',
    );
    const initialPaperPreset = PAPER_TYPE_PRESETS.includes(
        card.defaults.paper_type as (typeof PAPER_TYPE_PRESETS)[number],
    )
        ? card.defaults.paper_type
        : 'Lainnya';
    const [paperTypePreset, setPaperTypePreset] =
        useState<string>(initialPaperPreset);
    const [customPaperType, setCustomPaperType] = useState<string>(
        initialPaperPreset === 'Lainnya' ? (card.defaults.paper_type ?? '') : '',
    );
    const [colorMode, setColorMode] = useState<'Hitam Putih' | 'Full Color'>(
        card.defaults.color_mode ?? 'Hitam Putih',
    );
    const [bindingType, setBindingType] = useState<'Spiral' | 'Blok Lem'>(
        card.defaults.binding_type ?? 'Blok Lem',
    );
    const [pageCount, setPageCount] = useState<string>(
        card.defaults.page_count !== null &&
            card.defaults.page_count !== undefined
            ? String(card.defaults.page_count)
            : '',
    );
    const [quantity, setQuantity] = useState<string>(
        String(card.defaults.quantity ?? 10),
    );

    const [notes, setNotes] = useState(card.defaults.notes ?? '');
    const [newFile, setNewFile] = useState<File | null>(null);
    const [existingAttachmentUrl, setExistingAttachmentUrl] = useState<
        string | null
    >(card.defaults.attachment_url ?? null);
    const [existingAttachmentName, setExistingAttachmentName] = useState<
        string | null
    >(card.defaults.attachment_name ?? null);

    const effectivePaperType =
        paperTypePreset === 'Lainnya'
            ? customPaperType.trim()
            : paperTypePreset;

    const detectedLabels: string[] = [];
    if (card.detected_from_file?.title) detectedLabels.push('Judul');
    if (card.detected_from_file?.page_count)
        detectedLabels.push('Jumlah Halaman');
    if (card.detected_from_file?.paper_size) detectedLabels.push('Ukuran');

    if (localSubmitted || card.submitted) {
        return (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-800">
                <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                    <span>Formulir pemesanan sudah dikirim ke Admin.</span>
                </div>
            </div>
        );
    }

    if (!sessionId) {
        return (
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                    <BookOpen className="size-3.5 text-[#007bff]" />
                    <span>
                        Formulir Pemesanan Interaktif ({card.mode === 'catalog' ? 'Katalog' : 'Custom'})
                    </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500">
                    Menunggu partner mengisi dan mengirim detail pesanan.
                </p>
            </div>
        );
    }

    const validateStep1 = (): boolean => {
        if (!businessName.trim()) {
            toast.error('Nama usaha wajib diisi.');
            return false;
        }
        if (!picName.trim()) {
            toast.error('Nama PIC wajib diisi.');
            return false;
        }
        if (!phone.trim()) {
            toast.error('Nomor telepon/WhatsApp wajib diisi.');
            return false;
        }
        if (!address.trim() || !city.trim() || !province.trim()) {
            toast.error('Alamat, kota, dan provinsi wajib diisi.');
            return false;
        }
        return true;
    };

    const validateStep2 = (): boolean => {
        if (!title.trim()) {
            toast.error('Judul buku / naskah wajib diisi.');
            return false;
        }
        if (!effectivePaperType) {
            toast.error('Tipe kertas wajib diisi.');
            return false;
        }
        const parsedPages = Number.parseInt(pageCount, 10);
        if (!Number.isFinite(parsedPages) || parsedPages < 1) {
            toast.error('Jumlah halaman minimal 1.');
            return false;
        }
        const parsedQty = Number.parseInt(quantity, 10);
        if (!Number.isFinite(parsedQty) || parsedQty < 1) {
            toast.error('Quantity minimal 1.');
            return false;
        }
        return true;
    };

    const handleNext = () => {
        if (step === 1) {
            if (!validateStep1()) return;
            setStep(2);
            return;
        }
        if (step === 2) {
            if (!validateStep2()) return;
            setStep(3);
        }
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const picked = e.target.files?.[0];
        if (!picked) return;
        if (picked.size > 4 * 1024 * 1024) {
            toast.error('Ukuran file maksimal 4 MB.');
            e.target.value = '';
            return;
        }
        setNewFile(picked);
        if (!title.trim()) {
            const clean = picked.name
                .replace(/\.[^.]+$/, '')
                .replace(/[_-]+/g, ' ')
                .trim();
            if (clean) setTitle(clean);
        }
        e.target.value = '';
    };

    const handleSubmit = async () => {
        if (submitting || isSessionClosed) return;
        if (!validateStep1()) {
            setStep(1);
            return;
        }
        if (! validateStep2()) {
            setStep(2);
            return;
        }
        if (
            card.mode === 'custom' &&
            ! newFile &&
            ! existingAttachmentUrl
        ) {
            toast.error('File naskah wajib diunggah untuk pesanan cetak custom.');
            return;
        }

        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('form_id', card.form_id);
            formData.append('mode', card.mode);
            formData.append('business_name', businessName.trim());
            formData.append('pic_name', picName.trim());
            formData.append('phone', phone.trim());
            if (email.trim()) formData.append('email', email.trim());
            formData.append('address', address.trim());
            formData.append('city', city.trim());
            formData.append('province', province.trim());
            if (card.defaults.book_id)
                formData.append('book_id', card.defaults.book_id);
            if (card.defaults.book_sku)
                formData.append('book_sku', card.defaults.book_sku);
            formData.append('title', title.trim());
            formData.append('paper_size', paperSize);
            formData.append('cover_type', coverType);
            formData.append('paper_type', effectivePaperType);
            formData.append('color_mode', colorMode);
            formData.append('binding_type', bindingType);
            formData.append(
                'page_count',
                String(Number.parseInt(pageCount, 10)),
            );
            formData.append('quantity', String(Number.parseInt(quantity, 10)));
            if (notes.trim()) formData.append('notes', notes.trim());

            if (newFile) {
                formData.append('attachment_file', newFile);
            } else if (existingAttachmentUrl) {
                formData.append('attachment_url', existingAttachmentUrl);
                if (existingAttachmentName) {
                    formData.append('attachment_name', existingAttachmentName);
                }
            }

            const data = await chatRequest<{
                message: ChatMessageItem;
                ai_message: ChatMessageItem;
                session_meta: Record<string, unknown>;
            }>(`/partner/chat/sessions/${sessionId}/order-request`, {
                method: 'POST',
                body: formData,
            });

            setLocalSubmitted(true);
            toast.success('Pesanan berhasil dikirim ke Admin!');
            onSubmitted?.({
                formId: card.form_id,
                message: data.message,
                ai_message: data.ai_message,
                session_meta: data.session_meta,
            });
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : 'Gagal mengirim formulir pesanan.',
            );
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass =
        'w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none disabled:bg-slate-100';
    const labelClass =
        'mb-1 block text-[11px] font-semibold text-slate-700';

    return (
        <div className="w-full rounded-xl border border-[#bfdbfe] bg-slate-50/90 p-3.5 text-slate-800 shadow-2xs">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
                <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#007bff]">
                        {step === 1 ? (
                            <Building2 className="size-3.5" />
                        ) : step === 2 ? (
                            <BookOpen className="size-3.5" />
                        ) : (
                            <FileCheck2 className="size-3.5" />
                        )}
                    </div>
                    <div>
                        <div className="text-xs font-bold text-slate-900">
                            {card.mode === 'catalog'
                                ? 'Form Pemesanan Buku'
                                : 'Form Pesanan Cetak Custom'}
                        </div>
                        <div className="text-[10.5px] text-slate-500">
                            Halaman {step} dari 3 ·{' '}
                            {STEPS[step - 1].label}
                        </div>
                    </div>
                </div>

                {/* Pagination Pills */}
                <div className="flex items-center gap-1">
                    {STEPS.map((s) => {
                        const active = step === s.id;
                        const completed = step > s.id;
                        return (
                            <button
                                key={s.id}
                                type="button"
                                disabled={isSessionClosed || submitting}
                                onClick={() => {
                                    if (s.id < step) {
                                        setStep(s.id);
                                    } else if (s.id === 2 && validateStep1()) {
                                        setStep(2);
                                    } else if (
                                        s.id === 3 &&
                                        validateStep1() &&
                                        validateStep2()
                                    ) {
                                        setStep(3);
                                    }
                                }}
                                className={cn(
                                    'rounded-md px-2 py-1 text-[10.5px] font-semibold transition',
                                    active
                                        ? 'bg-[#007bff] text-white'
                                        : completed
                                          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                          : 'bg-white text-slate-500 hover:bg-slate-100',
                                )}
                            >
                                {s.shortLabel}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Step 1: Profil Usaha */}
            {step === 1 && (
                <div className="mt-3 space-y-2.5">
                    <div className="flex items-center gap-1.5 rounded-lg bg-[#eff6ff] px-2.5 py-1.5 text-[11px] font-medium text-[#0056b3]">
                        <Sparkles className="size-3.5 shrink-0 text-[#007bff]" />
                        <span>
                            Terisi otomatis dari Profil Usaha Anda (tetap bisa
                            diedit).
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>Nama Usaha *</label>
                            <input
                                type="text"
                                value={businessName}
                                onChange={(e) =>
                                    setBusinessName(e.target.value)
                                }
                                placeholder="Nama toko / lembaga"
                                disabled={isSessionClosed}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Nama PIC *</label>
                            <input
                                type="text"
                                value={picName}
                                onChange={(e) => setPicName(e.target.value)}
                                placeholder="Nama penanggung jawab"
                                disabled={isSessionClosed}
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                No. HP / WhatsApp *
                            </label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="08xxxxxxxxxx"
                                disabled={isSessionClosed}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="email@usaha.com"
                                disabled={isSessionClosed}
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Alamat Lengkap *</label>
                        <textarea
                            rows={2}
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Jalan, nomor, kelurahan, kecamatan"
                            disabled={isSessionClosed}
                            className={inputClass}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Kota / Kabupaten *
                            </label>
                            <input
                                type="text"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                placeholder="Contoh: Bandung"
                                disabled={isSessionClosed}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Provinsi *</label>
                            <input
                                type="text"
                                value={province}
                                onChange={(e) => setProvince(e.target.value)}
                                placeholder="Contoh: Jawa Barat"
                                disabled={isSessionClosed}
                                className={inputClass}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Step 2: Format Pesanan */}
            {step === 2 && (
                <div className="mt-3 space-y-3">
                    {detectedLabels.length > 0 && (
                        <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-medium text-emerald-800">
                            <Sparkles className="size-3.5 shrink-0 text-emerald-600" />
                            <span>
                                Autofill dari file:{' '}
                                <strong>{detectedLabels.join(', ')}</strong>{' '}
                                (bisa diubah).
                            </span>
                        </div>
                    )}

                    <div>
                        <label className={labelClass}>
                            Judul Buku / Naskah *
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Masukkan judul buku atau naskah"
                            disabled={isSessionClosed}
                            className={inputClass}
                        />
                    </div>

                    {/* Ukuran */}
                    <div>
                        <label className={labelClass}>Ukuran *</label>
                        <div className="grid grid-cols-3 gap-1.5">
                            {PAPER_SIZES.map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    disabled={isSessionClosed}
                                    onClick={() => setPaperSize(size)}
                                    className={cn(
                                        'rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition',
                                        paperSize === size
                                            ? 'border-[#007bff] bg-[#e8f2ff] text-[#007bff]'
                                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                                    )}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Cover & Color */}
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>Cover *</label>
                            <div className="grid grid-cols-2 gap-1.5">
                                {COVER_TYPES.map((cov) => (
                                    <button
                                        key={cov}
                                        type="button"
                                        disabled={isSessionClosed}
                                        onClick={() => setCoverType(cov)}
                                        className={cn(
                                            'rounded-lg border px-2 py-1.5 text-[11.5px] font-semibold transition',
                                            coverType === cov
                                                ? 'border-[#007bff] bg-[#e8f2ff] text-[#007bff]'
                                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                                        )}
                                    >
                                        {cov}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>Color *</label>
                            <div className="grid grid-cols-2 gap-1.5">
                                {COLOR_MODES.map((mode) => (
                                    <button
                                        key={mode}
                                        type="button"
                                        disabled={isSessionClosed}
                                        onClick={() => setColorMode(mode)}
                                        className={cn(
                                            'rounded-lg border px-2 py-1.5 text-[11.5px] font-semibold transition',
                                            colorMode === mode
                                                ? 'border-[#007bff] bg-[#e8f2ff] text-[#007bff]'
                                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                                        )}
                                    >
                                        {mode}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Tipe Kertas & Jilid */}
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>Tipe Kertas *</label>
                            <select
                                value={paperTypePreset}
                                onChange={(e) =>
                                    setPaperTypePreset(e.target.value)
                                }
                                disabled={isSessionClosed}
                                className={inputClass}
                            >
                                {PAPER_TYPE_PRESETS.map((preset) => (
                                    <option key={preset} value={preset}>
                                        {preset}
                                    </option>
                                ))}
                            </select>
                            {paperTypePreset === 'Lainnya' && (
                                <input
                                    type="text"
                                    value={customPaperType}
                                    onChange={(e) =>
                                        setCustomPaperType(e.target.value)
                                    }
                                    placeholder="Tulis tipe kertas..."
                                    disabled={isSessionClosed}
                                    className={cn(inputClass, 'mt-1.5')}
                                />
                            )}
                        </div>

                        <div>
                            <label className={labelClass}>
                                Jilid (Spiral / Blok Lem) *
                            </label>
                            <div className="grid grid-cols-2 gap-1.5">
                                {BINDING_TYPES.map((bind) => (
                                    <button
                                        key={bind}
                                        type="button"
                                        disabled={isSessionClosed}
                                        onClick={() => setBindingType(bind)}
                                        className={cn(
                                            'rounded-lg border px-2 py-1.5 text-[11.5px] font-semibold transition',
                                            bindingType === bind
                                                ? 'border-[#007bff] bg-[#e8f2ff] text-[#007bff]'
                                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                                        )}
                                    >
                                        {bind}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Jumlah Halaman & Quantity */}
                    <div className="grid grid-cols-2 gap-2.5">
                        <div>
                            <label className={labelClass}>
                                Jumlah Halaman *
                            </label>
                            <input
                                type="number"
                                min={1}
                                max={5000}
                                value={pageCount}
                                onChange={(e) => setPageCount(e.target.value)}
                                placeholder="Misal: 120"
                                disabled={isSessionClosed}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>
                                Quantity (Eks) *
                            </label>
                            <input
                                type="number"
                                min={1}
                                max={100000}
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                placeholder="Misal: 50"
                                disabled={isSessionClosed}
                                className={inputClass}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Step 3: Lampiran, Catatan & Konfirmasi */}
            {step === 3 && (
                <div className="mt-3 space-y-3">
                    {/* Attachment */}
                    <div>
                        <label className={labelClass}>
                            {card.mode === 'custom'
                                ? 'File Naskah * (wajib untuk cetak custom, maks 4 MB)'
                                : 'File Naskah / Lampiran (opsional, maks 4 MB)'}
                        </label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                            onChange={handleFileChange}
                            className="hidden"
                        />

                        {newFile ? (
                            <div className="flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-2 text-xs">
                                <div className="flex min-w-0 items-center gap-2">
                                    <Paperclip className="size-3.5 shrink-0 text-emerald-600" />
                                    <span className="truncate font-medium text-emerald-900">
                                        {newFile.name}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setNewFile(null)}
                                    className="rounded p-0.5 text-emerald-700 hover:bg-emerald-100"
                                >
                                    <X className="size-3.5" />
                                </button>
                            </div>
                        ) : existingAttachmentUrl ? (
                            <div className="flex items-center justify-between gap-2 rounded-lg border border-[#bfdbfe] bg-[#eff6ff] px-2.5 py-2 text-xs">
                                <div className="flex min-w-0 items-center gap-2">
                                    <Paperclip className="size-3.5 shrink-0 text-[#007bff]" />
                                    <span className="truncate font-medium text-slate-800">
                                        {existingAttachmentName ||
                                            'File terlampir'}
                                    </span>
                                </div>
                                <div className="flex shrink-0 items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            fileInputRef.current?.click()
                                        }
                                        className="rounded px-1.5 py-0.5 text-[10.5px] font-semibold text-[#007bff] hover:bg-white/70"
                                    >
                                        Ganti
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setExistingAttachmentUrl(null);
                                            setExistingAttachmentName(null);
                                        }}
                                        className="rounded p-0.5 text-slate-500 hover:bg-white/70"
                                    >
                                        <X className="size-3.5" />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button
                                type="button"
                                disabled={isSessionClosed}
                                onClick={() => fileInputRef.current?.click()}
                                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-[#007bff] hover:text-[#007bff]"
                            >
                                <Paperclip className="size-3.5" />
                                <span>Unggah File Naskah (PDF / DOCX)</span>
                            </button>
                        )}
                    </div>

                    {/* Notes */}
                    <div>
                        <label className={labelClass}>
                            Catatan Tambahan (opsional)
                        </label>
                        <textarea
                            rows={2}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Misal: laminasi doff, target kirim tanggal tertentu, dll."
                            disabled={isSessionClosed}
                            className={inputClass}
                        />
                    </div>

                    {/* Compact Summary */}
                    <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-[11px]">
                        <div className="font-bold text-slate-900">
                            Ringkasan Pesanan
                        </div>
                        <div className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 text-slate-600">
                            <div>
                                <span className="text-slate-400">Usaha:</span>{' '}
                                <strong className="text-slate-800">
                                    {businessName}
                                </strong>
                            </div>
                            <div>
                                <span className="text-slate-400">PIC:</span>{' '}
                                <strong className="text-slate-800">
                                    {picName}
                                </strong>
                            </div>
                            <div className="col-span-2">
                                <span className="text-slate-400">Judul:</span>{' '}
                                <strong className="text-slate-800">
                                    {title}
                                </strong>
                            </div>
                            <div>
                                <span className="text-slate-400">Ukuran:</span>{' '}
                                <strong className="text-slate-800">
                                    {paperSize}
                                </strong>
                            </div>
                            <div>
                                <span className="text-slate-400">Cover:</span>{' '}
                                <strong className="text-slate-800">
                                    {coverType}
                                </strong>
                            </div>
                            <div>
                                <span className="text-slate-400">Kertas:</span>{' '}
                                <strong className="text-slate-800">
                                    {effectivePaperType}
                                </strong>
                            </div>
                            <div>
                                <span className="text-slate-400">Color:</span>{' '}
                                <strong className="text-slate-800">
                                    {colorMode}
                                </strong>
                            </div>
                            <div>
                                <span className="text-slate-400">Jilid:</span>{' '}
                                <strong className="text-slate-800">
                                    {bindingType}
                                </strong>
                            </div>
                            <div>
                                <span className="text-slate-400">
                                    Halaman / Qty:
                                </span>{' '}
                                <strong className="text-slate-800">
                                    {pageCount} hal · {quantity} eks
                                </strong>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer Navigation */}
            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-2.5">
                {step > 1 ? (
                    <button
                        type="button"
                        disabled={submitting}
                        onClick={() => setStep((prev) => (prev - 1) as 1 | 2)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                        <ChevronLeft className="size-3.5" />
                        <span>Sebelumnya</span>
                    </button>
                ) : (
                    <span className="text-[10.5px] text-slate-400">
                        * Wajib diisi
                    </span>
                )}

                {step < 3 ? (
                    <button
                        type="button"
                        disabled={isSessionClosed}
                        onClick={handleNext}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#007bff] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_2px_6px_rgba(0,123,255,0.28)] transition hover:bg-[#0069d9] disabled:opacity-50"
                    >
                        <span>Lanjut</span>
                        <ChevronRight className="size-3.5" />
                    </button>
                ) : (
                    <button
                        type="button"
                        disabled={isSessionClosed || submitting}
                        onClick={() => void handleSubmit()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:opacity-60"
                    >
                        {submitting ? (
                            <>
                                <Loader2 className="size-3.5 animate-spin" />
                                <span>Mengirim...</span>
                            </>
                        ) : (
                            <>
                                <Send className="size-3.5" />
                                <span>Kirim Pesanan</span>
                            </>
                        )}
                    </button>
                )}
            </div>
        </div>
    );
}
