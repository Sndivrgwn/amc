export type ChatAttachment = {
    id: string;
    name: string;
    type: string;
    size: string;
    url?: string;
};

export type ChatOrderCardItem = {
    id: string;
    order_number: string;
    status: string;
    raw_status?: string;
    created_at: string;
    total_amount: number;
    tracking_number?: string | null;
    href: string;
};

export type ChatInvoiceCardItem = {
    id: string;
    invoice_number: string;
    status: string;
    status_label: string;
    total_amount: number;
    outstanding_amount: number;
    due_date: string;
    href: string;
};

export type ChatBookCardItem = {
    id: string;
    title: string;
    sku: string;
    price: number;
    available_qty: number;
    href: string;
};

export type ChatActionCardItem = {
    label: string;
    description: string;
    href: string;
    icon: string;
};

export type ChatOrderFormDefaults = {
    business_name: string;
    pic_name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    province: string;
    book_id?: string | null;
    book_sku?: string | null;
    title: string;
    paper_size: 'A4' | 'B5' | 'A5';
    cover_type: 'Softcover' | 'Hardcover';
    paper_type: string;
    color_mode: 'Hitam Putih' | 'Full Color';
    binding_type: 'Spiral' | 'Blok Lem';
    page_count?: number | string | null;
    quantity: number;
    attachment_url?: string | null;
    attachment_name?: string | null;
    notes: string;
};

export type ChatOrderFormCard = {
    type: 'order_form';
    form_id: string;
    mode: 'catalog' | 'custom';
    detected_from_file?: {
        title?: boolean;
        page_count?: boolean;
        paper_size?: boolean;
    };
    defaults: ChatOrderFormDefaults;
    submitted?: boolean;
};

export type ChatOrderSummaryCard = {
    type: 'order_summary';
    mode: 'catalog' | 'custom';
    business_name: string;
    pic_name: string;
    phone: string;
    email?: string | null;
    address: string;
    city: string;
    province: string;
    book_sku?: string | null;
    title: string;
    paper_size: 'A4' | 'B5' | 'A5';
    cover_type: 'Softcover' | 'Hardcover';
    paper_type: string;
    color_mode: 'Hitam Putih' | 'Full Color';
    binding_type: 'Spiral' | 'Blok Lem';
    page_count: number;
    quantity: number;
    notes?: string | null;
    attachment_url?: string | null;
    attachment_name?: string | null;
};

export type ChatPaymentMethodOption = {
    id: number;
    code: string;
    name: string;
};

export type ChatOrderQuoteCard = {
    type: 'order_quote';
    quote_id: string;
    status: 'pending' | 'approved' | 'ordered';
    mode: 'catalog' | 'custom';
    title: string;
    paper_size: 'A4' | 'B5' | 'A5';
    cover_type: 'Softcover' | 'Hardcover';
    paper_type: string;
    color_mode: 'Hitam Putih' | 'Full Color';
    binding_type: 'Spiral' | 'Blok Lem';
    page_count: number;
    quantity: number;
    unit_price: number;
    total_amount: number;
    estimated_days?: string | null;
    notes?: string | null;
    business_name?: string | null;
    pic_name?: string | null;
    phone?: string | null;
    address?: string | null;
    city?: string | null;
    province?: string | null;
    book_id?: string | null;
    book_sku?: string | null;
    attachment_url?: string | null;
    attachment_name?: string | null;
    sent_by_role?: string | null;
    order_number?: string | null;
};

export type ChatCard =
    | { type: 'orders'; items: ChatOrderCardItem[] }
    | { type: 'invoices'; items: ChatInvoiceCardItem[] }
    | {
          type: 'credit';
          limit: number;
          used: number;
          reserved: number;
          available: number;
          usage_percent: number;
          href: string;
      }
    | { type: 'books'; items: ChatBookCardItem[] }
    | { type: 'actions'; items: ChatActionCardItem[] }
    | ChatOrderFormCard
    | ChatOrderSummaryCard
    | ChatOrderQuoteCard;

export type ChatMessageItem = {
    id: string;
    session_id?: string;
    sender: 'partner' | 'ai' | 'admin' | 'system';
    senderLabel?: string | null;
    text: string;
    time: string;
    read?: boolean;
    created_at?: string;
    attachment?: ChatAttachment | null;
    cards?: ChatCard[];
    suggestHandoff?: boolean;
};

export type RelatedOrderInfo = {
    id?: string;
    order_number: string;
    status: string;
    created_at: string;
    total_amount: number;
    href?: string | null;
    partner_name?: string | null;
    partner_username?: string | null;
};

export type SerializedChatSession = {
    id: string;
    user_id?: string;
    partner_id?: string | null;
    title: string;
    group: 'HARI INI' | 'KEMARIN' | '7 HARI TERAKHIR' | 'LEBIH LAMA';
    status: 'active' | 'pending' | 'closed';
    mode: 'ai' | 'admin';
    lastTime: string;
    activeSince: string;
    dateLabel: string;
    partnerName: string;
    partnerUsername: string;
    unreadCount: number;
    fromAi: boolean;
    lastPreview: string;
    lastSentByAdmin: boolean;
    handoffNotice?: string | null;
    aiSummary?: string | null;
    handoffDismissed?: boolean;
    relatedOrder?: RelatedOrderInfo | null;
    messages: ChatMessageItem[];
};

export function formatRupiah(amount: number): string {
    return `Rp ${new Intl.NumberFormat('id-ID').format(Math.round(amount))}`;
}

export function formatCurrentTime(): string {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    return `${h}.${m}`;
}

export function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'PT';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
}
