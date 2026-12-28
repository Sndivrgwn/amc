import { Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    BadgePercent,
    BarChart3,
    BookOpen,
    Building2,
    Check,
    CheckCircle2,
    Clock,
    CreditCard,
    FileText,
    Package,
    ReceiptText,
    ShoppingBag,
    ShoppingCart,
    Truck,
    Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import type { OrderFormSubmittedPayload } from '@/components/chat/chat-order-form-card';
import { ChatOrderFormCard } from '@/components/chat/chat-order-form-card';
import type {
    ChatCard,
    ChatOrderQuoteCard,
    ChatOrderSummaryCard,
} from '@/components/chat/chat-types';
import { formatRupiah } from '@/components/chat/chat-types';
import { cn } from '@/lib/utils';

type ChatCardRendererProps = {
    cards?: ChatCard[];
    canAddToCart?: boolean;
    sessionId?: string;
    isSessionClosed?: boolean;
    onOrderSubmitted?: (payload: OrderFormSubmittedPayload) => void;
    canApproveQuote?: boolean;
    onApproveQuote?: (quoteId: string) => void;
    approvingQuoteId?: string | null;
    onSendQuoteFromCard?: (source: ChatOrderSummaryCard | ChatOrderQuoteCard) => void;
    onCreateOrderFromCard?: (source: ChatOrderSummaryCard | ChatOrderQuoteCard) => void;
};

function orderStatusClass(raw?: string): string {
    switch (raw) {
        case 'delivered':
        case 'completed':
        case 'confirmed':
        case 'approved':
        case 'accepted':
            return 'bg-emerald-50 text-emerald-700';
        case 'cancelled':
            return 'bg-rose-50 text-rose-700';
        case 'shipped':
        case 'processing':
        case 'packed':
            return 'bg-[#eff6ff] text-[#007bff]';
        default:
            return 'bg-amber-50 text-amber-700';
    }
}

function invoiceStatusClass(status?: string): string {
    switch (status) {
        case 'paid':
            return 'bg-emerald-50 text-emerald-700';
        case 'overdue':
            return 'bg-rose-50 text-rose-700';
        case 'partial':
            return 'bg-[#eff6ff] text-[#007bff]';
        default:
            return 'bg-amber-50 text-amber-700';
    }
}

function ActionIcon({ name }: { name: string }) {
    switch (name) {
        case 'building':
            return <Building2 className="size-4" />;
        case 'cart':
            return <ShoppingCart className="size-4" />;
        case 'credit-card':
            return <CreditCard className="size-4" />;
        case 'wallet':
            return <Wallet className="size-4" />;
        case 'book':
            return <BookOpen className="size-4" />;
        case 'bag':
            return <ShoppingBag className="size-4" />;
        case 'chart':
            return <BarChart3 className="size-4" />;
        default:
            return <FileText className="size-4" />;
    }
}

export function ChatCardRenderer({
    cards,
    canAddToCart = false,
    sessionId,
    isSessionClosed = false,
    onOrderSubmitted,
    canApproveQuote = false,
    onApproveQuote,
    approvingQuoteId = null,
    onSendQuoteFromCard,
    onCreateOrderFromCard,
}: ChatCardRendererProps) {
    const [addedBookIds, setAddedBookIds] = useState<Record<string, boolean>>(
        {},
    );
    const [addingBookId, setAddingBookId] = useState<string | null>(null);

    if (!cards || cards.length === 0) {
        return null;
    }

    const handleAddToCart = (bookId: string, title: string) => {
        if (!canAddToCart || addingBookId) return;
        setAddingBookId(bookId);

        router.post(
            '/partner/keranjang/items',
            { book_id: bookId, qty: 1 },
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setAddedBookIds((prev) => ({ ...prev, [bookId]: true }));
                    toast.success(`"${title}" ditambahkan ke keranjang.`);
                },
                onError: () => {
                    toast.error('Gagal menambahkan buku ke keranjang.');
                },
                onFinish: () => {
                    setAddingBookId(null);
                },
            },
        );
    };

    return (
        <div className="mt-3 space-y-2.5">
            {cards.map((card, cardIdx) => {
                if (card.type === 'orders') {
                    return (
                        <div key={`orders-${cardIdx}`} className="space-y-2">
                            {card.items.map((order) => (
                                <div
                                    key={order.id}
                                    className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#007bff]">
                                                <Package className="size-3.5" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-slate-900">
                                                    {order.order_number}
                                                </div>
                                                <div className="text-[11px] text-slate-400">
                                                    {order.created_at}
                                                </div>
                                            </div>
                                        </div>
                                        <span
                                            className={cn(
                                                'rounded-full px-2 py-0.5 text-[10.5px] font-semibold',
                                                orderStatusClass(
                                                    order.raw_status,
                                                ),
                                            )}
                                        >
                                            {order.status}
                                        </span>
                                    </div>

                                    {order.tracking_number && (
                                        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-600">
                                            <Truck className="size-3.5 text-slate-400" />
                                            <span>
                                                Resi:{' '}
                                                <strong className="font-semibold text-slate-800">
                                                    {order.tracking_number}
                                                </strong>
                                            </span>
                                        </div>
                                    )}

                                    <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/70 pt-2">
                                        <span className="text-xs font-bold text-slate-900">
                                            {formatRupiah(order.total_amount)}
                                        </span>
                                        <Link
                                            href={order.href}
                                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#007bff] transition hover:border-[#007bff]/40 hover:bg-[#eff6ff]"
                                        >
                                            <span>Lihat Detail</span>
                                            <ArrowRight className="size-3" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    );
                }

                if (card.type === 'invoices') {
                    return (
                        <div key={`invoices-${cardIdx}`} className="space-y-2">
                            {card.items.map((inv) => (
                                <div
                                    key={inv.id}
                                    className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#007bff]">
                                                <FileText className="size-3.5" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-slate-900">
                                                    {inv.invoice_number}
                                                </div>
                                                <div className="text-[11px] text-slate-400">
                                                    Jatuh tempo: {inv.due_date}
                                                </div>
                                            </div>
                                        </div>
                                        <span
                                            className={cn(
                                                'rounded-full px-2 py-0.5 text-[10.5px] font-semibold',
                                                invoiceStatusClass(inv.status),
                                            )}
                                        >
                                            {inv.status_label}
                                        </span>
                                    </div>

                                    <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/70 pt-2">
                                        <div>
                                            <div className="text-[10px] text-slate-400">
                                                Sisa tagihan
                                            </div>
                                            <div className="text-xs font-bold text-slate-900">
                                                {formatRupiah(
                                                    inv.outstanding_amount,
                                                )}
                                            </div>
                                        </div>
                                        <Link
                                            href={inv.href}
                                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#007bff] transition hover:border-[#007bff]/40 hover:bg-[#eff6ff]"
                                        >
                                            <span>Lihat Invoice</span>
                                            <ArrowRight className="size-3" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    );
                }

                if (card.type === 'credit') {
                    return (
                        <div
                            key={`credit-${cardIdx}`}
                            className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#007bff]">
                                        <Wallet className="size-3.5" />
                                    </div>
                                    <span className="text-xs font-bold text-slate-900">
                                        Ringkasan Kredit Partner
                                    </span>
                                </div>
                                <span className="text-[11px] font-semibold text-[#007bff]">
                                    {card.usage_percent}% terpakai
                                </span>
                            </div>

                            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                                <div
                                    className="h-full rounded-full bg-[#007bff] transition-all"
                                    style={{ width: `${card.usage_percent}%` }}
                                />
                            </div>

                            <div className="mt-3 grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-3">
                                <div>
                                    <div className="text-slate-400">Limit</div>
                                    <div className="font-bold text-slate-800">
                                        {formatRupiah(card.limit)}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-slate-400">
                                        Terpakai
                                    </div>
                                    <div className="font-bold text-slate-800">
                                        {formatRupiah(
                                            card.used + card.reserved,
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-slate-400">
                                        Tersedia
                                    </div>
                                    <div className="font-bold text-emerald-700">
                                        {formatRupiah(card.available)}
                                    </div>
                                </div>
                            </div>

                            <Link
                                href={card.href}
                                className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                <span>Buka Menu Kredit</span>
                                <ArrowRight className="size-3" />
                            </Link>
                        </div>
                    );
                }

                if (card.type === 'books') {
                    return (
                        <div key={`books-${cardIdx}`} className="space-y-2">
                            {card.items.map((book) => {
                                const inStock = book.available_qty > 0;
                                const isAdded = Boolean(addedBookIds[book.id]);
                                const isAdding = addingBookId === book.id;

                                return (
                                    <div
                                        key={book.id}
                                        className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3"
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <div className="line-clamp-2 text-xs font-bold text-slate-900">
                                                    {book.title}
                                                </div>
                                                <div className="mt-0.5 text-[11px] text-slate-400">
                                                    SKU: {book.sku}
                                                </div>
                                            </div>
                                            <span
                                                className={cn(
                                                    'shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold',
                                                    inStock
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'bg-rose-50 text-rose-700',
                                                )}
                                            >
                                                {inStock
                                                    ? `Stok ${book.available_qty}`
                                                    : 'Habis'}
                                            </span>
                                        </div>

                                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2">
                                            <span className="text-xs font-bold text-slate-900">
                                                {formatRupiah(book.price)}
                                            </span>
                                            <div className="flex items-center gap-1.5">
                                                <Link
                                                    href={book.href}
                                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50"
                                                >
                                                    <span>Detail</span>
                                                </Link>
                                                {canAddToCart && inStock && (
                                                    <button
                                                        type="button"
                                                        disabled={isAdding}
                                                        onClick={() =>
                                                            handleAddToCart(
                                                                book.id,
                                                                book.title,
                                                            )
                                                        }
                                                        className={cn(
                                                            'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition',
                                                            isAdded
                                                                ? 'bg-emerald-600 text-white'
                                                                : 'bg-[#007bff] text-white hover:bg-[#0069d9]',
                                                            isAdding &&
                                                                'opacity-60',
                                                        )}
                                                    >
                                                        {isAdded ? (
                                                            <>
                                                                <Check className="size-3" />
                                                                <span>
                                                                    Masuk
                                                                    Keranjang
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <ShoppingCart className="size-3" />
                                                                <span>
                                                                    + Keranjang
                                                                </span>
                                                            </>
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    );
                }

                if (card.type === 'actions') {
                    return (
                        <div key={`actions-${cardIdx}`} className="space-y-1.5">
                            {card.items.map((action) => (
                                <Link
                                    key={action.href}
                                    href={action.href}
                                    className="flex items-center justify-between gap-2.5 rounded-xl border border-slate-200/90 bg-slate-50/70 px-3 py-2.5 transition hover:border-[#007bff]/40 hover:bg-[#eff6ff]/60"
                                >
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#007bff]">
                                            <ActionIcon name={action.icon} />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="truncate text-xs font-bold text-slate-900">
                                                {action.label}
                                            </div>
                                            <div className="truncate text-[11px] text-slate-500">
                                                {action.description}
                                            </div>
                                        </div>
                                    </div>
                                    <ArrowRight className="size-3.5 shrink-0 text-[#007bff]" />
                                </Link>
                            ))}
                        </div>
                    );
                }

                if (card.type === 'order_form') {
                    return (
                        <ChatOrderFormCard
                            key={`order-form-${card.form_id || cardIdx}`}
                            card={card}
                            sessionId={sessionId}
                            isSessionClosed={isSessionClosed}
                            onSubmitted={onOrderSubmitted}
                        />
                    );
                }

                if (card.type === 'order_summary') {
                    return (
                        <div
                            key={`order-summary-${cardIdx}`}
                            className="rounded-xl border border-slate-200/90 bg-white p-3 text-slate-800 shadow-2xs"
                        >
                            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                                <div className="flex items-center gap-2">
                                    <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#007bff]">
                                        <BookOpen className="size-3.5" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-slate-900">
                                            {card.title}
                                        </div>
                                        <div className="text-[10.5px] text-slate-500">
                                            {card.business_name} ·{' '}
                                            {card.pic_name} ({card.phone})
                                        </div>
                                    </div>
                                </div>
                                <span className="shrink-0 rounded-full bg-[#eff6ff] px-2 py-0.5 text-[10px] font-semibold text-[#007bff]">
                                    {card.mode === 'catalog'
                                        ? 'Katalog'
                                        : 'Custom'}
                                </span>
                            </div>

                            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
                                <div>
                                    <span className="text-slate-400">
                                        Ukuran:
                                    </span>{' '}
                                    <strong className="text-slate-800">
                                        {card.paper_size}
                                    </strong>
                                </div>
                                <div>
                                    <span className="text-slate-400">
                                        Cover:
                                    </span>{' '}
                                    <strong className="text-slate-800">
                                        {card.cover_type}
                                    </strong>
                                </div>
                                <div>
                                    <span className="text-slate-400">
                                        Kertas:
                                    </span>{' '}
                                    <strong className="text-slate-800">
                                        {card.paper_type}
                                    </strong>
                                </div>
                                <div>
                                    <span className="text-slate-400">
                                        Color:
                                    </span>{' '}
                                    <strong className="text-slate-800">
                                        {card.color_mode}
                                    </strong>
                                </div>
                                <div>
                                    <span className="text-slate-400">
                                        Jilid:
                                    </span>{' '}
                                    <strong className="text-slate-800">
                                        {card.binding_type}
                                    </strong>
                                </div>
                                <div>
                                    <span className="text-slate-400">
                                        Halaman:
                                    </span>{' '}
                                    <strong className="text-slate-800">
                                        {card.page_count} hal
                                    </strong>
                                </div>
                                <div className="col-span-2">
                                    <span className="text-slate-400">
                                        Quantity:
                                    </span>{' '}
                                    <strong className="text-slate-900">
                                        {card.quantity} eksemplar
                                    </strong>
                                </div>
                                <div className="col-span-2 text-[10.5px] text-slate-500">
                                    Alamat: {card.address}, {card.city},{' '}
                                    {card.province}
                                </div>
                                {card.notes && (
                                    <div className="col-span-2 rounded-lg bg-slate-50 px-2 py-1 text-[10.5px] text-slate-600">
                                        Catatan: {card.notes}
                                    </div>
                                )}
                            </div>

                            {!isSessionClosed &&
                                (onSendQuoteFromCard ||
                                    onCreateOrderFromCard) && (
                                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5">
                                        {onSendQuoteFromCard && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onSendQuoteFromCard(card)
                                                }
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#bfdbfe] bg-[#eff6ff] px-2.5 py-1.5 text-[11px] font-semibold text-[#007bff] transition hover:bg-[#dbeafe]"
                                            >
                                                <BadgePercent className="size-3.5" />
                                                <span>Kirim Penawaran</span>
                                            </button>
                                        )}
                                        {onCreateOrderFromCard && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onCreateOrderFromCard(card)
                                                }
                                                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-emerald-700"
                                            >
                                                <ReceiptText className="size-3.5" />
                                                <span>
                                                    Buat Pesanan & Invoice
                                                </span>
                                            </button>
                                        )}
                                    </div>
                                )}
                        </div>
                    );
                }

                if (card.type === 'order_quote') {
                    const statusBadge =
                        card.status === 'ordered'
                            ? {
                                  label: card.order_number
                                      ? `Pesanan ${card.order_number}`
                                      : 'Pesanan Dibuat',
                                  cls: 'bg-[#eff6ff] text-[#007bff]',
                              }
                            : card.status === 'approved'
                              ? {
                                    label: 'Disetujui Partner',
                                    cls: 'bg-emerald-50 text-emerald-700',
                                }
                              : {
                                    label: 'Menunggu Konfirmasi',
                                    cls: 'bg-amber-50 text-amber-700',
                                };

                    return (
                        <div
                            key={`order-quote-${card.quote_id || cardIdx}`}
                            className="rounded-xl border border-[#bfdbfe] bg-white p-3.5 text-slate-800 shadow-2xs"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                                <div className="flex items-center gap-2">
                                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[#007bff]">
                                        <BadgePercent className="size-4" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-slate-900">
                                            Penawaran Harga
                                        </div>
                                        <div className="text-[10.5px] text-slate-500">
                                            {card.sent_by_role
                                                ? `Dikirim oleh ${card.sent_by_role}`
                                                : 'Penawaran resmi'}
                                        </div>
                                    </div>
                                </div>
                                <span
                                    className={cn(
                                        'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                                        statusBadge.cls,
                                    )}
                                >
                                    {statusBadge.label}
                                </span>
                            </div>

                            <div className="mt-2.5">
                                <div className="text-xs font-bold text-slate-900">
                                    {card.title}
                                </div>
                                <div className="mt-1.5 flex flex-wrap gap-1 text-[10.5px] text-slate-600">
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5">
                                        {card.paper_size}
                                    </span>
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5">
                                        {card.cover_type}
                                    </span>
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5">
                                        {card.paper_type}
                                    </span>
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5">
                                        {card.color_mode}
                                    </span>
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5">
                                        {card.binding_type}
                                    </span>
                                    <span className="rounded bg-slate-100 px-1.5 py-0.5">
                                        {card.page_count} hal
                                    </span>
                                </div>
                            </div>

                            <div className="mt-3 rounded-lg bg-slate-50 p-2.5 text-[11px]">
                                <div className="flex items-center justify-between text-slate-600">
                                    <span>
                                        {card.quantity} eks ×{' '}
                                        {formatRupiah(card.unit_price)}
                                    </span>
                                    <span className="text-sm font-bold text-slate-900">
                                        {formatRupiah(card.total_amount)}
                                    </span>
                                </div>
                                {card.estimated_days && (
                                    <div className="mt-1 flex items-center gap-1 text-[10.5px] text-slate-500">
                                        <Clock className="size-3 text-slate-400" />
                                        <span>
                                            Estimasi: {card.estimated_days}
                                        </span>
                                    </div>
                                )}
                                {card.notes && (
                                    <div className="mt-1 text-[10.5px] text-slate-600">
                                        Catatan: {card.notes}
                                    </div>
                                )}
                            </div>

                            {!isSessionClosed &&
                                canApproveQuote &&
                                card.status === 'pending' &&
                                onApproveQuote && (
                                    <div className="mt-3">
                                        <button
                                            type="button"
                                            disabled={
                                                approvingQuoteId ===
                                                card.quote_id
                                            }
                                            onClick={() =>
                                                onApproveQuote(card.quote_id)
                                            }
                                            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                                        >
                                            <CheckCircle2 className="size-3.5" />
                                            <span>
                                                {approvingQuoteId ===
                                                card.quote_id
                                                    ? 'Menyetujui...'
                                                    : 'Setujui Penawaran'}
                                            </span>
                                        </button>
                                    </div>
                                )}

                            {!isSessionClosed &&
                                onCreateOrderFromCard &&
                                card.status !== 'ordered' && (
                                    <div className="mt-3">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onCreateOrderFromCard(card)
                                            }
                                            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                                        >
                                            <ReceiptText className="size-3.5" />
                                            <span>
                                                Buat Pesanan & Terbitkan Invoice
                                            </span>
                                        </button>
                                    </div>
                                )}
                        </div>
                    );
                }

                return null;
            })}
        </div>
    );
}
