import { router } from '@inertiajs/react';
import { MessageSquare } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export const CHAT_REVEAL_STORAGE_KEY = 'amc_chat_reveal_origin';

type FloatingChatButtonProps = {
    href: string;
    label?: string;
    unreadCount?: number;
    hidden?: boolean;
};

export function FloatingChatButton({
    href,
    label = 'Buka Chat',
    unreadCount = 0,
    hidden = false,
}: FloatingChatButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [expandingOrigin, setExpandingOrigin] = useState<{
        x: number;
        y: number;
    } | null>(null);

    // Reset animation state whenever the button hides (e.g. arrived on chat page)
    useEffect(() => {
        if (hidden && expandingOrigin) {
            setExpandingOrigin(null);
        }
    }, [hidden, expandingOrigin]);

    if (hidden) {
        return null;
    }

    const handlePrefetch = () => {
        try {
            router.prefetch(href, { method: 'get' }, { cacheFor: '30s' });
        } catch {
            // Ignore prefetch errors if unsupported
        }
    };

    const handleClick = () => {
        if (expandingOrigin) {
            return;
        }

        const rect = buttonRef.current?.getBoundingClientRect();
        const x = rect
            ? Math.round(rect.left + rect.width / 2)
            : window.innerWidth - 52;
        const y = rect
            ? Math.round(rect.top + rect.height / 2)
            : window.innerHeight - 52;

        try {
            window.sessionStorage.setItem(
                CHAT_REVEAL_STORAGE_KEY,
                JSON.stringify({ x, y, ts: Date.now() }),
            );
        } catch {
            // Ignore storage errors
        }

        setExpandingOrigin({ x, y });

        window.setTimeout(() => {
            router.visit(href);
        }, 190);

        // Safety cleanup so the overlay never stays stuck if navigation completes or aborts
        window.setTimeout(() => {
            setExpandingOrigin(null);
        }, 520);
    };

    return (
        <>
            {expandingOrigin && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
                >
                    <span
                        className="chat-fab-launch-circle fixed rounded-full bg-[#007bff]"
                        style={{
                            left: expandingOrigin.x,
                            top: expandingOrigin.y,
                        }}
                    />
                </div>
            )}

            <button
                ref={buttonRef}
                type="button"
                onClick={handleClick}
                onMouseEnter={handlePrefetch}
                onFocus={handlePrefetch}
                aria-label={label}
                title={label}
                className={cn(
                    'group fixed right-4 bottom-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#007bff] text-white sm:right-6 sm:bottom-6 sm:size-14',
                    'shadow-[0_10px_28px_rgba(0,123,255,0.42),0_2px_8px_rgba(0,123,255,0.28)]',
                    'ring-4 ring-white/85 transition-all duration-200',
                    'hover:scale-105 hover:bg-[#0069d9] hover:shadow-[0_14px_34px_rgba(0,123,255,0.5)]',
                    'active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#007bff]/40',
                    expandingOrigin && 'scale-90 opacity-0',
                )}
            >
                <span className="pointer-events-none absolute inset-0 rounded-full bg-[#007bff]/35 transition-transform duration-300 group-hover:scale-125 group-hover:opacity-0" />
                <MessageSquare className="relative size-5 stroke-[2.1] transition-transform duration-200 group-hover:scale-105 sm:size-6" />

                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-rose-500 px-1 text-[10.5px] font-bold text-white shadow-xs">
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>
        </>
    );
}
