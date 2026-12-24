import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCheck,
    CheckCircle2,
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
import { ChatRevealWrapper } from '@/components/chat/chat-reveal-wrapper';
import type {
    ChatAttachment,
    ChatMessageItem,
    RelatedOrderInfo,
} from '@/components/chat/chat-types';
import {
    formatCurrentTime,
    formatRupiah,
    getInitials,
} from '@/components/chat/chat-types';
import { cn } from '@/lib/utils';

type PartnerOption = {
    id: string;
    business_name: string;
    username: string;
};

type AdminChatThread = {
    id: string;
    subject: string;
    partnerName: string;
    partnerUsername: string;
    avatarInitials: string;
    avatarClass: string;
    lastPreview: string;
    lastTime: string;
    activeSince: string;
    unreadCount: number;
    fromAi: boolean;
    lastSentByAdmin?: boolean;
    status: 'active' | 'closed';
    handoffNotice?: string;
    aiSummary?: string;
    relatedOrder?: RelatedOrderInfo | null;
    messages: ChatMessageItem[];
};

export type AdminChatWorkspaceProps = {
    portalBase: 'admin' | 'warehouse';
    partners?: PartnerOption[];
    relatedOrder?: RelatedOrderInfo | null;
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

function buildInitialThreads(
    portalBase: 'admin' | 'warehouse',
    relatedOrder: RelatedOrderInfo | null | undefined,
): AdminChatThread[] {
    const order: RelatedOrderInfo = relatedOrder ?? {
        order_number: 'ORD-20261216-0005',
        status: 'Diterima',
        created_at: '16 Des 2026, 18.53',
        total_amount: 90000,
        href:
            portalBase === 'admin'
                ? '/admin/partner-orders'
                : '/warehouse/cetak-resi',
    };

    const invoiceFile: ChatAttachment = {
        id: 'att-adm-1',
        name: `Invoice-${order.order_number}.pdf`,
        type: 'PDF',
        size: '84 KB',
    };

    return [
        {
            id: 'thread-1',
            subject: `Status pesanan ${order.order_number}`,
            partnerName: order.partner_name || 'Toko Buku Sudut Tulis',
            partnerUsername: order.partner_username || 'suduttulis',
            avatarInitials: getInitials(
                order.partner_name || 'Toko Buku Sudut Tulis',
            ),
            avatarClass: AVATAR_STYLES[0],
            lastPreview: 'Kapan dikirim?',
            lastTime: '18.16',
            activeSince: '18.14',
            unreadCount: 0,
            fromAi: true,
            status: 'active',
            handoffNotice: 'Dialihkan dari Asisten AI · 18.16',
            aiSummary: `Partner tanya status pesanan ${order.order_number}. AI sudah menjawab. Partner minta terhubung ke admin.`,
            relatedOrder: order,
            messages: [
                {
                    id: 'tm1',
                    sender: 'partner',
                    text: `Halo, mau cek status pesanan ${order.order_number}.`,
                    time: '18.14',
                },
                {
                    id: 'tm2',
                    sender: 'ai',
                    senderLabel: 'Asisten AI',
                    text: `Pesanan Anda berstatus ${order.status} dan sedang disiapkan.`,
                    time: '18.15',
                },
                {
                    id: 'tm3',
                    sender: 'partner',
                    text: 'Kapan dikirim?',
                    time: '18.16',
                },
                {
                    id: 'tm4',
                    sender: 'admin',
                    senderLabel: 'Admin Toko Buku',
                    text: 'Besok dikirim. Invoice bisa diunduh di sini.',
                    time: '18.19',
                    read: true,
                    attachment: invoiceFile,
                },
            ],
        },
        {
            id: 'thread-2',
            subject: 'Pertanyaan stok ARENA B1',
            partnerName: 'Pustaka Nusantara',
            partnerUsername: 'pustakanusantara',
            avatarInitials: 'PN',
            avatarClass: AVATAR_STYLES[1],
            lastPreview: 'Stok untuk ARENA B1 masih ada?',
            lastTime: '17.58',
            activeSince: '17.52',
            unreadCount: 3,
            fromAi: true,
            status: 'active',
            handoffNotice: 'Dialihkan dari Asisten AI · 17.56',
            aiSummary:
                'Partner menanyakan ketersediaan stok buku ARENA B1 untuk pembelian 40 eksemplar.',
            relatedOrder: {
                order_number: 'ORD-20261216-0004',
                status: 'Diproses',
                created_at: '16 Des 2026, 15.20',
                total_amount: 420000,
                href:
                    portalBase === 'admin'
                        ? '/admin/partner-orders'
                        : '/warehouse/cetak-resi',
            },
            messages: [
                {
                    id: 't2-1',
                    sender: 'partner',
                    text: 'Halo, stok untuk ARENA B1 masih ada sekitar 40 pcs?',
                    time: '17.55',
                },
                {
                    id: 't2-2',
                    sender: 'partner',
                    text: 'Kami berencana checkout sore ini.',
                    time: '17.58',
                },
            ],
        },
        {
            id: 'thread-3',
            subject: 'Konfirmasi transfer invoice',
            partnerName: 'Toko Buku Ilmu Jaya',
            partnerUsername: 'ilmujaya',
            avatarInitials: 'IJ',
            avatarClass: AVATAR_STYLES[2],
            lastPreview: 'Invoice sudah kami bayar via transfer',
            lastTime: '16.40',
            activeSince: '16.35',
            unreadCount: 1,
            fromAi: false,
            status: 'active',
            relatedOrder: {
                order_number: 'ORD-20261215-0012',
                status: 'Diterima',
                created_at: '15 Des 2026, 11.10',
                total_amount: 1250000,
                href:
                    portalBase === 'admin'
                        ? '/admin/partner-orders'
                        : '/warehouse/cetak-resi',
            },
            messages: [
                {
                    id: 't3-1',
                    sender: 'partner',
                    text: 'Invoice sudah kami bayar via transfer BCA ya admin, mohon bantu verifikasi.',
                    time: '16.40',
                },
            ],
        },
        {
            id: 'thread-4',
            subject: 'Permintaan kirim ulang resi',
            partnerName: 'Literasi Mandiri',
            partnerUsername: 'literasimandiri',
            avatarInitials: 'LM',
            avatarClass: AVATAR_STYLES[3],
            lastPreview: 'Mohon kirim ulang resi pengiriman',
            lastTime: '15.12',
            activeSince: '15.05',
            unreadCount: 2,
            fromAi: true,
            status: 'active',
            handoffNotice: 'Dialihkan dari Asisten AI · 15.10',
            aiSummary:
                'Partner meminta pengiriman ulang file resi ekspedisi untuk pesanan terakhir.',
            relatedOrder: order,
            messages: [
                {
                    id: 't4-1',
                    sender: 'partner',
                    text: 'Mohon kirim ulang resi pengiriman untuk pesanan kemarin ya admin.',
                    time: '15.12',
                },
            ],
        },
        {
            id: 'thread-5',
            subject: 'Konfirmasi pesanan grosir',
            partnerName: 'Buku Cahaya Bandung',
            partnerUsername: 'cahayabandung',
            avatarInitials: 'BC',
            avatarClass: AVATAR_STYLES[4],
            lastPreview: 'Baik, pesanan sudah dikonfirmasi',
            lastTime: 'Kemarin',
            activeSince: 'Kemarin',
            unreadCount: 0,
            fromAi: false,
            lastSentByAdmin: true,
            status: 'closed',
            relatedOrder: null,
            messages: [
                {
                    id: 't5-1',
                    sender: 'partner',
                    text: 'Apakah pesanan kami sudah dikonfirmasi?',
                    time: '14.00',
                },
                {
                    id: 't5-2',
                    sender: 'admin',
                    senderLabel: 'Admin Toko Buku',
                    text: 'Baik, pesanan sudah dikonfirmasi dan masuk antrean packing.',
                    time: '14.12',
                    read: true,
                },
            ],
        },
        {
            id: 'thread-6',
            subject: 'Bantuan pengiriman',
            partnerName: 'Rumah Baca Kita',
            partnerUsername: 'rumahbacakita',
            avatarInitials: 'RB',
            avatarClass: AVATAR_STYLES[5],
            lastPreview: 'Terima kasih atas bantuannya',
            lastTime: 'Kemarin',
            activeSince: 'Kemarin',
            unreadCount: 0,
            fromAi: false,
            status: 'closed',
            relatedOrder: null,
            messages: [
                {
                    id: 't6-1',
                    sender: 'partner',
                    text: 'Terima kasih atas bantuannya admin!',
                    time: '11.45',
                },
            ],
        },
        {
            id: 'thread-7',
            subject: 'Pengiriman ORD-20261213-0002',
            partnerName: 'Aksara Mulia',
            partnerUsername: 'aksaramulia',
            avatarInitials: 'AM',
            avatarClass: AVATAR_STYLES[6],
            lastPreview: 'Pesanan ORD-20261213-0002 sudah dikirim',
            lastTime: '15 Des',
            activeSince: '15 Des',
            unreadCount: 0,
            fromAi: false,
            lastSentByAdmin: true,
            status: 'closed',
            relatedOrder: null,
            messages: [
                {
                    id: 't7-1',
                    sender: 'admin',
                    senderLabel: 'Admin Toko Buku',
                    text: 'Pesanan ORD-20261213-0002 sudah dikirim melalui kurir rekanan.',
                    time: '16.05',
                    read: true,
                },
            ],
        },
        {
            id: 'thread-8',
            subject: 'Cek tagihan bulan ini',
            partnerName: 'Gerai Buku Kencana',
            partnerUsername: 'geraikencana',
            avatarInitials: 'GK',
            avatarClass: AVATAR_STYLES[7],
            lastPreview: 'Tolong cek tagihan bulan ini',
            lastTime: '13 Des',
            activeSince: '13 Des',
            unreadCount: 0,
            fromAi: false,
            status: 'closed',
            relatedOrder: null,
            messages: [
                {
                    id: 't8-1',
                    sender: 'partner',
                    text: 'Tolong cek tagihan bulan ini apakah sudah termasuk potongan retur.',
                    time: '09.40',
                },
            ],
        },
    ];
}

export function AdminPartnerChatWorkspace({
    portalBase,
    partners = [],
    relatedOrder,
}: AdminChatWorkspaceProps) {
    const [threads, setThreads] = useState<AdminChatThread[]>(() =>
        buildInitialThreads(portalBase, relatedOrder),
    );
    const [activeId, setActiveId] = useState<string>('thread-1');
    const [search, setSearch] = useState('');
    const [filterTab, setFilterTab] = useState<'all' | 'unread' | 'ai'>('all');
    const [draft, setDraft] = useState('');
    const [pendingFile, setPendingFile] = useState<ChatAttachment | null>(null);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [showNewModal, setShowNewModal] = useState(false);
    const [showListDrawer, setShowListDrawer] = useState(false);
    const [showDetailDrawer, setShowDetailDrawer] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const activeThread = useMemo(
        () => threads.find((t) => t.id === activeId) ?? threads[0],
        [threads, activeId],
    );

    const filteredThreads = useMemo(() => {
        const q = search.trim().toLowerCase();
        return threads.filter((t) => {
            if (filterTab === 'unread' && t.unreadCount === 0) return false;
            if (filterTab === 'ai' && !t.fromAi) return false;
            if (!q) return true;
            return (
                t.partnerName.toLowerCase().includes(q) ||
                t.lastPreview.toLowerCase().includes(q) ||
                t.subject.toLowerCase().includes(q)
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

    const handleSelectThread = (id: string) => {
        setActiveId(id);
        setShowListDrawer(false);
        setThreads((prev) =>
            prev.map((t) => (t.id === id ? { ...t, unreadCount: 0 } : t)),
        );
    };

    const handleStartThreadWithPartner = (partner: PartnerOption) => {
        const existing = threads.find(
            (t) =>
                t.partnerName.toLowerCase() ===
                partner.business_name.toLowerCase(),
        );
        if (existing) {
            handleSelectThread(existing.id);
            setShowNewModal(false);
            return;
        }

        const nowTime = formatCurrentTime();
        const newId = `thread-${Date.now()}`;
        const newThread: AdminChatThread = {
            id: newId,
            subject: `Percakapan dengan ${partner.business_name}`,
            partnerName: partner.business_name,
            partnerUsername: partner.username,
            avatarInitials: getInitials(partner.business_name),
            avatarClass:
                AVATAR_STYLES[threads.length % AVATAR_STYLES.length],
            lastPreview: 'Sesi baru dimulai',
            lastTime: nowTime,
            activeSince: nowTime,
            unreadCount: 0,
            fromAi: false,
            status: 'active',
            relatedOrder: null,
            messages: [],
        };

        setThreads((prev) => [newThread, ...prev]);
        setActiveId(newId);
        setShowNewModal(false);
    };

    const handleMarkResolved = () => {
        if (!activeThread) return;
        const nowTime = formatCurrentTime();
        setThreads((prev) =>
            prev.map((t) =>
                t.id === activeThread.id
                    ? {
                          ...t,
                          status: 'closed',
                          messages: [
                              ...t.messages,
                              {
                                  id: `sys-close-${Date.now()}`,
                                  sender: 'system',
                                  text: `Sesi ditandai selesai oleh Admin · ${nowTime}`,
                                  time: nowTime,
                              },
                          ],
                      }
                    : t,
            ),
        );
        toast.success('Sesi chat partner ditandai selesai.');
    };

    const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const ext = file.name.split('.').pop()?.toUpperCase() || 'FILE';
        const kb = Math.max(1, Math.round(file.size / 1024));
        setPendingFile({
            id: `att-${Date.now()}`,
            name: file.name,
            type: ext.slice(0, 4),
            size: `${kb} KB`,
        });
        e.target.value = '';
    };

    const sendMessage = (content: string) => {
        const trimmed = content.trim();
        if ((!trimmed && !pendingFile) || !activeThread) return;

        const nowTime = formatCurrentTime();
        const newMsg: ChatMessageItem = {
            id: `adm-msg-${Date.now()}`,
            sender: 'admin',
            senderLabel: 'Admin Toko Buku',
            text: trimmed || `Mengirim lampiran ${pendingFile?.name ?? ''}`,
            time: nowTime,
            read: true,
            attachment: pendingFile ?? undefined,
        };

        setThreads((prev) =>
            prev.map((t) =>
                t.id === activeThread.id
                    ? {
                          ...t,
                          status: 'active',
                          lastPreview: newMsg.text,
                          lastTime: nowTime,
                          lastSentByAdmin: true,
                          unreadCount: 0,
                          messages: [...t.messages, newMsg],
                      }
                    : t,
            ),
        );

        setDraft('');
        setPendingFile(null);
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        sendMessage(draft);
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
                            onClick={() =>
                                setThreads((prev) =>
                                    prev.map((t) => ({ ...t, unreadCount: 0 })),
                                )
                            }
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
                {filteredThreads.map((thread) => {
                    const selected = thread.id === activeThread?.id;
                    return (
                        <button
                            key={thread.id}
                            type="button"
                            onClick={() => handleSelectThread(thread.id)}
                            className={cn(
                                'flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition',
                                selected
                                    ? 'bg-[#e8f2ff]'
                                    : 'hover:bg-slate-50',
                            )}
                        >
                            <div
                                className={cn(
                                    'flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                                    thread.avatarClass,
                                )}
                            >
                                {thread.avatarInitials}
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="truncate text-[13px] font-bold text-slate-900">
                                        {thread.partnerName}
                                    </span>
                                    <span
                                        className={cn(
                                            'shrink-0 text-[11px]',
                                            thread.unreadCount > 0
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

                                    {thread.unreadCount > 0 && (
                                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#007bff] text-[10.5px] font-bold text-white">
                                            {thread.unreadCount}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </button>
                    );
                })}

                {filteredThreads.length === 0 && (
                    <div className="px-4 py-10 text-center text-xs text-slate-400">
                        Tidak ada percakapan partner yang cocok.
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

                {/* Partner Identity */}
                <div className="mt-4 flex items-center gap-3">
                    <div
                        className={cn(
                            'flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                            activeThread.avatarClass,
                        )}
                    >
                        {activeThread.avatarInitials}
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

                {/* Related Order */}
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

                {/* Files & Attachments */}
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
                                <button
                                    key={att.id}
                                    type="button"
                                    onClick={() =>
                                        toast.info(`Membuka ${att.name}`)
                                    }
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
                                </button>
                            ))
                        )}
                    </div>
                </div>

                {/* Settings */}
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
                <div className="flex h-[calc(100vh-7rem)] min-h-[580px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                    {/* Mobile Partner List Drawer */}
                    {showListDrawer && (
                        <div
                            className="fixed inset-0 z-50 flex bg-slate-900/40 backdrop-blur-[1px] md:hidden"
                            onClick={() => setShowListDrawer(false)}
                        >
                            <div
                                className="h-full w-80 bg-white shadow-xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {renderPartnerList()}
                            </div>
                        </div>
                    )}

                    {/* Mobile Detail Drawer */}
                    {showDetailDrawer && (
                        <div
                            className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px] xl:hidden"
                            onClick={() => setShowDetailDrawer(false)}
                        >
                            <div
                                className="h-full w-80 bg-white shadow-xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {renderDetailPanel()}
                            </div>
                        </div>
                    )}

                    {/* Left Column: Partner Threads */}
                    <aside className="hidden w-[276px] shrink-0 border-r border-slate-200/80 md:block xl:w-[296px]">
                        {renderPartnerList()}
                    </aside>

                    {/* Center Column: Messages */}
                    <section className="flex min-w-0 flex-1 flex-col bg-[#f8fafc]">
                        {/* Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 py-3.5 sm:px-5">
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
                                        {activeThread?.subject ?? 'Chat Partner'}
                                    </h1>
                                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                                        {activeThread?.status === 'closed' ? (
                                            <>
                                                <CheckCircle2 className="size-3.5 text-slate-400" />
                                                <span>
                                                    {activeThread.partnerName} ·
                                                    Sesi selesai
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="size-2 rounded-full bg-emerald-500" />
                                                <span className="truncate">
                                                    {activeThread?.partnerName}{' '}
                                                    · Sesi aktif sejak{' '}
                                                    {activeThread?.activeSince}
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                {activeThread?.status !== 'closed' && (
                                    <button
                                        type="button"
                                        onClick={handleMarkResolved}
                                        className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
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

                        {/* Messages Stream */}
                        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
                            {activeThread?.handoffNotice && (
                                <div className="flex justify-center">
                                    <span className="rounded-full border border-slate-200/80 bg-white px-3.5 py-1 text-[11.5px] font-medium text-slate-600 shadow-2xs">
                                        {activeThread.handoffNotice}
                                    </span>
                                </div>
                            )}

                            {/* AI Summary Card (Matches Figma Image 4) */}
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

                                // Admin's own bubble (Right-aligned blue, matches Image 4)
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
                                                <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap">
                                                    {msg.text}
                                                </p>

                                                {msg.attachment && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            toast.info(
                                                                `Membuka ${msg.attachment?.name}`,
                                                            )
                                                        }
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
                                                    </button>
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

                                // Partner or AI bubble (Left-aligned white card)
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
                                            <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap text-slate-800">
                                                {msg.text}
                                            </p>
                                            <div className="mt-1.5 text-right text-[11px] text-slate-400">
                                                {msg.time}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Composer Footer */}
                        <div className="border-t border-slate-200/80 bg-white px-4 py-3.5 sm:px-5">
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                                <span className="text-xs text-slate-400">
                                    Balasan cepat:
                                </span>
                                {ADMIN_QUICK_REPLIES.map((qr) => (
                                    <button
                                        key={qr}
                                        type="button"
                                        onClick={() => sendMessage(qr)}
                                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-[#007bff]/40 hover:bg-[#eff6ff] hover:text-[#007bff]"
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
                                        ({pendingFile.size})
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setPendingFile(null)}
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
                                    onChange={(e) => setDraft(e.target.value)}
                                    placeholder="Tulis pesan untuk partner..."
                                    className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200/90 bg-slate-100/70 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:bg-white focus:outline-none"
                                />

                                <button
                                    type="submit"
                                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#007bff] px-4 text-sm font-semibold text-white shadow-[0_3px_10px_rgba(0,123,255,0.28)] transition hover:bg-[#0069d9] active:scale-[0.99]"
                                >
                                    <span>Kirim</span>
                                    <ArrowRight className="size-4" />
                                </button>
                            </form>
                        </div>
                    </section>

                    {/* Right Column: Session Detail */}
                    <aside className="hidden w-[276px] shrink-0 border-l border-slate-200/80 xl:block">
                        {renderDetailPanel()}
                    </aside>
                </div>
            </ChatRevealWrapper>

            {/* Start New Chat with Partner Modal */}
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
                            {(partners.length > 0
                                ? partners
                                : [
                                      {
                                          id: 'p1',
                                          business_name:
                                              'Toko Buku Sudut Tulis',
                                          username: 'suduttulis',
                                      },
                                      {
                                          id: 'p2',
                                          business_name: 'Pustaka Nusantara',
                                          username: 'pustakanusantara',
                                      },
                                      {
                                          id: 'p3',
                                          business_name: 'Toko Buku Ilmu Jaya',
                                          username: 'ilmujaya',
                                      },
                                  ]
                            ).map((partner, idx) => (
                                <button
                                    key={partner.id}
                                    type="button"
                                    onClick={() =>
                                        handleStartThreadWithPartner(partner)
                                    }
                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                                >
                                    <div
                                        className={cn(
                                            'flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                                            AVATAR_STYLES[
                                                idx % AVATAR_STYLES.length
                                            ],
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
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
