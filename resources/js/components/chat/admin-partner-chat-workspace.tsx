import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCheck,
    CheckCircle2,
    Clock,
    History,
    Loader2,
    MoreVertical,
    PanelLeft,
    PanelRight,
    Paperclip,
    Plus,
    Search,
    Sparkles,
    X,
} from 'lucide-react';
import type { ChangeEvent, FormEvent } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { ChatCardRenderer } from '@/components/chat/chat-card-renderer';
import { ChatRevealWrapper } from '@/components/chat/chat-reveal-wrapper';
import type {
    StaffOrderActionResult,
    StaffOrderActionSource,
} from '@/components/chat/staff-order-action-modal';
import { StaffOrderActionModal } from '@/components/chat/staff-order-action-modal';
import type {
    ChatAttachment,
    ChatMessageItem,
    ChatPaymentMethodOption,
    SerializedChatSession,
} from '@/components/chat/chat-types';
import { formatRupiah, getInitials } from '@/components/chat/chat-types';
import { chatRequest, getEcho } from '@/lib/echo';
import { cn } from '@/lib/utils';

type PartnerOption = {
    id: string;
    user_id?: string;
    business_name: string;
    username: string;
};

export type AdminChatWorkspaceProps = {
    portalBase: 'admin' | 'warehouse';
    initialSessions: SerializedChatSession[];
    partners?: PartnerOption[];
    paymentMethods?: ChatPaymentMethodOption[];
};

const ADMIN_QUICK_REPLIES = [
    'Pesanan sedang diproses',
    'Kirim resi pengiriman',
    'Minta bukti pembayaran',
];

const AVATAR_STYLES = [
    'bg-[#dbeafe] text-[#1d4ed8]',
    'bg-emerald-100 text-emerald-700',
    'bg-amber-100 text-amber-700',
    'bg-purple-100 text-purple-700',
    'bg-rose-100 text-rose-700',
    'bg-cyan-100 text-cyan-700',
    'bg-sky-100 text-sky-700',
    'bg-teal-100 text-teal-700',
];

function avatarStyleFor(key: string): string {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
        hash = (hash * 31 + key.charCodeAt(i)) % AVATAR_STYLES.length;
    }
    return AVATAR_STYLES[Math.abs(hash) % AVATAR_STYLES.length];
}

export function AdminPartnerChatWorkspace({
    portalBase,
    initialSessions,
    partners = [],
    paymentMethods = [],
}: AdminChatWorkspaceProps) {
    const apiBase = `/${portalBase}/chat`;

    const [threads, setThreads] =
        useState<SerializedChatSession[]>(initialSessions);
    const [activeId, setActiveId] = useState<string>(
        initialSessions[0]?.id ?? '',
    );
    const [search, setSearch] = useState('');
    const [filterTab, setFilterTab] = useState<'all' | 'unread' | 'ai'>('all');
    const [draft, setDraft] = useState('');
    const [pendingFile, setPendingFile] = useState<File | null>(null);
    const [sending, setSending] = useState(false);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [showNewModal, setShowNewModal] = useState(false);
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [showListDrawer, setShowListDrawer] = useState(false);
    const [showDetailDrawer, setShowDetailDrawer] = useState(false);
    const [orderModal, setOrderModal] = useState<{
        mode: 'quote' | 'order';
        source: StaffOrderActionSource;
    } | null>(null);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const activeIdRef = useRef(activeId);
    const notifyRef = useRef(notificationsEnabled);

    useEffect(() => {
        activeIdRef.current = activeId;
    }, [activeId]);

    useEffect(() => {
        notifyRef.current = notificationsEnabled;
    }, [notificationsEnabled]);

    const partnerKeyFor = (t: SerializedChatSession): string =>
        t.partner_id || t.user_id || t.partnerName;

    const activeThread = useMemo(
        () => threads.find((t) => t.id === activeId) ?? threads[0],
        [threads, activeId],
    );

    const activePartnerKey = activeThread ? partnerKeyFor(activeThread) : '';

    // All historical & active sessions for the currently selected partner
    const activePartnerSessions = useMemo(() => {
        if (!activePartnerKey) return [];
        return threads.filter((t) => partnerKeyFor(t) === activePartnerKey);
    }, [threads, activePartnerKey]);

    // Group left sidebar strictly by unique Partner (1 row per partner!)
    const groupedPartners = useMemo(() => {
        const map = new Map<
            string,
            {
                key: string;
                latest: SerializedChatSession;
                sessions: SerializedChatSession[];
                totalUnread: number;
                hasFromAi: boolean;
            }
        >();

        for (const t of threads) {
            const key = partnerKeyFor(t);
            const existing = map.get(key);
            if (!existing) {
                map.set(key, {
                    key,
                    latest: t,
                    sessions: [t],
                    totalUnread: t.unreadCount,
                    hasFromAi: t.fromAi,
                });
            } else {
                existing.sessions.push(t);
                existing.totalUnread += t.unreadCount;
                existing.hasFromAi = existing.hasFromAi || t.fromAi;
                // Prefer showing an active/pending session as the primary row if latest was closed
                if (
                    existing.latest.status === 'closed' &&
                    t.status !== 'closed'
                ) {
                    existing.latest = t;
                }
            }
        }

        const q = search.trim().toLowerCase();
        return Array.from(map.values()).filter((group) => {
            if (filterTab === 'unread' && group.totalUnread === 0) return false;
            if (filterTab === 'ai' && !group.hasFromAi) return false;
            if (!q) return true;
            return (
                group.latest.partnerName.toLowerCase().includes(q) ||
                group.latest.lastPreview.toLowerCase().includes(q) ||
                group.latest.title.toLowerCase().includes(q)
            );
        });
    }, [threads, search, filterTab]);

    const threadAttachments = useMemo(() => {
        if (!activeThread) return [];
        return activeThread.messages
            .map((m) => m.attachment)
            .filter((att): att is ChatAttachment => Boolean(att));
    }, [activeThread]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeThread?.messages.length, activeId]);

    // Mark active thread as read when opened
    useEffect(() => {
        if (!activeThread || activeThread.unreadCount === 0) return;
        const id = activeThread.id;
        setThreads((prev) =>
            prev.map((t) => (t.id === id ? { ...t, unreadCount: 0 } : t)),
        );
        void chatRequest(`${apiBase}/sessions/${id}/read`, {
            method: 'POST',
        }).catch(() => undefined);
    }, [activeThread?.id, activeThread?.unreadCount, apiBase]);

    // Subscribe to Pusher realtime inbox channel
    useEffect(() => {
        const echo = getEcho();
        if (!echo) return;

        const channel = echo.private('admin.chat.inbox');

        channel.listen(
            '.chat.message.sent',
            (event: {
                session_id: string;
                message: ChatMessageItem;
                session_meta?: Partial<SerializedChatSession>;
            }) => {
                setThreads((prev) => {
                    const idx = prev.findIndex(
                        (t) => t.id === event.session_id,
                    );
                    if (idx === -1) return prev;

                    const target = prev[idx];
                    const exists = target.messages.some(
                        (m) => m.id === event.message.id,
                    );
                    const nextMessages = exists
                        ? target.messages
                        : [...target.messages, event.message];

                    const isViewing = activeIdRef.current === event.session_id;
                    const isPartnerMsg = event.message.sender === 'partner';

                    const updated: SerializedChatSession = {
                        ...target,
                        ...(event.session_meta ?? {}),
                        lastTime: event.message.time,
                        lastPreview: event.message.text,
                        lastSentByAdmin: event.message.sender === 'admin',
                        unreadCount:
                            !isViewing && isPartnerMsg
                                ? target.unreadCount + 1
                                : target.unreadCount,
                        messages: nextMessages,
                    };

                    const rest = prev.filter((t) => t.id !== event.session_id);
                    return [updated, ...rest];
                });

                if (event.message.sender === 'partner') {
                    if (activeIdRef.current === event.session_id) {
                        void chatRequest(
                            `${apiBase}/sessions/${event.session_id}/read`,
                            { method: 'POST' },
                        ).catch(() => undefined);
                    }
                    if (notifyRef.current) {
                        toast.info(`Pesan baru partner: ${event.message.text}`);
                    }
                }
            },
        );

        channel.listen(
            '.chat.session.updated',
            (event: {
                session_id: string;
                action?: string;
                status?: 'active' | 'pending' | 'closed';
                mode?: 'ai' | 'admin';
                handoffNotice?: string;
                aiSummary?: string;
                read_by?: 'admin' | 'partner';
                session?: SerializedChatSession;
            }) => {
                setThreads((prev) => {
                    const exists = prev.some((t) => t.id === event.session_id);

                    if (!exists && event.session) {
                        return [event.session, ...prev];
                    }

                    return prev.map((t) => {
                        if (t.id !== event.session_id) return t;
                        return {
                            ...t,
                            status: event.status ?? t.status,
                            mode: event.mode ?? t.mode,
                            fromAi:
                                event.action === 'handoff' ? true : t.fromAi,
                            handoffNotice:
                                event.handoffNotice ?? t.handoffNotice,
                            aiSummary: event.aiSummary ?? t.aiSummary,
                            messages:
                                event.read_by === 'partner'
                                    ? t.messages.map((m) =>
                                          m.sender === 'admin'
                                              ? { ...m, read: true }
                                              : m,
                                      )
                                    : t.messages,
                        };
                    });
                });

                if (event.action === 'handoff' && notifyRef.current) {
                    toast.info(
                        'Partner meminta terhubung langsung dengan Admin.',
                    );
                }
            },
        );

        return () => {
            echo.leave('admin.chat.inbox');
        };
    }, [apiBase]);

    const handleSelectThread = (id: string) => {
        setActiveId(id);
        setShowListDrawer(false);
    };

    const handleStartThreadWithPartner = async (partner: PartnerOption) => {
        try {
            const data = await chatRequest<{ session: SerializedChatSession }>(
                `${apiBase}/sessions`,
                {
                    method: 'POST',
                    body: { partner_id: partner.id },
                },
            );

            setThreads((prev) => [
                data.session,
                ...prev.filter((t) => t.id !== data.session.id),
            ]);
            setActiveId(data.session.id);
            setShowNewModal(false);
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : 'Gagal memulai percakapan.',
            );
        }
    };

    const handleMarkAllRead = async () => {
        setThreads((prev) => prev.map((t) => ({ ...t, unreadCount: 0 })));
        try {
            await chatRequest(`${apiBase}/read-all`, { method: 'POST' });
            toast.success('Semua pesan ditandai sudah dibaca.');
        } catch {
            // Ignore
        }
    };

    const handleStaffOrderActionSuccess = (result: StaffOrderActionResult) => {
        if (!activeThread) return;
        const targetId = activeThread.id;

        setThreads((prev) =>
            prev.map((t) => {
                if (t.id !== targetId) return t;

                let updatedMessages = t.messages;
                if (result.action === 'order' && result.quote_id) {
                    updatedMessages = updatedMessages.map((m) => {
                        if (!m.cards || m.cards.length === 0) return m;
                        return {
                            ...m,
                            cards: m.cards.map((c) =>
                                c.type === 'order_quote' &&
                                c.quote_id === result.quote_id
                                    ? {
                                          ...c,
                                          status: 'ordered' as const,
                                          order_number:
                                              result.order_number ??
                                              c.order_number,
                                      }
                                    : c,
                            ),
                        };
                    });
                }

                const appended = updatedMessages.some(
                    (m) => m.id === result.message.id,
                )
                    ? updatedMessages
                    : [...updatedMessages, result.message];

                return {
                    ...t,
                    mode: 'admin',
                    status: 'active',
                    lastTime:
                        (result.session_meta.lastTime as string) ?? t.lastTime,
                    lastPreview:
                        (result.session_meta.lastPreview as string) ??
                        t.lastPreview,
                    lastSentByAdmin: true,
                    relatedOrder:
                        (result.session_meta
                            .relatedOrder as SerializedChatSession['relatedOrder']) ??
                        t.relatedOrder,
                    messages: appended,
                };
            }),
        );
    };

    const handleMarkResolved = async () => {
        if (!activeThread) return;
        try {
            const data = await chatRequest<{
                status: 'closed';
                system_message: ChatMessageItem;
            }>(`${apiBase}/sessions/${activeThread.id}/close`, {
                method: 'PATCH',
            });
            setThreads((prev) =>
                prev.map((t) => {
                    if (t.id !== activeThread.id) return t;
                    const exists = t.messages.some(
                        (m) => m.id === data.system_message.id,
                    );
                    return {
                        ...t,
                        status: 'closed',
                        messages: exists
                            ? t.messages
                            : [...t.messages, data.system_message],
                    };
                }),
            );
            toast.success('Sesi chat partner ditandai selesai.');
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : 'Gagal menyelesaikan sesi.',
            );
        }
    };

    const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Ukuran file maksimal 5 MB.');
            e.target.value = '';
            return;
        }
        setPendingFile(file);
        e.target.value = '';
    };

    const sendMessage = async (content: string) => {
        const trimmed = content.trim();
        if (
            (!trimmed && !pendingFile) ||
            !activeThread ||
            activeThread.status === 'closed' ||
            sending
        ) {
            return;
        }

        setSending(true);
        const sessionId = activeThread.id;

        try {
            const formData = new FormData();
            if (trimmed) formData.append('message_text', trimmed);
            if (pendingFile) formData.append('attachment', pendingFile);

            const data = await chatRequest<{
                message: ChatMessageItem;
                session_meta?: Partial<SerializedChatSession>;
            }>(`${apiBase}/sessions/${sessionId}/messages`, {
                method: 'POST',
                body: formData,
            });

            setThreads((prev) =>
                prev.map((t) => {
                    if (t.id !== sessionId) return t;
                    const exists = t.messages.some(
                        (m) => m.id === data.message.id,
                    );
                    return {
                        ...t,
                        ...(data.session_meta ?? {}),
                        status: 'active',
                        lastPreview: data.message.text,
                        lastTime: data.message.time,
                        lastSentByAdmin: true,
                        unreadCount: 0,
                        messages: exists
                            ? t.messages
                            : [...t.messages, data.message],
                    };
                }),
            );

            setDraft('');
            setPendingFile(null);
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : 'Gagal mengirim pesan.',
            );
        } finally {
            setSending(false);
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        void sendMessage(draft);
    };

    const renderPartnerList = () => (
        <div className="flex h-full flex-col bg-white">
            <div className="space-y-3 border-b border-slate-200/80 p-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">Chat</h2>
                    <div className="flex items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => setShowNewModal(true)}
                            title="Mulai chat dengan partner"
                            className="flex size-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200/80 hover:text-slate-900"
                        >
                            <Plus className="size-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => void handleMarkAllRead()}
                            title="Tandai semua dibaca"
                            className="flex size-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200/80 hover:text-slate-900"
                        >
                            <MoreVertical className="size-4" />
                        </button>
                    </div>
                </div>

                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari partner..."
                        className="w-full rounded-xl border border-slate-200/80 bg-slate-100/70 py-2 pr-3 pl-9 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#007bff] focus:bg-white focus:outline-none"
                    />
                </div>

                <div className="flex items-center gap-1.5">
                    {(
                        [
                            { id: 'all', label: 'Semua' },
                            { id: 'unread', label: 'Belum dibaca' },
                            { id: 'ai', label: 'Dari AI' },
                        ] as const
                    ).map((tab) => {
                        const active = filterTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setFilterTab(tab.id)}
                                className={cn(
                                    'rounded-full px-3 py-1 text-xs font-medium transition',
                                    active
                                        ? 'bg-[#e8f2ff] font-semibold text-[#007bff]'
                                        : 'border border-slate-200/90 bg-white text-slate-600 hover:bg-slate-50',
                                )}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="flex-1 divide-y divide-slate-100 overflow-y-auto p-2">
                {groupedPartners.map((group) => {
                    const thread = group.latest;
                    const selected = group.key === activePartnerKey;
                    return (
                        <button
                            key={group.key}
                            type="button"
                            onClick={() => handleSelectThread(thread.id)}
                            className={cn(
                                'flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition',
                                selected ? 'bg-[#e8f2ff]' : 'hover:bg-slate-50',
                            )}
                        >
                            <div
                                className={cn(
                                    'flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                                    avatarStyleFor(thread.partnerName),
                                )}
                            >
                                {getInitials(thread.partnerName)}
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="truncate text-[13px] font-bold text-slate-900">
                                        {thread.partnerName}
                                    </span>
                                    <span
                                        className={cn(
                                            'shrink-0 text-[11px]',
                                            group.totalUnread > 0
                                                ? 'font-semibold text-[#007bff]'
                                                : 'text-slate-400',
                                        )}
                                    >
                                        {thread.lastTime}
                                    </span>
                                </div>

                                <div className="mt-0.5 flex items-center justify-between gap-2">
                                    <p className="line-clamp-2 flex items-start gap-1 text-xs text-slate-500">
                                        {thread.lastSentByAdmin && (
                                            <CheckCheck className="mt-0.5 size-3.5 shrink-0 text-[#007bff]" />
                                        )}
                                        <span className="line-clamp-2">
                                            {thread.lastPreview}
                                        </span>
                                    </p>

                                    {group.totalUnread > 0 && (
                                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#007bff] text-[10.5px] font-bold text-white">
                                            {group.totalUnread}
                                        </span>
                                    )}
                                </div>

                                <div className="mt-1 flex items-center gap-2 text-[10.5px]">
                                    {thread.status === 'pending' ? (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-700">
                                            <Clock className="size-2.5" />
                                            Pending (AI)
                                        </span>
                                    ) : thread.status === 'closed' ? (
                                        <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-500">
                                            Selesai
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                                            <span className="size-1.5 rounded-full bg-emerald-500" />
                                            Aktif
                                        </span>
                                    )}
                                    {group.sessions.length > 1 && (
                                        <span className="text-slate-400">
                                            · {group.sessions.length} sesi
                                        </span>
                                    )}
                                </div>
                            </div>
                        </button>
                    );
                })}

                {groupedPartners.length === 0 && (
                    <div className="px-4 py-10 text-center text-xs text-slate-400">
                        Belum ada percakapan partner. Klik tombol + di atas
                        untuk memulai.
                    </div>
                )}
            </div>
        </div>
    );

    const renderDetailPanel = () => {
        if (!activeThread) return null;
        return (
            <div className="flex h-full flex-col overflow-y-auto bg-white p-5">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    Detail Sesi
                </div>

                <div className="mt-4 flex items-center gap-3">
                    <div
                        className={cn(
                            'flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                            avatarStyleFor(activeThread.partnerName),
                        )}
                    >
                        {getInitials(activeThread.partnerName)}
                    </div>
                    <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-slate-900">
                            {activeThread.partnerName}
                        </div>
                        <div className="truncate text-xs text-slate-500">
                            Partner · {activeThread.partnerUsername}
                        </div>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => setShowHistoryModal(true)}
                    className="mt-4 flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#007bff]/40 hover:bg-[#eff6ff] hover:text-[#007bff]"
                >
                    <span className="flex items-center gap-2">
                        <History className="size-3.5" />
                        <span>Lihat Riwayat Chat</span>
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-slate-600 shadow-2xs">
                        {activePartnerSessions.length}
                    </span>
                </button>

                {activeThread.relatedOrder && (
                    <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                        <div className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            Pesanan Terkait
                        </div>
                        <div className="mt-1.5 text-sm font-bold text-slate-900">
                            {activeThread.relatedOrder.order_number}
                        </div>
                        <div className="mt-2">
                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                {activeThread.relatedOrder.status}
                            </span>
                        </div>

                        <div className="mt-3.5 space-y-2 text-xs">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-slate-500">Dibuat</span>
                                <span className="font-semibold text-slate-800">
                                    {activeThread.relatedOrder.created_at}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-slate-500">
                                    Total order
                                </span>
                                <span className="font-bold text-slate-900">
                                    {formatRupiah(
                                        activeThread.relatedOrder.total_amount,
                                    )}
                                </span>
                            </div>
                        </div>

                        <Link
                            href={
                                activeThread.relatedOrder.href ??
                                (portalBase === 'admin'
                                    ? '/admin/partner-orders'
                                    : '/warehouse/cetak-resi')
                            }
                            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
                        >
                            <span>Lihat Detail</span>
                            <ArrowRight className="size-3.5" />
                        </Link>
                    </div>
                )}

                <div className="mt-6">
                    <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                        File &amp; Lampiran
                    </div>
                    <div className="mt-3 space-y-2.5">
                        {threadAttachments.length === 0 ? (
                            <p className="text-xs text-slate-400">
                                Belum ada lampiran pada sesi ini.
                            </p>
                        ) : (
                            threadAttachments.map((att) => (
                                <a
                                    key={att.id}
                                    href={att.url || '#'}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3 text-left transition hover:border-slate-300 hover:bg-slate-50"
                                >
                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[10px] font-bold text-[#007bff]">
                                        {att.type}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="truncate text-xs font-semibold text-slate-900">
                                            {att.name}
                                        </div>
                                        <div className="mt-0.5 text-[11px] text-slate-400">
                                            {att.type} · {att.size}
                                        </div>
                                    </div>
                                </a>
                            ))
                        )}
                    </div>
                </div>

                <div className="mt-6">
                    <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                        Pengaturan
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-800">
                            Notifikasi pesan baru
                        </span>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={notificationsEnabled}
                            onClick={() =>
                                setNotificationsEnabled((prev) => !prev)
                            }
                            className={cn(
                                'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200',
                                notificationsEnabled
                                    ? 'bg-[#007bff]'
                                    : 'bg-slate-200',
                            )}
                        >
                            <span
                                className={cn(
                                    'pointer-events-none inline-block size-5 translate-y-0.5 rounded-full bg-white shadow-xs transition-transform duration-200',
                                    notificationsEnabled
                                        ? 'translate-x-5.5'
                                        : 'translate-x-0.5',
                                )}
                            />
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            <Head title="Chat Partner" />

            <ChatRevealWrapper>
                <div className="flex h-[calc(100dvh-5.5rem)] min-h-[460px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:h-[calc(100dvh-7rem)] sm:min-h-[580px]">
                    {showListDrawer && (
                        <div
                            className="fixed inset-0 z-50 flex bg-slate-900/40 backdrop-blur-[1px] md:hidden"
                            onClick={() => setShowListDrawer(false)}
                        >
                            <div
                                className="h-full w-80 max-w-[85vw] bg-white shadow-xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {renderPartnerList()}
                            </div>
                        </div>
                    )}

                    {showDetailDrawer && (
                        <div
                            className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px] xl:hidden"
                            onClick={() => setShowDetailDrawer(false)}
                        >
                            <div
                                className="h-full w-80 max-w-[85vw] bg-white shadow-xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {renderDetailPanel()}
                            </div>
                        </div>
                    )}

                    <aside className="hidden w-[276px] shrink-0 border-r border-slate-200/80 md:block xl:w-[296px]">
                        {renderPartnerList()}
                    </aside>

                    <section className="flex min-w-0 flex-1 flex-col bg-[#f8fafc]">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3.5">
                            <div className="flex min-w-0 items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => setShowListDrawer(true)}
                                    className="flex size-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 md:hidden"
                                    aria-label="Daftar partner"
                                >
                                    <PanelLeft className="size-4" />
                                </button>
                                <div className="min-w-0">
                                    <h1 className="truncate text-[15px] font-bold text-slate-900">
                                        {activeThread?.title ?? 'Chat Partner'}
                                    </h1>
                                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                                        {activeThread ? (
                                            activeThread.status === 'closed' ? (
                                                <>
                                                    <CheckCircle2 className="size-3.5 text-slate-400" />
                                                    <span>
                                                        {
                                                            activeThread.partnerName
                                                        }{' '}
                                                        · Sesi selesai
                                                    </span>
                                                </>
                                            ) : activeThread.status ===
                                              'pending' ? (
                                                <>
                                                    <Clock className="size-3.5 text-amber-500" />
                                                    <span className="text-amber-700">
                                                        {
                                                            activeThread.partnerName
                                                        }{' '}
                                                        · Pending (kembali ke
                                                        Asisten AI)
                                                    </span>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="size-2 rounded-full bg-emerald-500" />
                                                    <span className="truncate">
                                                        {
                                                            activeThread.partnerName
                                                        }{' '}
                                                        · Sesi aktif sejak{' '}
                                                        {
                                                            activeThread.activeSince
                                                        }
                                                    </span>
                                                </>
                                            )
                                        ) : (
                                            <span>
                                                Pilih percakapan atau mulai chat
                                                baru
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                {activeThread && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowHistoryModal(true)
                                        }
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                                    >
                                        <History className="size-3.5" />
                                        <span className="hidden sm:inline">
                                            Riwayat
                                        </span>
                                        <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                                            {activePartnerSessions.length}
                                        </span>
                                    </button>
                                )}

                                {activeThread &&
                                    activeThread.status !== 'closed' && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                void handleMarkResolved()
                                            }
                                            className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:px-3.5 sm:py-2"
                                        >
                                            Tandai Selesai
                                        </button>
                                    )}

                                {activeThread?.relatedOrder && (
                                    <Link
                                        href={
                                            activeThread.relatedOrder.href ??
                                            (portalBase === 'admin'
                                                ? '/admin/partner-orders'
                                                : '/warehouse/cetak-resi')
                                        }
                                        className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:inline-flex"
                                    >
                                        <span>Lihat Pesanan</span>
                                        <ArrowRight className="size-3.5" />
                                    </Link>
                                )}

                                <button
                                    type="button"
                                    onClick={() => setShowDetailDrawer(true)}
                                    className="flex size-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 xl:hidden"
                                    aria-label="Detail sesi"
                                >
                                    <PanelRight className="size-4" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
                            {!activeThread && (
                                <div className="flex h-full flex-col items-center justify-center text-center text-sm text-slate-400">
                                    <p>Belum ada percakapan dipilih.</p>
                                    <button
                                        type="button"
                                        onClick={() => setShowNewModal(true)}
                                        className="mt-3 rounded-xl bg-[#007bff] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0069d9]"
                                    >
                                        + Mulai Chat Partner
                                    </button>
                                </div>
                            )}

                            {activeThread?.handoffNotice && (
                                <div className="flex justify-center">
                                    <span className="rounded-full border border-slate-200/80 bg-white px-3.5 py-1 text-[11.5px] font-medium text-slate-600 shadow-2xs">
                                        {activeThread.handoffNotice}
                                    </span>
                                </div>
                            )}

                            {activeThread?.aiSummary && (
                                <div className="mx-auto max-w-lg rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] px-4 py-3.5 shadow-2xs">
                                    <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                                        <Sparkles className="size-3.5" />
                                        <span>Ringkasan AI</span>
                                    </div>
                                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-700">
                                        {activeThread.aiSummary}
                                    </p>
                                </div>
                            )}

                            {activeThread?.messages.map((msg) => {
                                if (msg.sender === 'system') {
                                    return (
                                        <div
                                            key={msg.id}
                                            className="flex justify-center py-1"
                                        >
                                            <span className="rounded-full border border-slate-200/80 bg-white px-3.5 py-1 text-[11.5px] font-medium text-slate-600 shadow-2xs">
                                                {msg.text}
                                            </span>
                                        </div>
                                    );
                                }

                                if (msg.sender === 'admin') {
                                    return (
                                        <div
                                            key={msg.id}
                                            className="flex justify-end"
                                        >
                                            <div className="max-w-[85%] rounded-2xl bg-[#007bff] px-4 py-3 text-white shadow-[0_2px_10px_rgba(0,123,255,0.22)] sm:max-w-[72%]">
                                                <div className="mb-1 text-xs font-bold text-white/95">
                                                    {msg.senderLabel ??
                                                        'Admin Toko Buku'}
                                                </div>
                                                <p className="break-words text-[13.5px] leading-relaxed whitespace-pre-wrap">
                                                    {msg.text}
                                                </p>

                                                {msg.attachment && (
                                                    <a
                                                        href={
                                                            msg.attachment
                                                                .url || '#'
                                                        }
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="mt-3 flex w-full items-center gap-3 rounded-xl bg-white p-3 text-left text-slate-900 shadow-2xs transition hover:bg-slate-50"
                                                    >
                                                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[10px] font-bold text-[#007bff]">
                                                            {
                                                                msg.attachment
                                                                    .type
                                                            }
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <div className="truncate text-xs font-semibold text-slate-900">
                                                                {
                                                                    msg
                                                                        .attachment
                                                                        .name
                                                                }
                                                            </div>
                                                            <div className="mt-0.5 text-[11px] text-slate-400">
                                                                {
                                                                    msg
                                                                        .attachment
                                                                        .type
                                                                }{' '}
                                                                ·{' '}
                                                                {
                                                                    msg
                                                                        .attachment
                                                                        .size
                                                                }
                                                            </div>
                                                        </div>
                                                    </a>
                                                )}

                                                {msg.cards &&
                                                    msg.cards.length > 0 && (
                                                        <div className="text-slate-900">
                                                            <ChatCardRenderer
                                                                cards={
                                                                    msg.cards
                                                                }
                                                                isSessionClosed={
                                                                    activeThread.status ===
                                                                    'closed'
                                                                }
                                                                onCreateOrderFromCard={(
                                                                    source,
                                                                ) =>
                                                                    setOrderModal(
                                                                        {
                                                                            mode: 'order',
                                                                            source,
                                                                        },
                                                                    )
                                                                }
                                                            />
                                                        </div>
                                                    )}

                                                <div className="mt-1.5 text-right text-[11px] text-white/80">
                                                    {msg.time}
                                                    {msg.read
                                                        ? ' · Dibaca'
                                                        : ''}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                }

                                const isAiMsg = msg.sender === 'ai';
                                return (
                                    <div
                                        key={msg.id}
                                        className="flex justify-start"
                                    >
                                        <div className="max-w-[85%] rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs sm:max-w-[70%]">
                                            {isAiMsg && (
                                                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#007bff]">
                                                    <Sparkles className="size-3.5" />
                                                    <span>
                                                        {msg.senderLabel ??
                                                            'Asisten AI'}
                                                    </span>
                                                </div>
                                            )}
                                            <p className="break-words text-[13.5px] leading-relaxed whitespace-pre-wrap text-slate-800">
                                                {msg.text}
                                            </p>
                                            <ChatCardRenderer
                                                cards={msg.cards}
                                                isSessionClosed={
                                                    activeThread.status ===
                                                    'closed'
                                                }
                                                onSendQuoteFromCard={(source) =>
                                                    setOrderModal({
                                                        mode: 'quote',
                                                        source,
                                                    })
                                                }
                                                onCreateOrderFromCard={(
                                                    source,
                                                ) =>
                                                    setOrderModal({
                                                        mode: 'order',
                                                        source,
                                                    })
                                                }
                                            />
                                            {msg.attachment && (
                                                <a
                                                    href={
                                                        msg.attachment.url ||
                                                        '#'
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-3 flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-left transition hover:border-slate-300 hover:bg-slate-50"
                                                >
                                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f2ff] text-[10px] font-bold text-[#007bff]">
                                                        {msg.attachment.type}
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="truncate text-xs font-semibold text-slate-900">
                                                            {
                                                                msg.attachment
                                                                    .name
                                                            }
                                                        </div>
                                                        <div className="mt-0.5 text-[11px] text-slate-400">
                                                            {
                                                                msg.attachment
                                                                    .type
                                                            }{' '}
                                                            ·{' '}
                                                            {
                                                                msg.attachment
                                                                    .size
                                                            }
                                                        </div>
                                                    </div>
                                                </a>
                                            )}
                                            <div className="mt-1.5 text-right text-[11px] text-slate-400">
                                                {msg.time}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            <div ref={messagesEndRef} />
                        </div>

                        <div className="border-t border-slate-200/80 bg-white px-3 py-3 sm:px-5 sm:py-3.5">
                            {activeThread?.status === 'closed' ? (
                                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-slate-600">
                                    <CheckCircle2 className="size-4.5 shrink-0 text-slate-400" />
                                    <div className="text-xs">
                                        <span className="font-semibold text-slate-800">
                                            Sesi chat ini telah ditandai selesai.
                                        </span>{' '}
                                        <span className="text-slate-500">
                                            Percakapan ini sudah ditutup dan tidak dapat dibalas lagi.
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="mb-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 sm:mb-3 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:pb-0">
                                        <span className="shrink-0 text-xs text-slate-400">
                                            Balasan cepat:
                                        </span>
                                        {ADMIN_QUICK_REPLIES.map((qr) => (
                                            <button
                                                key={qr}
                                                type="button"
                                                disabled={
                                                    !activeThread || sending
                                                }
                                                onClick={() =>
                                                    void sendMessage(qr)
                                                }
                                                className="shrink-0 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-[#007bff]/40 hover:bg-[#eff6ff] hover:text-[#007bff] disabled:opacity-50"
                                            >
                                                {qr}
                                            </button>
                                        ))}
                                    </div>

                                    {pendingFile && (
                                        <div className="mb-2.5 inline-flex items-center gap-2 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1.5 text-xs text-[#007bff]">
                                            <Paperclip className="size-3.5" />
                                            <span className="max-w-[200px] truncate font-medium">
                                                {pendingFile.name}
                                            </span>
                                            <span className="text-[11px] text-[#007bff]/70">
                                                (
                                                {Math.max(
                                                    1,
                                                    Math.round(
                                                        pendingFile.size / 1024,
                                                    ),
                                                )}{' '}
                                                KB)
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setPendingFile(null)
                                                }
                                                className="rounded-full p-0.5 hover:bg-[#007bff]/10"
                                            >
                                                <X className="size-3.5" />
                                            </button>
                                        </div>
                                    )}

                                    <form
                                        onSubmit={handleSubmit}
                                        className="flex items-center gap-2.5"
                                    >
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            onChange={handleFileSelect}
                                            className="hidden"
                                        />
                                        <button
                                            type="button"
                                            disabled={!activeThread}
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            aria-label="Lampirkan file"
                                            title="Lampirkan file"
                                            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
                                        >
                                            <Plus className="size-4.5" />
                                        </button>

                                        <input
                                            type="text"
                                            value={draft}
                                            onChange={(e) =>
                                                setDraft(e.target.value)
                                            }
                                            disabled={!activeThread || sending}
                                            placeholder="Tulis pesan untuk partner..."
                                            className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200/90 bg-slate-100/70 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:bg-white focus:outline-none disabled:opacity-60"
                                        />

                                        <button
                                            type="submit"
                                            aria-label="Kirim pesan"
                                            disabled={
                                                !activeThread ||
                                                sending ||
                                                (!draft.trim() && !pendingFile)
                                            }
                                            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#007bff] px-3 text-sm font-semibold text-white shadow-[0_3px_10px_rgba(0,123,255,0.28)] transition hover:bg-[#0069d9] active:scale-[0.99] disabled:opacity-60 sm:px-4"
                                        >
                                            {sending ? (
                                                <Loader2 className="size-4 animate-spin" />
                                            ) : (
                                                <>
                                                    <span className="hidden sm:inline">Kirim</span>
                                                    <ArrowRight className="size-4" />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </section>

                    <aside className="hidden w-[276px] shrink-0 border-l border-slate-200/80 xl:block">
                        {renderDetailPanel()}
                    </aside>
                </div>
                {orderModal && activeThread && (
                <StaffOrderActionModal
                    mode={orderModal.mode}
                    portalBase={portalBase}
                    sessionId={activeThread.id}
                    source={orderModal.source}
                    paymentMethods={paymentMethods}
                    onClose={() => setOrderModal(null)}
                    onSuccess={handleStaffOrderActionSuccess}
                />
            )}
        </ChatRevealWrapper>

            {showHistoryModal && activeThread && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
                    onClick={() => setShowHistoryModal(false)}
                >
                    <div
                        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900">
                                    Riwayat Chat · {activeThread.partnerName}
                                </h3>
                                <p className="mt-0.5 text-xs text-slate-500">
                                    Pilih sesi percakapan untuk melihat riwayat pesan.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowHistoryModal(false)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="max-h-96 divide-y divide-slate-100 overflow-y-auto p-2">
                            {activePartnerSessions.map((session) => {
                                const isCurrent = session.id === activeThread.id;
                                return (
                                    <button
                                        key={session.id}
                                        type="button"
                                        onClick={() => {
                                            setActiveId(session.id);
                                            setShowHistoryModal(false);
                                        }}
                                        className={cn(
                                            'flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition',
                                            isCurrent
                                                ? 'bg-[#e8f2ff]'
                                                : 'hover:bg-slate-50',
                                        )}
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="truncate text-sm font-semibold text-slate-900">
                                                {session.title}
                                            </div>
                                            <div className="mt-0.5 truncate text-xs text-slate-500">
                                                {session.lastPreview}
                                            </div>
                                            <div className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-400">
                                                <span>{session.dateLabel}</span>
                                                <span>·</span>
                                                <span>
                                                    {session.messages.length}{' '}
                                                    pesan
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                                            <span
                                                className={cn(
                                                    'rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold',
                                                    session.status === 'active'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : session.status ===
                                                            'pending'
                                                          ? 'bg-amber-50 text-amber-700'
                                                          : 'bg-slate-100 text-slate-600',
                                                )}
                                            >
                                                {session.status === 'active'
                                                    ? 'Aktif'
                                                    : session.status ===
                                                        'pending'
                                                      ? 'Pending'
                                                      : 'Selesai'}
                                            </span>
                                            {isCurrent && (
                                                <span className="text-[10.5px] font-semibold text-[#007bff]">
                                                    Sedang dibuka
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {showNewModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
                    onClick={() => setShowNewModal(false)}
                >
                    <div
                        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                            <h3 className="text-sm font-bold text-slate-900">
                                Mulai Chat dengan Partner
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowNewModal(false)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto p-2">
                            {partners.length === 0 ? (
                                <div className="px-4 py-8 text-center text-xs text-slate-400">
                                    Belum ada data partner.
                                </div>
                            ) : (
                                partners.map((partner) => (
                                    <button
                                        key={partner.id}
                                        type="button"
                                        onClick={() =>
                                            void handleStartThreadWithPartner(
                                                partner,
                                            )
                                        }
                                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                                    >
                                        <div
                                            className={cn(
                                                'flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                                                avatarStyleFor(
                                                    partner.business_name,
                                                ),
                                            )}
                                        >
                                            {getInitials(partner.business_name)}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="truncate text-sm font-semibold text-slate-900">
                                                {partner.business_name}
                                            </div>
                                            <div className="truncate text-xs text-slate-500">
                                                @{partner.username}
                                            </div>
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
