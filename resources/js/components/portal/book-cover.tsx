import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

type BookCoverProps = {
    title: string;
    category?: string;
    language?: string;
    pages?: string;
    imageUrl?: string | null;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
};

const GRADIENTS = [
    'from-amber-600 via-sky-600 to-indigo-900',
    'from-rose-500 via-amber-500 to-emerald-600',
    'from-amber-800 via-yellow-700 to-stone-900',
    'from-sky-700 via-blue-800 to-slate-900',
    'from-emerald-500 via-teal-500 to-blue-600',
    'from-indigo-600 via-violet-600 to-fuchsia-700',
];

function pickGradient(seed: string): string {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        hash = (hash * 31 + seed.charCodeAt(i)) % GRADIENTS.length;
    }
    return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

export function BookCover({
    title,
    category = 'BUKU',
    language = 'INDONESIA',
    pages = '',
    imageUrl,
    className,
    size = 'md',
}: BookCoverProps) {
    if (imageUrl) {
        return (
            <img
                src={imageUrl}
                alt={title}
                loading="lazy"
                className={cn('object-cover', className)}
            />
        );
    }

    if (title.toLowerCase() === 'sdsds') {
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
                'relative overflow-hidden bg-gradient-to-br text-white select-none',
                pickGradient(title),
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
                        {category}
                    </span>
                )}
                <div className="my-auto text-center">
                    <p
                        className={cn(
                            'font-extrabold tracking-tight drop-shadow-xs',
                            size === 'sm' && 'line-clamp-2 text-[8px] leading-tight',
                            size === 'md' && 'line-clamp-3 text-base leading-snug',
                            size === 'lg' && 'text-2xl leading-tight sm:text-3xl',
                        )}
                    >
                        {title}
                    </p>
                    {size === 'lg' && (
                        <p className="mt-2 text-xs font-medium text-white/80">
                            {language} {pages ? `· ${pages}` : ''}
                        </p>
                    )}
                </div>
                {size !== 'sm' && (
                    <div className="flex items-center justify-between text-[10px] font-medium text-white/80">
                        <span>{language}</span>
                        <span>{pages}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
