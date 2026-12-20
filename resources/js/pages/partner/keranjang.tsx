import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    ChevronRight,
    Minus,
    Plus,
    ShieldCheck,
    ShoppingCart,
    Trash2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { BookCover } from '@/components/portal/book-cover';
import { formatRupiah } from '@/data/mock-data';

type CartItemRow = {
    id: number;
    book_id: string;
    title: string;
    category: string;
    language: string;
    pages: string;
    image_url?: string | null;
    variation_label?: string | null;
    unit_price: number;
    qty: number;
    subtotal: number;
    available_stock: number;
};

type Props = {
    items: CartItemRow[];
};

function getXsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : '';
}

export default function PartnerKeranjang({ items }: Props) {
    const [localItems, setLocalItems] = useState<CartItemRow[]>(items);
    const debounceTimers = useRef<Record<number, ReturnType<typeof setTimeout>>>({});

    useEffect(() => {
        setLocalItems(items);
    }, [items]);

    useEffect(() => {
        const timers = debounceTimers.current;
        return () => {
            Object.values(timers).forEach(clearTimeout);
        };
    }, []);

    const totalQty = localItems.reduce((sum, item) => sum + item.qty, 0);
    const totalTypes = localItems.length;
    const subtotal = localItems.reduce(
        (sum, item) => sum + item.unit_price * item.qty,
        0,
    );

    const updateQty = (item: CartItemRow, nextQty: number) => {
        const clamped = Math.max(1, Math.min(nextQty, Math.max(1, item.available_stock)));
        if (clamped === item.qty) return;

        // Instant 0ms optimistic UI update
        setLocalItems((prev) =>
            prev.map((row) =>
                row.id === item.id
                    ? { ...row, qty: clamped, subtotal: row.unit_price * clamped }
                    : row,
            ),
        );

        // Debounce rapid +/- clicks into 1 single lightweight PATCH request
        if (debounceTimers.current[item.id]) {
            clearTimeout(debounceTimers.current[item.id]);
        }

        debounceTimers.current[item.id] = setTimeout(() => {
            void fetch(`/partner/keranjang/items/${item.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-XSRF-TOKEN': getXsrfToken(),
                },
                credentials: 'same-origin',
                body: JSON.stringify({ qty: clamped }),
            }).then((res) => {
                if (!res.ok) {
                    toast.error('Gagal memperbarui jumlah buku.');
                    router.reload({ only: ['items', 'cartCount'] });
                }
            });
        }, 250);
    };

    const removeItem = (id: number) => {
        if (debounceTimers.current[id]) {
            clearTimeout(debounceTimers.current[id]);
        }
        // Instant 0ms optimistic removal
        setLocalItems((prev) => prev.filter((row) => row.id !== id));
        toast.success('Item dihapus dari keranjang.');

        void fetch(`/partner/keranjang/items/${id}`, {
            method: 'DELETE',
            headers: {
                Accept: 'application/json',
                'X-XSRF-TOKEN': getXsrfToken(),
            },
            credentials: 'same-origin',
        });
    };

    const clearCart = () => {
        Object.values(debounceTimers.current).forEach(clearTimeout);
        setLocalItems([]);
        toast.success('Keranjang dikosongkan.');

        void fetch('/partner/keranjang', {
            method: 'DELETE',
            headers: {
                Accept: 'application/json',
                'X-XSRF-TOKEN': getXsrfToken(),
            },
            credentials: 'same-origin',
        });
    };

    const checkCart = () => {
        router.post('/partner/keranjang/check', {}, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Keranjang Partner" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Keranjang</span>
            </div>

            <Link
                href="/partner/buku"
                prefetch="hover"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
            >
                <ArrowLeft className="size-3.5" />
                <span>Kembali ke Daftar Buku</span>
            </Link>

            <div className="mt-4">
                <span className="portal-pill">
                    <ShoppingCart className="size-3.5" />
                    <span>Keranjang</span>
                </span>
                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Keranjang Partner
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Atur jumlah buku lalu periksa harga dan ketersediaan stok sebelum membuat pesanan.
                </p>
            </div>

            {localItems.length === 0 ? (
                <div className="portal-card mt-6 p-6">
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/40 px-6 py-16 text-center">
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                            <ShoppingCart className="size-5" />
                        </div>
                        <h2 className="mt-4 text-base font-bold text-slate-950">
                            Keranjang masih kosong
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Tambahkan buku dari daftar buku untuk mulai membuat pesanan.
                        </p>
                        <Link
                            href="/partner/buku"
                            prefetch="hover"
                            className="portal-btn-primary mt-6 inline-flex items-center px-5 py-2.5 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                        >
                            Lihat Daftar Buku
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="mt-6 grid gap-5 lg:grid-cols-[1.6fr_340px]">
                    <div className="space-y-4">
                        {localItems.map((item) => (
                            <div key={item.id} className="portal-card p-5">
                                <div className="flex flex-col gap-4 sm:flex-row">
                                    <BookCover
                                        title={item.title}
                                        category={item.category}
                                        language={item.language}
                                        pages={item.pages}
                                        imageUrl={item.image_url}
                                        className="h-32 w-28 shrink-0 rounded-xl"
                                    />

                                    <div className="flex min-w-0 flex-1 flex-col">
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                            <div>
                                                <h3 className="text-base font-bold text-slate-950">
                                                    {item.title}
                                                </h3>
                                                <p className="text-xs text-slate-400">
                                                    Stok tersedia: {item.available_stock}
                                                </p>
                                            </div>
                                            <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                                                Produk dipilih
                                            </span>
                                        </div>

                                        {item.variation_label && (
                                            <span className="mt-2.5 inline-block w-fit rounded-lg bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#007bff]">
                                                Variasi: {item.variation_label}
                                            </span>
                                        )}

                                        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                                            <div className="rounded-xl bg-slate-50 p-3">
                                                <p className="text-[11px] text-slate-400">
                                                    Harga Retail
                                                </p>
                                                <p className="mt-0.5 text-sm font-bold text-slate-950">
                                                    {formatRupiah(item.unit_price)}
                                                </p>
                                            </div>
                                            <div className="rounded-xl bg-slate-50 p-3">
                                                <p className="text-[11px] text-slate-400">
                                                    Subtotal
                                                </p>
                                                <p className="mt-0.5 text-sm font-bold text-slate-950">
                                                    {formatRupiah(item.unit_price * item.qty)}
                                                </p>
                                            </div>
                                            <div className="rounded-xl bg-slate-50 p-3">
                                                <p className="text-[11px] text-slate-400">
                                                    Quantity
                                                </p>
                                                <p className="mt-0.5 text-sm font-bold text-slate-950">
                                                    {item.qty}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between pt-1">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQty(item, item.qty - 1)
                                                    }
                                                    className="flex size-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 active:scale-95"
                                                >
                                                    <Minus className="size-3.5" />
                                                </button>
                                                <span className="flex h-8 min-w-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-xs font-bold text-slate-900">
                                                    {item.qty}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQty(item, item.qty + 1)
                                                    }
                                                    className="flex size-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 active:scale-95"
                                                >
                                                    <Plus className="size-3.5" />
                                                </button>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => removeItem(item.id)}
                                                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-rose-50 hover:text-rose-600"
                                            >
                                                <Trash2 className="size-3.5" />
                                                <span>Hapus</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="portal-card h-fit p-5">
                        <h2 className="text-base font-bold text-slate-950">
                            Ringkasan Keranjang
                        </h2>

                        <div className="mt-4 rounded-xl bg-slate-50/80 p-4">
                            <div className="flex items-center justify-between text-xs text-slate-600">
                                <span>Total Buku</span>
                                <span className="font-bold text-slate-900">
                                    {totalQty} item
                                </span>
                            </div>
                            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-600">
                                <span>Jenis buku</span>
                                <span className="font-bold text-slate-900">
                                    {totalTypes} buku
                                </span>
                            </div>
                            <div className="mt-3.5 flex items-center justify-between border-t border-slate-200/80 pt-3.5">
                                <span className="text-xs font-medium text-slate-600">
                                    Subtotal
                                </span>
                                <span className="text-base font-extrabold text-slate-950">
                                    {formatRupiah(subtotal)}
                                </span>
                            </div>
                        </div>

                        <div className="mt-4 space-y-2.5">
                            <button
                                type="button"
                                onClick={checkCart}
                                className="portal-btn-primary flex h-10 w-full items-center justify-center gap-2 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.22)]"
                            >
                                <ShieldCheck className="size-4" />
                                <span>Periksa Keranjang</span>
                            </button>

                            <Link
                                href="/partner/buat-pesanan"
                                prefetch="hover"
                                className="portal-btn-primary flex h-10 w-full items-center justify-center text-xs shadow-[0_4px_12px_rgba(0,123,255,0.22)]"
                            >
                                Lanjut Buat Pesanan
                            </Link>

                            <button
                                type="button"
                                onClick={clearCart}
                                className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                <Trash2 className="size-3.5" />
                                <span>Kosongkan Keranjang</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
