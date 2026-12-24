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
    | { type: 'actions'; items: ChatActionCardItem[] };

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
