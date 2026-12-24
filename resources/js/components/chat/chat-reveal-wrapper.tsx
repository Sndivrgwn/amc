import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { CHAT_REVEAL_STORAGE_KEY } from '@/components/chat/floating-chat-button';
import { cn } from '@/lib/utils';

type RevealOrigin = {
    x: number;
    y: number;
};

export function ChatRevealWrapper({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    const [origin, setOrigin] = useState<RevealOrigin | null>(null);
    const [animating, setAnimating] = useState(false);

    useEffect(() => {
        try {
            const raw = window.sessionStorage.getItem(CHAT_REVEAL_STORAGE_KEY);
            if (!raw) {
                return;
            }
            window.sessionStorage.removeItem(CHAT_REVEAL_STORAGE_KEY);
            const parsed = JSON.parse(raw) as { x?: number; y?: number; ts?: number };
            if (
                typeof parsed.x === 'number' &&
                typeof parsed.y === 'number' &&
                typeof parsed.ts === 'number' &&
                Date.now() - parsed.ts < 3500
            ) {
                setOrigin({ x: parsed.x, y: parsed.y });
                setAnimating(true);

                const timer = window.setTimeout(() => {
                    setAnimating(false);
                }, 680);
                return () => window.clearTimeout(timer);
            }
        } catch {
            // Ignore malformed storage
        }
    }, []);

    const style = origin
        ? ({
              '--chat-reveal-x': `${origin.x}px`,
              '--chat-reveal-y': `${origin.y}px`,
          } as CSSProperties)
        : undefined;

    return (
        <div
            style={style}
            className={cn(
                'relative',
                animating && 'chat-circle-reveal',
                className,
            )}
        >
            {animating && origin && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
                >
                    <span
                        className="chat-reveal-ring fixed rounded-full border-2 border-[#007bff]/35 bg-[#007bff]/10"
                        style={{
                            left: origin.x,
                            top: origin.y,
                        }}
                    />
                </div>
            )}
            {children}
        </div>
    );
}
