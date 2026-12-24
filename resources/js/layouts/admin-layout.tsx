import { Link, router, usePage } from '@inertiajs/react';
import {
    BarChart3,
    BellRing,
    BookOpen,
    Boxes,
    Building2,
    ClipboardList,
    CreditCard,
    Download,
    FileSpreadsheet,
    FileText,
    History,
    KeyRound,
    LayoutGrid,
    LogOut,
    Menu,
    MessageSquare,
    PanelLeftClose,
    PanelLeftOpen,
    PenLine,
    Printer,
    QrCode,
    RefreshCw,
    Search,
    ShieldCheck,
    ShieldEllipsis,
    Tags,
    Users,
    UserSquare2,
    Wallet,
    X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { FloatingChatButton } from '@/components/chat/floating-chat-button';
import { getEcho } from '@/lib/echo';
import { cn } from '@/lib/utils';

type SharedProps = {
    auth?: {
        user?: {
            id?: string;
            username?: string;
            name?: string;
            role_name?: string;
            avatar_initial?: string;
        } | null;
    };
    chatUnreadCount?: number;
    flash?: {
        success?: string | null;
        error?: string | null;
    };
};

type AdminNavItem = {
    label: string;
    href: string;
    icon: typeof LayoutGrid;
    section: string;
    description: string;
};

const ADMIN_SECTIONS: Array<{ title: string; items: AdminNavItem[] }> = [
    {
        title: 'BERANDA',
        items: [
            {
                label: 'Beranda',
                href: '/admin',
                icon: LayoutGrid,
                section: 'BERANDA',
                description: 'Ringkasan penjualan, keuangan partner, dan pekerjaan hari ini.',
            },
        ],
    },
    {
        title: 'PARTNER',
        items: [
            {
                label: 'Data Partner',
                href: '/admin/partners',
                icon: Building2,
                section: 'PARTNER',
                description: 'Kelola akun Partner, persetujuan, status, dan batas kredit.',
            },
            {
                label: 'Cetak Resi',
                href: '/admin/cetak-resi',
                icon: Printer,
                section: 'PARTNER',
                description: 'Cetak resi pesanan terpilih dan kelola histori pencetakan.',
            },
            {
                label: 'Chat Partner',
                href: '/admin/chat',
                icon: MessageSquare,
                section: 'PARTNER',
                description: 'Kelola pesan dan bantuan langsung bersama Partner.',
            },
            {
                label: 'Pesanan Partner',
                href: '/admin/partner-orders',
                icon: ClipboardList,
                section: 'PARTNER',
                description: 'Pantau pesanan Partner, status stok, dan resi pengiriman.',
            },
            {
                label: 'QRIS Toko',
                href: '/admin/qris',
                icon: QrCode,
                section: 'PARTNER',
                description: 'Unggah dan kelola gambar QRIS pembayaran toko.',
            },
        ],
    },
    {
        title: 'KEUANGAN',
        items: [
            {
                label: 'Invoice Partner',
                href: '/admin/invoices',
                icon: FileSpreadsheet,
                section: 'KEUANGAN',
                description: 'Lihat daftar invoice Partner, status bayar, dan cetak PDF.',
            },
            {
                label: 'Pembayaran & Tagihan',
                href: '/admin/payments',
                icon: CreditCard,
                section: 'KEUANGAN',
                description: 'Verifikasi bukti pembayaran Partner dan kelola tagihan.',
            },
            {
                label: 'Tagihan Partner',
                href: '/admin/receivables',
                icon: Wallet,
                section: 'KEUANGAN',
                description: 'Pantau sisa tagihan dan pemakaian kredit setiap Partner.',
            },
            {
                label: 'Pengingat Tagihan',
                href: '/admin/billing-reminders',
                icon: BellRing,
                section: 'KEUANGAN',
                description: 'Kelola kasus penagihan dan kirim pengingat tagihan Partner.',
            },
            {
                label: 'Pencocokan Data',
                href: '/admin/reconciliation',
                icon: RefreshCw,
                section: 'KEUANGAN',
                description: 'Cocokkan dan sinkronkan saldo kredit, invoice, dan stok.',
            },
        ],
    },
    {
        title: 'GUDANG',
        items: [
            {
                label: 'Laporan Gudang',
                href: '/admin/warehouse-reports',
                icon: BarChart3,
                section: 'GUDANG',
                description: 'Pantau stok fisik, stok tersedia, stok menipis, dan nilai stok.',
            },
        ],
    },
    {
        title: 'BUKU & STOK',
        items: [
            {
                label: 'Daftar Buku',
                href: '/admin/books',
                icon: BookOpen,
                section: 'BUKU & STOK',
                description: 'Kelola data buku, harga, kategori, penulis, penerbit, dan gambar.',
            },
            {
                label: 'Kategori',
                href: '/admin/categories',
                icon: Tags,
                section: 'BUKU & STOK',
                description: 'Kelola struktur kategori buku pada katalog.',
            },
            {
                label: 'Penulis',
                href: '/admin/authors',
                icon: PenLine,
                section: 'BUKU & STOK',
                description: 'Kelola master data penulis buku.',
            },
            {
                label: 'Penerbit',
                href: '/admin/publishers',
                icon: UserSquare2,
                section: 'BUKU & STOK',
                description: 'Kelola master data penerbit buku.',
            },
            {
                label: 'Stok Buku',
                href: '/admin/inventory',
                icon: Boxes,
                section: 'BUKU & STOK',
                description: 'Pantau stok, atur minimum stock, adjustment, dan riwayat movement.',
            },
        ],
    },
    {
        title: 'LAPORAN & KEAMANAN',
        items: [
            {
                label: 'Laporan',
                href: '/admin/reports',
                icon: FileText,
                section: 'LAPORAN & KEAMANAN',
                description: 'Laporan usaha: ringkasan, penjualan, tagihan, persediaan, penagihan.',
            },
            {
                label: 'Unduh Laporan',
                href: '/admin/report-exports',
                icon: Download,
                section: 'LAPORAN & KEAMANAN',
                description: 'Buat dan unduh laporan Excel, CSV, atau PDF.',
            },
            {
                label: 'Riwayat Aktivitas',
                href: '/admin/audit-logs',
                icon: History,
                section: 'LAPORAN & KEAMANAN',
                description: 'Audit log seluruh aktivitas admin dan perubahan data.',
            },
            {
                label: 'Keamanan Sistem',
                href: '/admin/security',
                icon: ShieldCheck,
                section: 'LAPORAN & KEAMANAN',
                description: 'Security events, login history, dan verifikasi integritas.',
            },
        ],
    },
    {
        title: 'PENGATURAN',
        items: [
            {
                label: 'Ganti Password',
                href: '/admin/password',
                icon: KeyRound,
                section: 'PENGATURAN',
                description: 'Perbarui password akun Super Admin yang sedang digunakan.',
            },
            {
                label: 'Pengguna',
                href: '/admin/users',
                icon: Users,
                section: 'PENGATURAN',
                description: 'Kelola admin internal dan angkat pengguna/partner menjadi admin.',
            },
            {
                label: 'Hak Akses',
                href: '/admin/roles',
                icon: ShieldEllipsis,
                section: 'PENGATURAN',
                description: 'Atur permission untuk setiap role internal.',
            },
        ],
    },
];

const ALL_ADMIN_ITEMS = ADMIN_SECTIONS.flatMap((s) => s.items);

export default function AdminLayout({ children }: { children: ReactNode }) {
    const { url, props } = usePage<SharedProps>();
    const user = props.auth?.user;
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [paletteOpen, setPaletteOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [unreadChat, setUnreadChat] = useState(props.chatUnreadCount ?? 0);

    useEffect(() => {
        setUnreadChat(props.chatUnreadCount ?? 0);
    }, [props.chatUnreadCount]);

    useEffect(() => {
        if (props.flash?.success) {
            toast.success(props.flash.success);
        }
        if (props.flash?.error) {
            toast.error(props.flash.error);
        }
    }, [props.flash?.success, props.flash?.error]);

    const pathname = url.split('?')[0];

    useEffect(() => {
        if (pathname === '/admin/chat') return;
        const echo = getEcho();
        if (!echo) return;

        const channel = echo.private('admin.chat.inbox');
        channel.listen(
            '.chat.message.sent',
            (event: { message?: { sender?: string } }) => {
                if (event.message?.sender === 'partner') {
                    setUnreadChat((c) => c + 1);
                }
            },
        );
        return () => {
            echo.leave('admin.chat.inbox');
        };
    }, [pathname]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setPaletteOpen((prev) => !prev);
            } else if (e.key === 'Escape') {
                setPaletteOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const filteredItems = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return ALL_ADMIN_ITEMS;
        return ALL_ADMIN_ITEMS.filter(
            (item) =>
                item.label.toLowerCase().includes(q) ||
                item.section.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q),
        );
    }, [query]);

    const navigateFromPalette = (href: string) => {
        setPaletteOpen(false);
        setQuery('');
        router.visit(href);
    };

    const isItemActive = (href: string) => {
        if (href === '/admin') {
            return pathname === '/admin';
        }
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const renderNav = (compact: boolean) => (
        <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-3">
            {ADMIN_SECTIONS.map((section) => (
                <div key={section.title}>
                    {!compact && (
                        <div className="mb-1.5 px-3 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            {section.title}
                        </div>
                    )}
                    <div className="space-y-1">
                        {section.items.map((item) => {
                            const Icon = item.icon;
                            const active = isItemActive(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    prefetch="hover"
                                    cacheFor="20s"
                                    onClick={() => setMobileOpen(false)}
                                    title={compact ? item.label : undefined}
                                    className={cn(
                                        'group flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium transition-all duration-150',
                                        active
                                            ? 'bg-[#007bff] text-white shadow-[0_4px_12px_rgba(0,123,255,0.28)]'
                                            : 'text-slate-600 hover:bg-slate-100/90 hover:text-slate-900',
                                        compact && 'justify-center px-2',
                                    )}
                                >
                                    <Icon
                                        className={cn(
                                            'size-[17px] shrink-0',
                                            active
                                                ? 'text-white'
                                                : 'text-slate-400 group-hover:text-slate-700',
                                        )}
                                    />
                                    {!compact && <span className="truncate">{item.label}</span>}
                                    {!compact && item.href === '/admin/chat' && unreadChat > 0 && (
                                        <span
                                            className={cn(
                                                'ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold',
                                                active
                                                    ? 'bg-white text-[#007bff]'
                                                    : 'bg-[#eff6ff] text-[#007bff]',
                                            )}
                                        >
                                            {unreadChat}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            ))}
        </nav>
    );

    return (
        <div className="flex min-h-screen overflow-x-clip bg-[#f8fafc] text-slate-900">
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Mobile Drawer */}
            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-slate-200/80 bg-white transition-transform duration-200 lg:hidden',
                    mobileOpen ? 'translate-x-0' : '-translate-x-full',
                )}
            >
                <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4">
                    <Link href="/admin" className="flex items-center gap-2.5">
                        <div className="flex size-9 items-center justify-center rounded-full bg-[#007bff] text-white shadow-xs">
                            <BookOpen className="size-4.5" />
                        </div>
                        <div className="leading-tight">
                            <div className="text-sm font-bold text-slate-900">Toko Buku Admin</div>
                            <div className="text-[11px] text-slate-500">Portal Operasional</div>
                        </div>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                    >
                        <X className="size-4" />
                    </button>
                </div>
                {renderNav(false)}
                <div className="p-3.5">
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                        <p className="text-[10.5px] font-bold tracking-wider text-slate-600 uppercase">
                            Hak Akses Akun
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                            Menu yang terlihat menyesuaikan tugas dan hak akses akun Anda.
                        </p>
                    </div>
                </div>
            </aside>

            {/* Desktop Sidebar */}
            <aside
                className={cn(
                    'sticky top-0 hidden h-screen shrink-0 flex-col border-r border-slate-200/80 bg-white transition-[width] duration-200 lg:flex',
                    collapsed ? 'w-[76px]' : 'w-[244px]',
                )}
            >
                <div className="flex h-16 items-center justify-between px-4">
                    <Link
                        href="/admin"
                        prefetch="hover"
                        className={cn('flex items-center gap-2.5 overflow-hidden', collapsed && 'justify-center')}
                    >
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#007bff] text-white shadow-[0_2px_8px_rgba(0,123,255,0.3)]">
                            <BookOpen className="size-[18px]" />
                        </div>
                        {!collapsed && (
                            <div className="min-w-0 leading-tight">
                                <div className="truncate text-[13.5px] font-bold text-slate-900">
                                    Toko Buku Admin
                                </div>
                                <div className="truncate text-[11px] text-slate-500">
                                    Portal Operasional
                                </div>
                            </div>
                        )}
                    </Link>
                    <button
                        type="button"
                        onClick={() => setCollapsed((v) => !v)}
                        aria-label="Toggle sidebar"
                        className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
                    >
                        {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
                    </button>
                </div>

                {renderNav(collapsed)}

                {!collapsed && (
                    <div className="p-3.5">
                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                            <p className="text-[10.5px] font-bold tracking-wider text-slate-600 uppercase">
                                Hak Akses Akun
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                                Menu yang terlihat menyesuaikan tugas dan hak akses akun Anda.
                            </p>
                        </div>
                    </div>
                )}
            </aside>

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 backdrop-blur-xs sm:gap-4 sm:px-6 lg:px-8">
                    <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
                            aria-label="Buka menu"
                        >
                            <Menu className="size-4.5" />
                        </button>

                        <button
                            type="button"
                            onClick={() => setPaletteOpen(true)}
                            className="flex h-9 min-w-0 flex-1 max-w-[260px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-left text-xs text-slate-500 transition hover:border-slate-300 hover:bg-white sm:h-10 sm:w-72 sm:max-w-none sm:flex-none sm:gap-3 sm:px-3.5"
                        >
                            <span className="flex min-w-0 items-center gap-2 truncate">
                                <Search className="size-4 shrink-0 text-slate-400" />
                                <span className="truncate">Cari menu...</span>
                            </span>
                            <kbd className="hidden rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 sm:inline-block">
                                Ctrl K
                            </kbd>
                        </button>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <div className="hidden text-right leading-tight sm:block">
                            <div className="text-xs font-semibold text-slate-900">
                                {user?.name ?? 'Super Admin'}
                            </div>
                            <div className="text-[11px] text-slate-500">
                                {user?.role_name ?? 'Super Admin'}
                            </div>
                        </div>

                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#e8f2ff] text-xs font-bold text-[#007bff]">
                            {user?.avatar_initial ?? 'S'}
                        </div>

                        <button
                            type="button"
                            onClick={() => router.post('/logout')}
                            aria-label="Keluar"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:px-3.5"
                        >
                            <LogOut className="size-3.5 shrink-0" />
                            <span className="hidden sm:inline">Keluar</span>
                        </button>
                    </div>
                </header>

                <main
                    className={cn(
                        'mx-auto w-full flex-1 px-3.5 sm:px-6 lg:px-8',
                        pathname === '/admin/chat'
                            ? 'max-w-[1440px] py-3 sm:py-4'
                            : 'max-w-[1320px] pt-4 pb-24 sm:py-6',
                    )}
                >
                    {children}
                </main>
            </div>

            <FloatingChatButton
                href="/admin/chat"
                label="Buka Chat Partner"
                unreadCount={unreadChat}
                hidden={pathname === '/admin/chat'}
            />

            {/* Command Palette Modal */}
            {paletteOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/35 px-3 pt-8 backdrop-blur-[2px] sm:px-4 sm:pt-16"
                    onClick={() => setPaletteOpen(false)}
                >
                    <div
                        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
                            <Search className="size-4.5 text-slate-400" />
                            <input
                                type="text"
                                autoFocus
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Cari halaman admin yang sudah tersedia..."
                                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                            />
                            <button
                                type="button"
                                onClick={() => setPaletteOpen(false)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="max-h-[65vh] overflow-y-auto p-2 sm:max-h-[400px]">
                            {filteredItems.length === 0 ? (
                                <div className="px-4 py-10 text-center text-sm text-slate-500">
                                    Halaman tidak ditemukan.
                                </div>
                            ) : (
                                filteredItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <button
                                            key={item.href}
                                            type="button"
                                            onClick={() => navigateFromPalette(item.href)}
                                            className="flex w-full items-start gap-3.5 rounded-xl px-3.5 py-3 text-left transition hover:bg-slate-50"
                                        >
                                            <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                                                <Icon className="size-4" />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-semibold text-slate-900">
                                                        {item.label}
                                                    </span>
                                                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                                                        {item.section}
                                                    </span>
                                                </div>
                                                <p className="mt-0.5 text-xs text-slate-500">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-[11px] text-slate-500">
                            Command menu hanya menampilkan halaman yang sudah siap dan sesuai permission.
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
