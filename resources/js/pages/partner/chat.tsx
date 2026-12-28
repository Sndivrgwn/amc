import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Clock,
    FileText,
    Loader2,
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
import type { OrderFormSubmittedPayload } from '@/components/chat/chat-order-form-card';
import { ChatRevealWrapper } from '@/components/chat/chat-reveal-wrapper';
import type {
    ChatAttachment,
    ChatMessageItem,
    RelatedOrderInfo,
    SerializedChatSession,
} from '@/components/chat/chat-types';
import { formatRupiah } from '@/components/chat/chat-types';
import { chatRequest, getEcho } from '@/lib/echo';
import { cn } from '@/lib/utils';

type PartnerChatProps = {
    initialSessions: SerializedChatSession[];
    partnerProfile?: {
        business_name: string;
        username: string;
    };
    relatedOrder?: RelatedOrderInfo | null;
};

type PageAuthProps = {
    auth?: {
        user?: {
            id?: string;
        } | null;
    };
};

const QUICK_REPLIES = [
    'Status pesanan',
    'Minta invoice',
    'Ubah alamat kirim',
];

const HISTORY_GROUPS: Array<SerializedChatSession['group']> = [
    'HARI INI',
    'KEMARIN',
    '7 HARI TERAKHIR',
    'LEBIH LAMA',
];

export default function PartnerChatPage({ initialSessions }: PartnerChatProps) {
    const { props } = usePage<PageAuthProps>();
    const currentUserId = props.auth?.user?.id;

    const [sessions, setSessions] =
        useState<SerializedChatSession[]>(initialSessions);
    const [activeId, setActiveId] = useState<string>(
        initialSessions[0]?.id ?? '',
    );
    const [search, setSearch] = useState('');
    const [draft, setDraft] = useState('');
    const [pendingFile, setPendingFile] = useState<File | null>(null);
    const [sending, setSending] = useState(false);
    const [creating, setCreating] = useState(false);
    const [approvingQuoteId, setApprovingQuoteId] = useState<string | null>(
        null,
    );
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
    const [showDetailDrawer, setShowDetailDrawer] = useState(false);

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

    const activeSession = useMemo(
        () => sessions.find((s) => s.id === activeId) ?? sessions[0],
        [sessions, activeId],
    );

    const openSession = useMemo(
        () => sessions.find((s) => s.status !== 'closed') ?? null,
        [sessions],
    );

    const filteredSessions = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return sessions;
        return sessions.filter((s) => s.title.toLowerCase().includes(q));
    }, [sessions, search]);

    const sessionAttachments = useMemo(() => {
        if (!activeSession) return [];
        return activeSession.messages
            .map((m) => m.attachment)
            .filter((att): att is ChatAttachment => Boolean(att));
    }, [activeSession]);

    const showHandoffPrompt = useMemo(() => {
        if (
            !activeSession ||
            activeSession.mode !== 'ai' ||
            activeSession.status === 'closed' ||
            activeSession.handoffDismissed
        ) {
            return false;
        }
        const lastAiMsg = [...activeSession.messages]
            .reverse()
            .find((m) => m.sender === 'ai');
        return Boolean(lastAiMsg?.suggestHandoff);
    }, [activeSession]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeSession?.messages.length, activeId]);

    // Mark active session as read when opened
    useEffect(() => {
        if (!activeSession || activeSession.unreadCount === 0) return;
        const id = activeSession.id;
        setSessions((prev) =>
            prev.map((s) => (s.id === id ? { ...s, unreadCount: 0 } : s)),
        );
        void chatRequest(`/partner/chat/sessions/${id}/read`, {
            method: 'POST',
        }).catch(() => undefined);
    }, [activeSession?.id, activeSession?.unreadCount]);

    // Subscribe to Pusher realtime events for this partner
    useEffect(() => {
        if (!currentUserId) return;
        const echo = getEcho();
        if (!echo) return;

        const channelName = `partner.chat.${currentUserId}`;
        const channel = echo.private(channelName);

        channel.listen(
            '.chat.message.sent',
            (event: {
                session_id: string;
                message: ChatMessageItem;
                session_meta?: Partial<SerializedChatSession>;
            }) => {
                setSessions((prev) =>
                    prev.map((s) => {
                        if (s.id !== event.session_id) return s;
                        const exists = s.messages.some(
                            (m) => m.id === event.message.id,
                        );
                        const nextMessages = exists
                            ? s.messages
                            : [...s.messages, event.message];
                        const isViewing =
                            activeIdRef.current === event.session_id;

                        return {
                            ...s,
                            ...(event.session_meta ?? {}),
                            lastTime: event.message.time,
                            lastPreview: event.message.text,
                            unreadCount:
                                !isViewing &&
                                (event.message.sender === 'admin' ||
                                    event.message.sender === 'ai')
                                    ? s.unreadCount + 1
                                    : s.unreadCount,
                            messages: nextMessages,
                        };
                    }),
                );

                if (event.message.sender === 'admin') {
                    if (activeIdRef.current === event.session_id) {
                        void chatRequest(
                            `/partner/chat/sessions/${event.session_id}/read`,
                            { method: 'POST' },
                        ).catch(() => undefined);
                    }
                    if (notifyRef.current) {
                        toast.info(
                            `${event.message.senderLabel || 'Admin Toko Buku'}: ${event.message.text}`,
                        );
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
                setSessions((prev) => {
                    if (
                        event.action === 'created' &&
                        event.session &&
                        !prev.some((s) => s.id === event.session?.id)
                    ) {
                        return [event.session, ...prev];
                    }

                    return prev.map((s) => {
                        if (s.id !== event.session_id) return s;
                        return {
                            ...s,
                            status: event.status ?? s.status,
                            mode: event.mode ?? s.mode,
                            handoffNotice:
                                event.handoffNotice ?? s.handoffNotice,
                            aiSummary: event.aiSummary ?? s.aiSummary,
                            messages:
                                event.read_by === 'admin'
                                    ? s.messages.map((m) =>
                                          m.sender === 'partner'
                                              ? { ...m, read: true }
                                              : m,
                                      )
                                    : s.messages,
                        };
                    });
                });
            },
        );

        return () => {
            echo.leave(channelName);
        };
    }, [currentUserId]);

    const handleNewChat = async () => {
        if (creating) return;

        if (openSession) {
            setActiveId(openSession.id);
            setShowHistoryDrawer(false);
            toast.info(
                'Anda masih memiliki sesi chat yang aktif. Selesaikan sesi ini bersama admin sebelum membuat chat baru.',
            );
            return;
        }

        setCreating(true);
        try {
            const data = await chatRequest<{
                session: SerializedChatSession;
                already_active?: boolean;
                message?: string;
            }>('/partner/chat/sessions', { method: 'POST' });

            setSessions((prev) => [
                data.session,
                ...prev.filter((s) => s.id !== data.session.id),
            ]);
            setActiveId(data.session.id);
            setShowHistoryDrawer(false);
            if (data.already_active && data.message) {
                toast.info(data.message);
            }
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : 'Gagal membuat chat baru.',
            );
        } finally {
            setCreating(false);
        }
    };

    const handleConnectAdmin = async () => {
        if (!activeSession || activeSession.mode === 'admin') return;
        try {
            const data = await chatRequest<{
                mode: 'admin';
                handoffNotice: string;
                aiSummary: string;
                system_message: ChatMessageItem;
            }>(`/partner/chat/sessions/${activeSession.id}/handoff`, {
                method: 'POST',
            });

            setSessions((prev) =>
                prev.map((s) => {
                    if (s.id !== activeSession.id) return s;
                    const exists = s.messages.some(
                        (m) => m.id === data.system_message.id,
                    );
                    return {
                        ...s,
                        mode: 'admin',
                        status: 'active',
                        handoffNotice: data.handoffNotice,
                        aiSummary: data.aiSummary,
                        messages: exists
                            ? s.messages
                            : [...s.messages, data.system_message],
                    };
                }),
            );
            toast.success('Sesi berhasil dihubungkan ke Admin Toko Buku.');
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : 'Gagal menghubungkan ke admin.',
            );
        }
    };

    const handleDismissHandoff = () => {
        if (!activeSession) return;
        setSessions((prev) =>
            prev.map((s) =>
                s.id === activeSession.id
                    ? { ...s, handoffDismissed: true }
                    : s,
            ),
        );
    };

    const handleOrderFormSubmitted = (payload: OrderFormSubmittedPayload) => {
        if (!activeSession) return;
        const targetId = activeSession.id;

        setSessions((prev) =>
            prev.map((s) => {
                if (s.id !== targetId) return s;

                const updatedMessages = s.messages.map((m) => {
                    if (!m.cards || m.cards.length === 0) return m;
                    return {
                        ...m,
                        cards: m.cards.map((c) =>
                            c.type === 'order_form' &&
                            c.form_id === payload.formId
                                ? { ...c, submitted: true }
                                : c,
                        ),
                    };
                });

                const appended = [...updatedMessages];
                if (!appended.some((m) => m.id === payload.message.id)) {
                    appended.push(payload.message);
                }
                if (
                    payload.ai_message &&
                    !appended.some((m) => m.id === payload.ai_message.id)
                ) {
                    appended.push(payload.ai_message);
                }

                return {
                    ...s,
                    mode:
                        (payload.session_meta.mode as 'ai' | 'admin') ??
                        s.mode,
                    status:
                        (payload.session_meta.status as
                            | 'active'
                            | 'pending'
                            | 'closed') ?? s.status,
                    title:
                        (payload.session_meta.title as string) ?? s.title,
                    handoffNotice:
                        (payload.session_meta.handoffNotice as string | null) ??
                        s.handoffNotice,
                    aiSummary:
                        (payload.session_meta.aiSummary as string | null) ??
                        s.aiSummary,
                    lastTime:
                        (payload.session_meta.lastTime as string) ?? s.lastTime,
                    lastPreview:
                        (payload.session_meta.lastPreview as string) ??
                        s.lastPreview,
                    messages: appended,
                };
            }),
        );
    };

    const handleApproveQuote = async (quoteId: string) => {
        if (!activeSession || approvingQuoteId) return;
        setApprovingQuoteId(quoteId);
        const targetId = activeSession.id;

        try {
            const data = await chatRequest<{
                quote_id: string;
                status: 'approved';
                message: ChatMessageItem;
                session_meta: Record<string, unknown>;
            }>(`/partner/chat/sessions/${targetId}/quotes/${quoteId}/approve`, {
                method: 'POST',
            });

            setSessions((prev) =>
                prev.map((s) => {
                    if (s.id !== targetId) return s;

                    const updatedMessages = s.messages.map((m) => {
                        if (!m.cards || m.cards.length === 0) return m;
                        return {
                            ...m,
                            cards: m.cards.map((c) =>
                                c.type === 'order_quote' &&
                                c.quote_id === quoteId
                                    ? { ...c, status: 'approved' as const }
                                    : c,
                            ),
                        };
                    });

                    const appended = updatedMessages.some(
                        (m) => m.id === data.message.id,
                    )
                        ? updatedMessages
                        : [...updatedMessages, data.message];

                    return {
                        ...s,
                        lastTime:
                            (data.session_meta.lastTime as string) ??
                            s.lastTime,
                        lastPreview:
                            (data.session_meta.lastPreview as string) ??
                            s.lastPreview,
                        messages: appended,
                    };
                }),
            );
            toast.success(
                'Penawaran disetujui! Tim kami akan segera menerbitkan pesanan & invoice.',
            );
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : 'Gagal menyetujui penawaran.',
            );
        } finally {
            setApprovingQuoteId(null);
        }
    };

    const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 4 * 1024 * 1024) {
            toast.error('Ukuran file maksimal 4 MB.');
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
            !activeSession ||
            activeSession.status === 'closed' ||
            sending
        ) {
            return;
        }

        setSending(true);
        const sessionId = activeSession.id;

        try {
            const formData = new FormData();
            if (trimmed) formData.append('message_text', trimmed);
            if (pendingFile) formData.append('attachment', pendingFile);

            const data = await chatRequest<{
                message: ChatMessageItem;
                ai_message?: ChatMessageItem | null;
                system_message?: ChatMessageItem | null;
                session_meta?: Partial<SerializedChatSession>;
            }>(`/partner/chat/sessions/${sessionId}/messages`, {
                method: 'POST',
                body: formData,
            });

            setSessions((prev) =>
                prev.map((s) => {
                    if (s.id !== sessionId) return s;
                    let nextMessages = s.messages;
                    if (!nextMessages.some((m) => m.id === data.message.id)) {
                        nextMessages = [...nextMessages, data.message];
                    }
                    if (
                        data.ai_message &&
                        !nextMessages.some((m) => m.id === data.ai_message?.id)
                    ) {
                        nextMessages = [...nextMessages, data.ai_message];
                    }
                    if (
                        data.system_message &&
                        !nextMessages.some(
                            (m) => m.id === data.system_message?.id,
                        )
                    ) {
                        nextMessages = [...nextMessages, data.system_message];
                    }
                    return {
                        ...s,
                        ...(data.session_meta ?? {}),
                        handoffDismissed: false,
                        messages: nextMessages,
                    };
                }),
            );

            if (data.session_meta?.status === 'closed') {
                toast.success('Sesi chat telah diselesaikan.');
            }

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

    const renderHistoryPanel = () => (
        <div className="flex h-full flex-col bg-white">
            <div className="space-y-3 border-b border-slate-200/80 p-4">
                <button
                    type="button"
                    disabled={creating}
                    onClick={() => void handleNewChat()}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#007bff] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,123,255,0.28)] transition hover:bg-[#0069d9] active:scale-[0.99] disabled:opacity-60"
                >
                    {creating ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        <Plus className="size-4" />
                    )}
                    <span>Chat Baru</span>
                </button>

                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari riwayat chat..."
                        className="w-full rounded-xl border border-slate-200/90 bg-slate-50/70 py-2 pr-3 pl-9 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#007bff] focus:bg-white focus:outline-none"
                    />
                </div>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-3">
                {HISTORY_GROUPS.map((groupName) => {
                    const items = filteredSessions.filter(
                        (s) => s.group === groupName,
                    );
                    if (items.length === 0) return null;

                    return (
                        <div key={groupName}>
                            <div className="mb-2 px-2 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                {groupName}
                            </div>
                            <div className="space-y-1">
                                {items.map((session) => {
                                    const selected =
                                        session.id === activeSession?.id;
                                    const isActive =
                                        session.status === 'active';
                                    const isPending =
                                        session.status === 'pending';
                                    return (
                                        <button
                                            key={session.id}
                                            type="button"
                                            onClick={() => {
                                                setActiveId(session.id);
                                                setShowHistoryDrawer(false);
                                            }}
                                            className={cn(
                                                'w-full rounded-xl px-3 py-2.5 text-left transition-all',
                                                selected
                                                    ? 'bg-[#e8f2ff] text-slate-900'
                                                    : 'text-slate-700 hover:bg-slate-50',
                                            )}
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="line-clamp-2 text-[13px] leading-snug font-semibold text-slate-900">
                                                    {session.title}
                                                </div>
                                                {session.unreadCount > 0 && (
                                                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#007bff] text-[10px] font-bold text-white">
                                                        {session.unreadCount}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="mt-1 flex items-center gap-1.5 text-[11.5px]">
                                                <span
                                                    className={cn(
                                                        'size-1.5 rounded-full',
                                                        isActive
                                                            ? 'bg-emerald-500'
                                                            : isPending
                                                              ? 'bg-amber-500'
                                                              : 'bg-slate-300',
                                                    )}
                                                />
                                                <span
                                                    className={cn(
                                                        isActive
                                                            ? selected
                                                                ? 'font-medium text-[#007bff]'
                                                                : 'text-slate-500'
                                                            : isPending
                                                              ? 'font-medium text-amber-600'
                                                              : 'text-slate-400',
                                                    )}
                                                >
                                                    {isActive
                                                        ? 'Aktif'
                                                        : isPending
                                                          ? 'Pending'
                                                          : 'Selesai'}{' '}
                                                    · {session.lastTime}
                                                </span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}

                {filteredSessions.length === 0 && (
                    <div className="px-3 py-8 text-center text-xs text-slate-400">
                        Riwayat chat tidak ditemukan.
                    </div>
                )}
            </div>
        </div>
    );

    const renderDetailPanel = () => {
        if (!activeSession) return null;
        const isAi = activeSession.mode === 'ai';

        return (
            <div className="flex h-full flex-col overflow-y-auto bg-white p-5">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    Detail Sesi
                </div>

                <div className="mt-4 flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#e8f2ff] text-sm font-bold text-[#007bff]">
                        {isAi ? <Sparkles className="size-5" /> : 'AT'}
                    </div>
                    <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-slate-900">
                            {isAi ? 'Asisten AI' : 'Admin Toko Buku'}
                        </div>
                        <div className="truncate text-xs text-slate-500">
                            {isAi ? 'Menjawab otomatis' : 'Admin · Toko Buku'}
                        </div>
                    </div>
                </div>

                {isAi && activeSession.status !== 'closed' && (
                    <button
                        type="button"
                        onClick={() => void handleConnectAdmin()}
                        className="mt-4 w-full rounded-xl bg-[#007bff] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_4px_12px_rgba(0,123,255,0.25)] transition hover:bg-[#0069d9]"
                    >
                        Hubungkan ke Admin
                    </button>
                )}

                {activeSession.relatedOrder && (
                    <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                        <div className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            Pesanan Terkait
                        </div>
                        <div className="mt-1.5 text-sm font-bold text-slate-900">
                            {activeSession.relatedOrder.order_number}
                        </div>
                        <div className="mt-2">
                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                {activeSession.relatedOrder.status}
                            </span>
                        </div>

                        <div className="mt-3.5 space-y-2 text-xs">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-slate-500">Dibuat</span>
                                <span className="font-semibold text-slate-800">
                                    {activeSession.relatedOrder.created_at}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-slate-500">
                                    Total order
                                </span>
                                <span className="font-bold text-slate-900">
                                    {formatRupiah(
                                        activeSession.relatedOrder.total_amount,
                                    )}
                                </span>
                            </div>
                        </div>

                        <Link
                            href={
                                activeSession.relatedOrder.href ??
                                '/partner/pesanan'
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
                        {sessionAttachments.length === 0 ? (
                            <p className="text-xs text-slate-400">
                                Belum ada lampiran pada sesi ini.
                            </p>
                        ) : (
                            sessionAttachments.map((att) => (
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
            <Head title="Chat Admin" />

            <ChatRevealWrapper>
                <div className="flex h-[calc(100dvh-5.5rem)] min-h-[460px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:h-[calc(100dvh-7rem)] sm:min-h-[580px]">
                    {showHistoryDrawer && (
                        <div
                            className="fixed inset-0 z-50 flex bg-slate-900/40 backdrop-blur-[1px] md:hidden"
                            onClick={() => setShowHistoryDrawer(false)}
                        >
                            <div
                                className="h-full w-72 max-w-[85vw] bg-white shadow-xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {renderHistoryPanel()}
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

                    <aside className="hidden w-[256px] shrink-0 border-r border-slate-200/80 md:block xl:w-[276px]">
                        {renderHistoryPanel()}
                    </aside>

                    <section className="flex min-w-0 flex-1 flex-col bg-[#f8fafc]">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3.5">
                            <div className="flex min-w-0 items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => setShowHistoryDrawer(true)}
                                    className="flex size-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 md:hidden"
                                    aria-label="Riwayat chat"
                                >
                                    <PanelLeft className="size-4" />
                                </button>
                                <div className="min-w-0">
                                    <h1 className="truncate text-[15px] font-bold text-slate-900">
                                        {activeSession?.title ?? 'Chat Admin'}
                                    </h1>
                                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                                        {activeSession?.status === 'closed' ? (
                                            <>
                                                <CheckCircle2 className="size-3.5 text-slate-400" />
                                                <span>Sesi selesai</span>
                                            </>
                                        ) : activeSession?.status ===
                                          'pending' ? (
                                            <>
                                                <Clock className="size-3.5 text-amber-500" />
                                                <span className="text-amber-700">
                                                    Pending · kembali ditangani
                                                    Asisten AI
                                                </span>
                                            </>
                                        ) : activeSession?.mode === 'ai' ? (
                                            <>
                                                <Sparkles className="size-3.5 text-[#007bff]" />
                                                <span>
                                                    Asisten AI · menjawab
                                                    otomatis
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="size-2 rounded-full bg-emerald-500" />
                                                <span>Terhubung ke Admin</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                {activeSession?.status !== 'closed' &&
                                    activeSession?.mode === 'ai' && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                void handleConnectAdmin()
                                            }
                                            className="rounded-xl bg-[#007bff] px-2.5 py-1.5 text-xs font-semibold text-white shadow-[0_2px_8px_rgba(0,123,255,0.28)] transition hover:bg-[#0069d9] sm:px-3.5 sm:py-2"
                                        >
                                            Hubungkan ke Admin
                                        </button>
                                    )}

                                {activeSession?.relatedOrder && (
                                    <Link
                                        href={
                                            activeSession.relatedOrder.href ??
                                            '/partner/pesanan'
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
                            {activeSession && (
                                <div className="flex justify-center">
                                    <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-medium text-slate-500 shadow-2xs">
                                        {activeSession.dateLabel}
                                    </span>
                                </div>
                            )}

                            {activeSession?.messages.map((msg) => {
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

                                if (msg.sender === 'partner') {
                                    return (
                                        <div
                                            key={msg.id}
                                            className="flex justify-end"
                                        >
                                            <div className="max-w-[82%] rounded-2xl bg-[#007bff] px-4 py-3 text-white shadow-[0_2px_10px_rgba(0,123,255,0.22)] sm:max-w-[70%]">
                                                <p className="break-words text-[13.5px] leading-relaxed whitespace-pre-wrap">
                                                    {msg.text}
                                                </p>
                                                {msg.cards &&
                                                    msg.cards.length > 0 && (
                                                        <ChatCardRenderer
                                                            cards={msg.cards}
                                                        />
                                                    )}
                                                {msg.attachment && (
                                                    <a
                                                        href={
                                                            msg.attachment
                                                                .url || '#'
                                                        }
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-white/15 px-3 py-2 text-white transition hover:bg-white/20"
                                                    >
                                                        <FileText className="size-4 shrink-0" />
                                                        <div className="min-w-0">
                                                            <div className="truncate text-xs font-semibold">
                                                                {
                                                                    msg
                                                                        .attachment
                                                                        .name
                                                                }
                                                            </div>
                                                            <div className="text-[10.5px] text-white/80">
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
                                const hasOrderForm = Boolean(
                                    msg.cards?.some(
                                        (c) => c.type === 'order_form',
                                    ),
                                );
                                return (
                                    <div
                                        key={msg.id}
                                        className="flex justify-start"
                                    >
                                        <div
                                            className={cn(
                                                'rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs',
                                                hasOrderForm
                                                    ? 'w-full max-w-[95%] sm:max-w-[82%]'
                                                    : 'max-w-[85%] sm:max-w-[72%]',
                                            )}
                                        >
                                            <div
                                                className={cn(
                                                    'mb-1 flex items-center gap-1.5 text-xs font-bold',
                                                    isAiMsg
                                                        ? 'text-[#007bff]'
                                                        : 'text-slate-900',
                                                )}
                                            >
                                                {isAiMsg && (
                                                    <Sparkles className="size-3.5" />
                                                )}
                                                <span>
                                                    {msg.senderLabel ??
                                                        (isAiMsg
                                                            ? 'Asisten AI'
                                                            : 'Admin Toko Buku')}
                                                </span>
                                            </div>

                                            <p className="break-words text-[13.5px] leading-relaxed whitespace-pre-wrap text-slate-800">
                                                {msg.text}
                                            </p>

                                            <ChatCardRenderer
                                                cards={msg.cards}
                                                canAddToCart
                                                sessionId={activeSession?.id}
                                                isSessionClosed={
                                                    activeSession?.status ===
                                                    'closed'
                                                }
                                                onOrderSubmitted={
                                                    handleOrderFormSubmitted
                                                }
                                                canApproveQuote
                                                onApproveQuote={(quoteId) =>
                                                    void handleApproveQuote(
                                                        quoteId,
                                                    )
                                                }
                                                approvingQuoteId={
                                                    approvingQuoteId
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

                            {showHandoffPrompt && (
                                <div className="pt-2">
                                        <div className="mx-auto max-w-md rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-4 shadow-2xs">
                                            <div className="text-sm font-bold text-slate-900">
                                                Belum terjawab?
                                            </div>
                                            <p className="mt-0.5 text-xs text-slate-600">
                                                Hubungkan langsung ke admin Toko
                                                Buku.
                                            </p>
                                            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        void handleConnectAdmin()
                                                    }
                                                    className="rounded-xl bg-[#007bff] px-4 py-2 text-xs font-semibold text-white shadow-[0_2px_8px_rgba(0,123,255,0.28)] transition hover:bg-[#0069d9]"
                                                >
                                                    Hubungkan ke Admin
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={
                                                        handleDismissHandoff
                                                    }
                                                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                                                >
                                                    Lanjut dengan AI
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                            <div ref={messagesEndRef} />
                        </div>

                        <div className="border-t border-slate-200/80 bg-white px-3 py-3 sm:px-5 sm:py-3.5">
                            {activeSession?.status === 'closed' ? (
                                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3">
                                    <div className="flex items-center gap-2.5 text-slate-600">
                                        <CheckCircle2 className="size-4.5 shrink-0 text-slate-400" />
                                        <div className="text-xs">
                                            <span className="font-semibold text-slate-800">
                                                Sesi chat ini telah ditandai selesai.
                                            </span>{' '}
                                            <span className="text-slate-500">
                                                Anda tidak dapat mengirim pesan lagi pada sesi ini.
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        disabled={creating}
                                        onClick={() => void handleNewChat()}
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#007bff] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_2px_8px_rgba(0,123,255,0.25)] transition hover:bg-[#0069d9] disabled:opacity-60"
                                    >
                                        <Plus className="size-3.5" />
                                        <span>Chat Baru</span>
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="mb-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 sm:mb-3 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:pb-0">
                                        <span className="shrink-0 text-xs text-slate-400">
                                            Balasan cepat:
                                        </span>
                                        {QUICK_REPLIES.map((qr) => (
                                            <button
                                                key={qr}
                                                type="button"
                                                disabled={sending}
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
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            aria-label="Lampirkan file"
                                            title="Lampirkan file"
                                            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                                        >
                                            <Plus className="size-4.5" />
                                        </button>

                                        <input
                                            type="text"
                                            value={draft}
                                            onChange={(e) =>
                                                setDraft(e.target.value)
                                            }
                                            disabled={sending}
                                            placeholder={
                                                activeSession?.mode === 'ai'
                                                    ? 'Tanya Asisten AI...'
                                                    : 'Tulis pesan untuk admin...'
                                            }
                                            className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200/90 bg-slate-100/70 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:bg-white focus:outline-none disabled:opacity-60"
                                        />

                                        <button
                                            type="submit"
                                            aria-label="Kirim pesan"
                                            disabled={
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
            </ChatRevealWrapper>
        </>
    );
}
