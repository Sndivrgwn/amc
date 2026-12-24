export type ChatAttachment = {
    id: string;
    name: string;
    type: string;
    size: string;
    url?: string;
};

export type ChatMessageItem = {
    id: string;
    sender: 'partner' | 'ai' | 'admin' | 'system';
    senderLabel?: string;
    text: string;
    time: string;
    read?: boolean;
    attachment?: ChatAttachment;
};

export type RelatedOrderInfo = {
    id?: string;
    order_number: string;
    status: string;
    created_at: string;
    total_amount: number;
    href?: string;
    partner_name?: string | null;
    partner_username?: string | null;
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
