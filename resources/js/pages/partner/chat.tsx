import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    FileText,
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
import { formatCurrentTime, formatRupiah } from '@/components/chat/chat-types';
import { cn } from '@/lib/utils';

type PartnerChatSession = {
    id: string;
    title: string;
    group: 'HARI INI' | 'KEMARIN' | '7 HARI TERAKHIR' | 'LEBIH LAMA';
    status: 'active' | 'closed';
    mode: 'ai' | 'admin';
    lastTime: string;
    dateLabel: string;
    handoffDismissed?: boolean;
    relatedOrder?: RelatedOrderInfo | null;
    messages: ChatMessageItem[];
};

type PartnerChatProps = {
    partnerProfile?: {
        business_name: string;
        username: string;
    };
    relatedOrder?: RelatedOrderInfo | null;
};

const QUICK_REPLIES = [
    'Status pesanan',
    'Minta invoice',
    'Ubah alamat kirim',
];

const HISTORY_GROUPS: Array<PartnerChatSession['group']> = [
    'HARI INI',
    'KEMARIN',
    '7 HARI TERAKHIR',
    'LEBIH LAMA',
];

function buildInitialSessions(
    relatedOrder: RelatedOrderInfo | null | undefined,
): PartnerChatSession[] {
    const order: RelatedOrderInfo = relatedOrder ?? {
        order_number: 'ORD-20261216-0005',
        status: 'Diterima',
        created_at: '16 Des 2026, 18.53',
        total_amount: 90000,
        href: '/partner/pesanan',
    };

    const invoiceFile: ChatAttachment = {
        id: 'att-invoice-1',
        name: `Invoice-${order.order_number}.pdf`,
        type: 'PDF',
        size: '84 KB',
    };

    return [
        {
            id: 'session-1',
            title: `Status pesanan ${order.order_number}`,
            group: 'HARI INI',
            status: 'active',
            mode: 'ai',
            lastTime: '18.19',
            dateLabel: '16 Des 2026',
            relatedOrder: order,
            messages: [
                {
                    id: 'm1',
                    sender: 'partner',
                    text: `Halo, mau cek status pesanan ${order.order_number}.`,
                    time: '18.14',
                    read: true,
                },
                {
                    id: 'm2',
                    sender: 'ai',
                    senderLabel: 'Asisten AI',
                    text: `Pesanan Anda berstatus ${order.status} dan sedang disiapkan.`,
                    time: '18.15',
                },
                {
                    id: 'm3',
                    sender: 'partner',
                    text: 'Kapan dikirim?',
                    time: '18.16',
                    read: true,
                },
                {
                    id: 'm4',
                    sender: 'ai',
                    senderLabel: 'Asisten AI',
                    text: 'Besok dikirim. Invoice ada di bawah.',
                    time: '18.17',
                    attachment: invoiceFile,
                },
            ],
        },
        {
            id: 'session-2',
            title: 'Pertanyaan stok ARENA A1',
            group: 'HARI INI',
            status: 'active',
            mode: 'admin',
            lastTime: '10.42',
            dateLabel: '16 Des 2026',
            relatedOrder: order,
            messages: [
                {
                    id: 'm2-1',
                    sender: 'partner',
                    text: 'Halo admin, apakah stok buku ARENA A1 tersedia 50 eksemplar?',
                    time: '10.35',
                    read: true,
                },
                {
                    id: 'm2-2',
                    sender: 'ai',
                    senderLabel: 'Asisten AI',
                    text: 'Saat ini stok ARENA A1 tercatat tersedia di gudang utama. Saya hubungkan ke admin untuk konfirmasi reservasi.',
                    time: '10.36',
                },
                {
                    id: 'm2-3',
                    sender: 'system',
                    text: 'Terhubung ke Admin Toko Buku · 10.38',
                    time: '10.38',
                },
                {
                    id: 'm2-4',
                    sender: 'admin',
                    senderLabel: 'Admin Toko Buku',
                    text: 'Stok ARENA A1 tersedia 65 eksemplar. Silakan langsung checkout melalui menu Daftar Buku ya.',
                    time: '10.42',
                },
            ],
        },
        {
            id: 'session-3',
            title: 'Minta invoice pesanan terbaru',
            group: 'KEMARIN',
            status: 'closed',
            mode: 'admin',
            lastTime: '15 Des',
            dateLabel: '15 Des 2026',
            relatedOrder: order,
            messages: [
                {
                    id: 'm3-1',
                    sender: 'partner',
                    text: 'Boleh minta salinan PDF invoice untuk pesanan terakhir kami?',
                    time: '14.10',
                    read: true,
                },
                {
                    id: 'm3-2',
                    sender: 'admin',
                    senderLabel: 'Admin Toko Buku',
                    text: 'Berikut salinan invoice pesanan terbaru Anda. Terima kasih.',
                    time: '14.15',
                    attachment: invoiceFile,
                },
            ],
        },
        {
            id: 'session-4',
            title: 'Kendala login akun',
            group: '7 HARI TERAKHIR',
            status: 'closed',
            mode: 'ai',
            lastTime: '12 Des',
            dateLabel: '12 Des 2026',
            relatedOrder: null,
            messages: [
                {
                    id: 'm4-1',
                    sender: 'partner',
                    text: 'Bagaimana cara ganti password akun partner?',
                    time: '09.20',
                    read: true,
                },
                {
                    id: 'm4-2',
                    sender: 'ai',
                    senderLabel: 'Asisten AI',
                    text: 'Anda dapat memperbarui password melalui menu Profil Usaha → tab Keamanan / Ganti Password.',
                    time: '09.21',
                },
            ],
        },
        {
            id: 'session-5',
            title: 'Ubah alamat pengiriman',
            group: '7 HARI TERAKHIR',
            status: 'closed',
            mode: 'admin',
            lastTime: '10 Des',
            dateLabel: '10 Des 2026',
            relatedOrder: order,
            messages: [
                {
                    id: 'm5-1',
                    sender: 'partner',
                    text: 'Mohon bantu ubah alamat pengiriman ke cabang Jl. Merdeka No. 18.',
                    time: '11.05',
                    read: true,
                },
                {
                    id: 'm5-2',
                    sender: 'admin',
                    senderLabel: 'Admin Toko Buku',
                    text: 'Alamat pengiriman berhasil diperbarui sebelum resi dicetak.',
                    time: '11.12',
                },
            ],
        },
        {
            id: 'session-6',
            title: 'Pengajuan kredit partner',
            group: 'LEBIH LAMA',
            status: 'closed',
            mode: 'admin',
            lastTime: '28 Nov',
            dateLabel: '28 Nov 2026',
            relatedOrder: null,
            messages: [
                {
                    id: 'm6-1',
                    sender: 'partner',
                    text: 'Kami ingin mengajukan penambahan limit kredit partner.',
                    time: '15.00',
                    read: true,
                },
                {
                    id: 'm6-2',
                    sender: 'admin',
                    senderLabel: 'Admin Toko Buku',
                    text: 'Pengajuan penambahan limit kredit telah disetujui dan aktif di akun Anda.',
                    time: '15.30',
                },
            ],
        },
    ];
}

function generateAiReply(text: string, order: RelatedOrderInfo | null | undefined): string {
    const lower = text.toLowerCase();
    if (lower.includes('invoice') || lower.includes('faktur')) {
        return `Invoice untuk pesanan ${order?.order_number ?? 'terbaru Anda'} sudah tersedia di menu Invoice & Pembayaran atau dapat langsung diunduh dari lampiran sesi ini.`;
    }
    if (lower.includes('alamat') || lower.includes('kirim')) {
        return 'Perubahan alamat pengiriman bisa diproses selama pesanan belum dicetak resinya. Jika ingin mengubah sekarang, klik "Hubungkan ke Admin" agar tim kami langsung bantu.';
    }
    if (lower.includes('status') || lower.includes('pesanan')) {
        return `Pesanan ${order?.order_number ?? 'terbaru Anda'} saat ini berstatus ${order?.status ?? 'Diterima'} dengan total ${formatRupiah(order?.total_amount ?? 90000)}.`;
    }
    if (lower.includes('stok') || lower.includes('buku')) {
        return 'Anda dapat memeriksa ketersediaan stok real-time di menu Daftar Buku. Untuk pemesanan jumlah besar, saya dapat menghubungkan Anda ke Admin Toko Buku.';
    }
    return 'Terima kasih atas pesan Anda. Saya telah mencatat pertanyaan ini — jika membutuhkan bantuan langsung dari tim kami, silakan klik tombol "Hubungkan ke Admin".';
}

export default function PartnerChatPage({ relatedOrder }: PartnerChatProps) {
    const [sessions, setSessions] = useState<PartnerChatSession[]>(() =>
        buildInitialSessions(relatedOrder),
    );
    const [activeId, setActiveId] = useState<string>('session-1');
    const [search, setSearch] = useState('');
    const [draft, setDraft] = useState('');
    const [pendingFile, setPendingFile] = useState<ChatAttachment | null>(null);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
    const [showDetailDrawer, setShowDetailDrawer] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const activeSession = useMemo(
        () => sessions.find((s) => s.id === activeId) ?? sessions[0],
        [sessions, activeId],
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

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeSession?.messages.length, activeId]);

    const handleNewChat = () => {
        const nowTime = formatCurrentTime();
        const newId = `session-${Date.now()}`;
        const newSession: PartnerChatSession = {
            id: newId,
            title: 'Percakapan Baru',
            group: 'HARI INI',
            status: 'active',
            mode: 'ai',
            lastTime: nowTime,
            dateLabel: 'Hari ini',
            relatedOrder: relatedOrder ?? {
                order_number: 'ORD-20261216-0005',
                status: 'Diterima',
                created_at: '16 Des 2026, 18.53',
                total_amount: 90000,
                href: '/partner/pesanan',
            },
            messages: [
                {
                    id: `m-welcome-${Date.now()}`,
                    sender: 'ai',
                    senderLabel: 'Asisten AI',
                    text: 'Halo! Ada yang bisa saya bantu terkait pesanan, invoice, atau stok buku hari ini?',
                    time: nowTime,
                },
            ],
        };
        setSessions((prev) => [newSession, ...prev]);
        setActiveId(newId);
        setShowHistoryDrawer(false);
    };

    const handleConnectAdmin = () => {
        if (!activeSession || activeSession.mode === 'admin') return;
        const nowTime = formatCurrentTime();

        setSessions((prev) =>
            prev.map((s) =>
                s.id === activeSession.id
                    ? {
                          ...s,
                          mode: 'admin',
                          status: 'active',
                          lastTime: nowTime,
                          messages: [
                              ...s.messages,
                              {
                                  id: `sys-${Date.now()}`,
                                  sender: 'system',
                                  text: `Terhubung ke Admin Toko Buku · ${nowTime}`,
                                  time: nowTime,
                              },
                              {
                                  id: `adm-${Date.now() + 1}`,
                                  sender: 'admin',
                                  senderLabel: 'Admin Toko Buku',
                                  text: 'Halo, saya Admin Toko Buku. Ada yang bisa kami bantu lebih lanjut terkait pesanan Anda?',
                                  time: nowTime,
                              },
                          ],
                      }
                    : s,
            ),
        );
        toast.success('Sesi berhasil dihubungkan ke Admin Toko Buku.');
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

    const handleMarkResolved = () => {
        if (!activeSession) return;
        const nowTime = formatCurrentTime();
        setSessions((prev) =>
            prev.map((s) =>
                s.id === activeSession.id
                    ? {
                          ...s,
                          status: 'closed',
                          lastTime: nowTime,
                          messages: [
                              ...s.messages,
                              {
                                  id: `sys-close-${Date.now()}`,
                                  sender: 'system',
                                  text: `Sesi ditandai selesai · ${nowTime}`,
                                  time: nowTime,
                              },
                          ],
                      }
                    : s,
            ),
        );
        toast.success('Sesi chat ditandai selesai.');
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
        if ((!trimmed && !pendingFile) || !activeSession) return;

        const nowTime = formatCurrentTime();
        const sessionId = activeSession.id;
        const currentMode = activeSession.mode;
        const currentOrder = activeSession.relatedOrder;

        const newMsg: ChatMessageItem = {
            id: `msg-${Date.now()}`,
            sender: 'partner',
            text: trimmed || `Mengirim lampiran ${pendingFile?.name ?? ''}`,
            time: nowTime,
            read: true,
            attachment: pendingFile ?? undefined,
        };

        setSessions((prev) =>
            prev.map((s) => {
                if (s.id !== sessionId) return s;
                const updatedTitle =
                    s.title === 'Percakapan Baru' && trimmed
                        ? trimmed.slice(0, 38)
                        : s.title;
                return {
                    ...s,
                    title: updatedTitle,
                    status: 'active',
                    lastTime: nowTime,
                    messages: [...s.messages, newMsg],
                };
            }),
        );

        setDraft('');
        setPendingFile(null);

        if (currentMode === 'ai') {
            window.setTimeout(() => {
                const replyTime = formatCurrentTime();
                const replyText = generateAiReply(trimmed, currentOrder);
                setSessions((prev) =>
                    prev.map((s) =>
                        s.id === sessionId
                            ? {
                                  ...s,
                                  lastTime: replyTime,
                                  handoffDismissed: false,
                                  messages: [
                                      ...s.messages,
                                      {
                                          id: `ai-${Date.now()}`,
                                          sender: 'ai',
                                          senderLabel: 'Asisten AI',
                                          text: replyText,
                                          time: replyTime,
                                      },
                                  ],
                              }
                            : s,
                    ),
                );
            }, 600);
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        sendMessage(draft);
    };

    const renderHistoryPanel = () => (
        <div className="flex h-full flex-col bg-white">
            <div className="space-y-3 border-b border-slate-200/80 p-4">
                <button
                    type="button"
                    onClick={handleNewChat}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#007bff] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,123,255,0.28)] transition hover:bg-[#0069d9] active:scale-[0.99]"
                >
                    <Plus className="size-4" />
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
                                            <div className="line-clamp-2 text-[13px] leading-snug font-semibold text-slate-900">
                                                {session.title}
                                            </div>
                                            <div className="mt-1 flex items-center gap-1.5 text-[11.5px]">
                                                <span
                                                    className={cn(
                                                        'size-1.5 rounded-full',
                                                        isActive
                                                            ? 'bg-emerald-500'
                                                            : 'bg-slate-300',
                                                    )}
                                                />
                                                <span
                                                    className={cn(
                                                        isActive
                                                            ? selected
                                                                ? 'font-medium text-[#007bff]'
                                                                : 'text-slate-500'
                                                            : 'text-slate-400',
                                                    )}
                                                >
                                                    {isActive
                                                        ? 'Aktif'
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

                {/* Participant */}
                <div className="mt-4 flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#e8f2ff] text-sm font-bold text-[#007bff]">
                        {isAi ? (
                            <Sparkles className="size-5" />
                        ) : (
                            'AT'
                        )}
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
                        onClick={handleConnectAdmin}
                        className="mt-4 w-full rounded-xl bg-[#007bff] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_4px_12px_rgba(0,123,255,0.25)] transition hover:bg-[#0069d9]"
                    >
                        Hubungkan ke Admin
                    </button>
                )}

                {/* Related Order */}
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

                {/* Files & Attachments */}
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
            <Head title="Chat Admin" />

            <ChatRevealWrapper>
                <div className="flex h-[calc(100vh-7rem)] min-h-[580px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                    {/* Mobile History Drawer */}
                    {showHistoryDrawer && (
                        <div
                            className="fixed inset-0 z-50 flex bg-slate-900/40 backdrop-blur-[1px] md:hidden"
                            onClick={() => setShowHistoryDrawer(false)}
                        >
                            <div
                                className="h-full w-72 bg-white shadow-xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {renderHistoryPanel()}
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

                    {/* Left Column: History */}
                    <aside className="hidden w-[256px] shrink-0 border-r border-slate-200/80 md:block xl:w-[276px]">
                        {renderHistoryPanel()}
                    </aside>

                    {/* Center Column: Conversation */}
                    <section className="flex min-w-0 flex-1 flex-col bg-[#f8fafc]">
                        {/* Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 py-3.5 sm:px-5">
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
                                    (activeSession?.mode === 'ai' ? (
                                        <button
                                            type="button"
                                            onClick={handleConnectAdmin}
                                            className="rounded-xl bg-[#007bff] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_2px_8px_rgba(0,123,255,0.28)] transition hover:bg-[#0069d9]"
                                        >
                                            Hubungkan ke Admin
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleMarkResolved}
                                            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                                        >
                                            Tandai Selesai
                                        </button>
                                    ))}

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

                        {/* Messages Stream */}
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
                                                <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap">
                                                    {msg.text}
                                                </p>
                                                {msg.attachment && (
                                                    <div className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-white/15 px-3 py-2 text-white">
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
                                        <div className="max-w-[85%] rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs sm:max-w-[72%]">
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

                                            <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap text-slate-800">
                                                {msg.text}
                                            </p>

                                            {msg.attachment && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        toast.info(
                                                            `Mengunduh ${msg.attachment?.name}`,
                                                        )
                                                    }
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
                                                </button>
                                            )}

                                            <div className="mt-1.5 text-right text-[11px] text-slate-400">
                                                {msg.time}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            {/* AI Handoff Prompt Card (Matches Figma Image 2) */}
                            {activeSession?.mode === 'ai' &&
                                activeSession.status !== 'closed' &&
                                !activeSession.handoffDismissed && (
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
                                                    onClick={handleConnectAdmin}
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

                        {/* Composer Footer */}
                        <div className="border-t border-slate-200/80 bg-white px-4 py-3.5 sm:px-5">
                            {/* Quick Replies */}
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                                <span className="text-xs text-slate-400">
                                    Balasan cepat:
                                </span>
                                {QUICK_REPLIES.map((qr) => (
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

                            {/* Pending Attachment Chip */}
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

                            {/* Input Form */}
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
                                    placeholder={
                                        activeSession?.mode === 'ai'
                                            ? 'Tanya Asisten AI...'
                                            : 'Tulis pesan untuk admin...'
                                    }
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
        </>
    );
}
