import {
    BadgePercent,
    BookOpen,
    CheckCircle2,
    Loader2,
    ReceiptText,
    Truck,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import type {
    ChatMessageItem,
    ChatOrderQuoteCard,
    ChatOrderSummaryCard,
    ChatPaymentMethodOption,
} from '@/components/chat/chat-types';
import { formatRupiah } from '@/components/chat/chat-types';
import { chatRequest } from '@/lib/echo';
import { cn } from '@/lib/utils';

export type StaffOrderActionSource = ChatOrderSummaryCard | ChatOrderQuoteCard;

export type StaffOrderActionResult = {
    action: 'quote' | 'order';
    message: ChatMessageItem;
    session_meta: Record<string, unknown>;
    quote_id?: string | null;
    order_number?: string | null;
};

type StaffOrderActionModalProps = {
    mode: 'quote' | 'order';
    portalBase: 'admin' | 'warehouse';
    sessionId: string;
    source: StaffOrderActionSource;
    paymentMethods: ChatPaymentMethodOption[];
    onClose: () => void;
    onSuccess: (result: StaffOrderActionResult) => void;
};

export function StaffOrderActionModal({
    mode,
    portalBase,
    sessionId,
    source,
    paymentMethods,
    onClose,
    onSuccess,
}: StaffOrderActionModalProps) {
    const initialUnitPrice =
        source.type === 'order_quote' && source.unit_price > 0
            ? String(Math.round(source.unit_price))
            : '';

    const [unitPrice, setUnitPrice] = useState(initialUnitPrice);
    const [estimatedDays, setEstimatedDays] = useState(
        source.type === 'order_quote' && source.estimated_days
            ? source.estimated_days
            : '3-5 hari kerja',
    );
    const [paymentMethodId, setPaymentMethodId] = useState<number>(
        paymentMethods[0]?.id ?? 1,
    );
    const [fulfillmentMethod, setFulfillmentMethod] = useState<
        'delivery' | 'pickup'
    >('delivery');
    const [notes, setNotes] = useState(source.notes ?? '');
    const [submitting, setSubmitting] = useState(false);

    const parsedUnit = Number.parseFloat(unitPrice);
    const validUnit = Number.isFinite(parsedUnit) && parsedUnit > 0;
    const totalAmount = validUnit ? parsedUnit * source.quantity : 0;

    const handleSubmit = async () => {
        if (submitting) return;
        if (!validUnit || parsedUnit < 100) {
            toast.error('Masukkan harga per eksemplar minimal Rp 100.');
            return;
        }

        setSubmitting(true);
        try {
            const basePayload = {
                title: source.title,
                mode: source.mode,
                paper_size: source.paper_size,
                cover_type: source.cover_type,
                paper_type: source.paper_type,
                color_mode: source.color_mode,
                binding_type: source.binding_type,
                page_count: source.page_count,
                quantity: source.quantity,
                unit_price: parsedUnit,
                notes: notes.trim() || null,
                business_name: source.business_name ?? null,
                pic_name: source.pic_name ?? null,
                phone: source.phone ?? null,
                address: source.address ?? null,
                city: source.city ?? null,
                province: source.province ?? null,
                book_id:
                    source.type === 'order_quote'
                        ? (source.book_id ?? null)
                        : null,
                book_sku: source.book_sku ?? null,
                attachment_url: source.attachment_url ?? null,
                attachment_name: source.attachment_name ?? null,
            };

            if (mode === 'quote') {
                const data = await chatRequest<{
                    message: ChatMessageItem;
                    session_meta: Record<string, unknown>;
                }>(`/${portalBase}/chat/sessions/${sessionId}/quote`, {
                    method: 'POST',
                    body: {
                        ...basePayload,
                        estimated_days: estimatedDays.trim() || null,
                    },
                });

                toast.success('Kartu penawaran berhasil dikirim ke partner.');
                onSuccess({
                    action: 'quote',
                    message: data.message,
                    session_meta: data.session_meta,
                });
                onClose();
            } else {
                const data = await chatRequest<{
                    message: ChatMessageItem;
                    session_meta: Record<string, unknown>;
                    order_number: string;
                    invoice_number: string;
                    quote_id?: string | null;
                }>(`/${portalBase}/chat/sessions/${sessionId}/create-order`, {
                    method: 'POST',
                    body: {
                        ...basePayload,
                        quote_id:
                            source.type === 'order_quote'
                                ? source.quote_id
                                : null,
                        payment_method_id: paymentMethodId,
                        fulfillment_method: fulfillmentMethod,
                    },
                });

                toast.success(
                    `Pesanan ${data.order_number} & Invoice ${data.invoice_number} berhasil diterbitkan!`,
                );
                onSuccess({
                    action: 'order',
                    message: data.message,
                    session_meta: data.session_meta,
                    quote_id: data.quote_id,
                    order_number: data.order_number,
                });
                onClose();
            }
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : 'Gagal memproses permintaan.',
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f2ff] text-[#007bff]">
                            {mode === 'quote' ? (
                                <BadgePercent className="size-4.5" />
                            ) : (
                                <ReceiptText className="size-4.5" />
                            )}
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">
                                {mode === 'quote'
                                    ? 'Kirim Kartu Penawaran'
                                    : 'Buat Pesanan & Invoice'}
                            </h3>
                            <p className="text-[11.5px] text-slate-500">
                                {mode === 'quote'
                                    ? 'Kirim rincian harga resmi sebagai card di chat.'
                                    : 'Terbitkan Order, Invoice, dan jadwal pengiriman.'}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                    >
                        <X className="size-4" />
                    </button>
                </div>

                {/* Spec summary box */}
                <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                        <BookOpen className="size-3.5 text-[#007bff]" />
                        <span className="truncate">{source.title}</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10.5px] font-medium text-slate-600">
                        <span className="rounded-md bg-white px-2 py-0.5 shadow-2xs">
                            {source.paper_size}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 shadow-2xs">
                            {source.cover_type}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 shadow-2xs">
                            {source.paper_type}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 shadow-2xs">
                            {source.color_mode}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 shadow-2xs">
                            {source.binding_type}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 shadow-2xs">
                            {source.page_count} hal
                        </span>
                        <span className="rounded-md bg-[#e8f2ff] px-2 py-0.5 font-bold text-[#007bff]">
                            {source.quantity} eks
                        </span>
                    </div>
                </div>

                {/* Form fields */}
                <div className="mt-4 space-y-3">
                    <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-700">
                            Harga per Eksemplar (Rp) *
                        </label>
                        <input
                            type="number"
                            min={100}
                            step={500}
                            value={unitPrice}
                            onChange={(e) => setUnitPrice(e.target.value)}
                            placeholder="Contoh: 25000"
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                        />
                        <div className="mt-1.5 flex items-center justify-between rounded-lg bg-[#eff6ff] px-3 py-1.5 text-xs">
                            <span className="text-slate-600">
                                Total ({source.quantity} eks):
                            </span>
                            <strong className="text-sm font-bold text-[#007bff]">
                                {formatRupiah(totalAmount)}
                            </strong>
                        </div>
                    </div>

                    {mode === 'quote' ? (
                        <div>
                            <label className="mb-1 block text-xs font-semibold text-slate-700">
                                Estimasi Pengerjaan
                            </label>
                            <input
                                type="text"
                                value={estimatedDays}
                                onChange={(e) =>
                                    setEstimatedDays(e.target.value)
                                }
                                placeholder="Contoh: 3-5 hari kerja"
                                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                    ) : (
                        <>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-slate-700">
                                    Metode Pembayaran *
                                </label>
                                <select
                                    value={paymentMethodId}
                                    onChange={(e) =>
                                        setPaymentMethodId(
                                            Number(e.target.value),
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#007bff] focus:outline-none"
                                >
                                    {paymentMethods.map((pm) => (
                                        <option key={pm.id} value={pm.id}>
                                            {pm.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-semibold text-slate-700">
                                    Metode Pengiriman *
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFulfillmentMethod('delivery')
                                        }
                                        className={cn(
                                            'flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition',
                                            fulfillmentMethod === 'delivery'
                                                ? 'border-[#007bff] bg-[#e8f2ff] text-[#007bff]'
                                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                                        )}
                                    >
                                        <Truck className="size-3.5" />
                                        <span>Dikirim</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFulfillmentMethod('pickup')
                                        }
                                        className={cn(
                                            'flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition',
                                            fulfillmentMethod === 'pickup'
                                                ? 'border-[#007bff] bg-[#e8f2ff] text-[#007bff]'
                                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                                        )}
                                    >
                                        <CheckCircle2 className="size-3.5" />
                                        <span>Ambil di Toko</span>
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-700">
                            Catatan (opsional)
                        </label>
                        <textarea
                            rows={2}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder={
                                mode === 'quote'
                                    ? 'Misal: Harga sudah termasuk laminasi doff & packing.'
                                    : 'Catatan tambahan untuk produksi / pengiriman.'
                            }
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                </div>

                <div className="mt-5 flex items-center justify-end gap-2">
                    <button
                        type="button"
                        disabled={submitting}
                        onClick={onClose}
                        className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                        Batal
                    </button>
                    <button
                        type="button"
                        disabled={submitting}
                        onClick={() => void handleSubmit()}
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-2xs transition disabled:opacity-60',
                            mode === 'quote'
                                ? 'bg-[#007bff] hover:bg-[#0069d9]'
                                : 'bg-emerald-600 hover:bg-emerald-700',
                        )}
                    >
                        {submitting && (
                            <Loader2 className="size-3.5 animate-spin" />
                        )}
                        <span>
                            {mode === 'quote'
                                ? 'Kirim Kartu Penawaran'
                                : 'Terbitkan Pesanan & Invoice'}
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
