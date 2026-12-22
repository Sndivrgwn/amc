import { ChevronDown, Loader2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type RegionOption = {
    code: string;
    name: string;
};

type Props = {
    value: string;
    onChange: (name: string, code: string | null) => void;
    options: RegionOption[];
    placeholder: string;
    disabled?: boolean;
    loading?: boolean;
};

export function RegionCombobox({
    value,
    onChange,
    options,
    placeholder,
    disabled = false,
    loading = false,
}: Props) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState(value);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setQuery(value);
    }, [value]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () =>
            document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q || q === value.trim().toLowerCase()) {
            return options.slice(0, 60);
        }
        return options
            .filter((opt) => opt.name.toLowerCase().includes(q))
            .slice(0, 60);
    }, [options, query, value]);

    return (
        <div ref={containerRef} className="relative mt-1.5">
            <div className="relative flex items-center">
                <input
                    type="text"
                    value={disabled ? '' : query}
                    disabled={disabled}
                    placeholder={loading ? 'Memuat data...' : placeholder}
                    onFocus={() => {
                        if (!disabled) setOpen(true);
                    }}
                    onChange={(e) => {
                        const next = e.target.value;
                        setQuery(next);
                        setOpen(true);
                        onChange(next, null);
                    }}
                    className={cn(
                        'h-10 w-full rounded-xl border px-3.5 pr-9 text-sm transition focus:outline-none',
                        disabled
                            ? 'cursor-not-allowed border-slate-200 bg-slate-100/80 text-slate-400 placeholder:text-slate-400'
                            : 'border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#007bff]',
                    )}
                />

                {!disabled && query && !loading && (
                    <button
                        type="button"
                        onClick={() => {
                            setQuery('');
                            onChange('', null);
                            setOpen(false);
                        }}
                        aria-label="Hapus pilihan"
                        className="absolute right-7 rounded p-0.5 text-slate-400 hover:text-slate-600"
                    >
                        <X className="size-3.5" />
                    </button>
                )}

                <span className="pointer-events-none absolute right-3 text-slate-400">
                    {loading ? (
                        <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                        <ChevronDown className="size-3.5" />
                    )}
                </span>
            </div>

            {open && !disabled && (
                <div className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                    {loading ? (
                        <div className="px-3.5 py-2.5 text-xs text-slate-400">
                            Memuat daftar wilayah...
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="px-3.5 py-2.5 text-xs text-slate-400">
                            Tidak ditemukan. Anda tetap dapat mengetik manual.
                        </div>
                    ) : (
                        filtered.map((opt) => (
                            <button
                                key={opt.code}
                                type="button"
                                onMouseDown={(e) => {
                                    e.preventDefault();
                                    setQuery(opt.name);
                                    onChange(opt.name, opt.code);
                                    setOpen(false);
                                }}
                                className={cn(
                                    'flex w-full items-center px-3.5 py-2 text-left text-xs transition hover:bg-[#eff6ff] hover:text-[#007bff]',
                                    opt.name === value
                                        ? 'bg-[#eff6ff] font-semibold text-[#007bff]'
                                        : 'text-slate-700',
                                )}
                            >
                                {opt.name}
                            </button>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
