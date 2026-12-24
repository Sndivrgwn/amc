import { Link, router, usePage } from '@inertiajs/react';
import {
    BarChart3,
    Bell,
    BookOpen,
    Building2,
    CreditCard,
    FileText,
    LayoutGrid,
    LogOut,
    Menu,
    MessageSquare,
    PanelLeftClose,
    PanelLeftOpen,
    Percent,
    ShoppingBag,
    ShoppingCart,
    Wallet,
    X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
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
    cartCount?: number;
    chatUnreadCount?: number;
    flash?: {
        success?: string | null;
        error?: string | null;
    };
};

type NavItem = {
    label: string;
    href: string;
    icon: typeof LayoutGrid;
    matchPrefix?: boolean;
};

const PARTNER_NAV: NavItem[] = [
    { label: 'Beranda', href: '/partner', icon: LayoutGrid },
    { label: 'Profil Usaha', href: '/partner/profil', icon: Building2 },
    { label: 'Kredit', href: '/partner/kredit', icon: Wallet },
    { label: 'Daftar Buku', href: '/partner/buku', icon: BookOpen, matchPrefix: true },
    { label: 'Keranjang', href: '/partner/keranjang', icon: ShoppingCart },
    { label: 'Buat Pesanan', href: '/partner/buat-pesanan', icon: CreditCard },
    { label: 'Pesanan Saya', href: '/partner/pesanan', icon: ShoppingBag, matchPrefix: true },
    { label: 'Invoice & Pembayaran', href: '/partner/invoice', icon: FileText, matchPrefix: true },
    { label: 'Tagihan Saya', href: '/partner/tagihan', icon: Percent },
    { label: 'Pengingat Tagihan', href: '/partner/pengingat', icon: Bell },
    { label: 'Laporan', href: '/partner/laporan', icon: BarChart3 },
    { label: 'Chat Admin', href: '/partner/chat', icon: MessageSquare },
];

export default function PartnerLayout({ children }: { children: ReactNode }) {
    const page = usePage<SharedProps>();
    const { url, props } = page;
    const user = props.auth?.user;
    const totalQty = props.cartCount ?? 0;

    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [unreadChat, setUnreadChat] = useState(props.chatUnreadCount ?? 0);

    useEffect(() => {
        setUnreadChat(props.chatUnreadCount ?? 0);
    }, [props.chatUnreadCount]);

    const pathname = url.split('?')[0];

    useEffect(() => {
        if (!user?.id || pathname === '/partner/chat') return;
        const echo = getEcho();
        if (!echo) return;

        const channelName = `partner.chat.${user.id}`;
        const channel = echo.private(channelName);
        channel.listen(
            '.chat.message.sent',
            (event: { message?: { sender?: string } }) => {
                if (
                    event.message?.sender === 'admin' ||
                    event.message?.sender === 'ai'
                ) {
                    setUnreadChat((c) => c + 1);
                }
            },
        );
        return () => {
            echo.leave(channelName);
        };
    }, [user?.id, pathname]);

    useEffect(() => {
        if (props.flash?.success) {
            toast.success(props.flash.success);
        }
        if (props.flash?.error) {
            toast.error(props.flash.error);
        }
    }, [props.flash?.success, props.flash?.error]);

    const isActive = (item: NavItem) => {
        if (item.matchPrefix) {
            return pathname === item.href || pathname.startsWith(`${item.href}/`);
        }
        return pathname === item.href;
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    const renderNav = (compact: boolean) => (
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
            {PARTNER_NAV.map((item) => {
                const Icon = item.icon;
                const active = isActive(item);
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        prefetch="hover"
                        cacheFor="30s"
                        onClick={() => setMobileOpen(false)}
                        title={compact ? item.label : undefined}
                        className={cn(
                            'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-all duration-150',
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
                        {!compact && item.href === '/partner/keranjang' && totalQty > 0 && (
                            <span
                                className={cn(
                                    'ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold',
                                    active
                                        ? 'bg-white/20 text-white'
                                        : 'bg-[#eff6ff] text-[#007bff]',
                                )}
                            >
                                {totalQty}
                            </span>
                        )}
                        {!compact && item.href === '/partner/chat' && unreadChat > 0 && (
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

            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-slate-200/80 bg-white transition-transform duration-200 lg:hidden',
                    mobileOpen ? 'translate-x-0' : '-translate-x-full',
                )}
            >
                <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4">
                    <Link href="/partner" className="flex items-center gap-2.5">
                        <div className="flex size-9 items-center justify-center rounded-full bg-[#007bff] text-white shadow-xs">
                            <BookOpen className="size-4.5" />
                        </div>
                        <div className="leading-tight">
                            <div className="text-sm font-bold text-slate-900">
                                Portal Partner
                            </div>
                            <div className="text-[11px] text-slate-500">
                                Pesanan &amp; Pembayaran
                            </div>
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
                <div className="p-3">
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                        <p className="text-[10.5px] font-bold tracking-wider text-slate-600 uppercase">
                            Akun Partner
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                            Menu yang tersedia mengikuti akses akun Anda.
                        </p>
                    </div>
                </div>
            </aside>

            <aside
                className={cn(
                    'sticky top-0 hidden h-screen shrink-0 flex-col border-r border-slate-200/80 bg-white transition-[width] duration-200 lg:flex',
                    collapsed ? 'w-[76px]' : 'w-[244px]',
                )}
            >
                <div className="flex h-16 items-center justify-between px-4">
                    <Link
                        href="/partner"
                        prefetch="hover"
                        className={cn(
                            'flex items-center gap-2.5 overflow-hidden',
                            collapsed && 'justify-center',
                        )}
                    >
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#007bff] text-white shadow-[0_2px_8px_rgba(0,123,255,0.3)]">
                            <BookOpen className="size-[18px]" />
                        </div>
                        {!collapsed && (
                            <div className="min-w-0 leading-tight">
                                <div className="truncate text-[13.5px] font-bold text-slate-900">
                                    Portal Partner
                                </div>
                                <div className="truncate text-[11px] text-slate-500">
                                    Pesanan &amp; Pembayaran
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
                        {collapsed ? (
                            <PanelLeftOpen className="size-4" />
                        ) : (
                            <PanelLeftClose className="size-4" />
                        )}
                    </button>
                </div>

                {renderNav(collapsed)}

                {!collapsed && (
                    <div className="p-3.5">
                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                            <p className="text-[10.5px] font-bold tracking-wider text-slate-600 uppercase">
                                Akun Partner
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                                Menu yang tersedia mengikuti akses akun Anda.
                            </p>
                        </div>
                    </div>
                )}
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 backdrop-blur-xs sm:gap-4 sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
                            aria-label="Buka menu"
                        >
                            <Menu className="size-4.5" />
                        </button>
                        <div className="min-w-0 leading-tight">
                            <div className="truncate text-[13.5px] font-bold text-slate-900">
                                Portal Partner
                            </div>
                            <div className="truncate text-[11px] text-slate-500">
                                Pesanan &amp; Pembayaran
                            </div>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <div className="hidden text-right leading-tight sm:block">
                            <div className="text-xs font-semibold text-slate-900">
                                {user?.username ?? user?.name ?? 'Partner'}
                            </div>
                            <div className="text-[11px] text-slate-500">
                                {user?.role_name ?? 'Pengguna'}
                            </div>
                        </div>

                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#e8f2ff] text-xs font-bold text-[#007bff]">
                            {user?.avatar_initial ?? 'P'}
                        </div>

                        <button
                            type="button"
                            onClick={handleLogout}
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
                        pathname === '/partner/chat'
                            ? 'max-w-[1440px] py-3 sm:py-4'
                            : 'max-w-[1320px] pt-4 pb-24 sm:py-6',
                    )}
                >
                    {children}
                </main>
            </div>

            <FloatingChatButton
                href="/partner/chat"
                label="Buka Chat Admin"
                unreadCount={unreadChat}
                hidden={pathname === '/partner/chat'}
            />
        </div>
    );
}
