import { BookOpen } from 'lucide-react';
import type { BookItem } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type BookCoverProps = {
    book: BookItem;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
};

export function BookCover({ book, className, size = 'md' }: BookCoverProps) {
    if (!book.hasImage) {
        return (
            <div
                className={cn(
                    'flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400',
                    className,
                )}
            >
                <BookOpen
                    className={cn(
                        size === 'sm' ? 'size-4' : size === 'lg' ? 'size-12' : 'size-8',
                    )}
                />
            </div>
        );
    }

    return (
        <div
            className={cn(
                'relative overflow-hidden bg-gradient-to-br select-none',
                book.coverGradient,
                className,
            )}
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_55%)]" />
            <div
                className={cn(
                    'relative flex h-full w-full flex-col justify-between p-3',
                    size === 'sm' && 'p-1.5',
                    size === 'lg' && 'p-8',
                )}
            >
                {size !== 'sm' && (
                    <span className="inline-block w-fit rounded-md bg-black/25 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-white/90 uppercase backdrop-blur-xs">
                        {book.category}
                    </span>
                )}
                <div className={cn('my-auto text-center', book.coverAccent)}>
                    <p
                        className={cn(
                            'font-extrabold tracking-tight drop-shadow-xs',
                            size === 'sm' && 'line-clamp-2 text-[8px] leading-tight',
                            size === 'md' && 'line-clamp-3 text-base leading-snug',
                            size === 'lg' && 'text-2xl leading-tight sm:text-3xl',
                        )}
                    >
                        {book.coverBadgeText ?? book.title}
                    </p>
                    {size === 'lg' && (
                        <p className="mt-2 text-xs font-medium text-white/80">
                            {book.language} · {book.coverType}
                        </p>
                    )}
                </div>
                {size !== 'sm' && (
                    <div className="flex items-center justify-between text-[10px] font-medium text-white/80">
                        <span>{book.language}</span>
                        <span>{book.pages}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
