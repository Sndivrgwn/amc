import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    BookOpen,
    Building2,
    Calendar,
    ChevronRight,
    Globe,
    Minus,
    PackageCheck,
    Plus,
    Scale,
    ShoppingCart,
    Tag,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { BookCover } from '@/components/portal/book-cover';
import { useCart } from '@/contexts/cart-context';
import { formatRupiah, MOCK_BOOKS } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type Props = {
    slug?: string;
};

export default function PartnerDetailBuku({ slug }: Props) {
    const book =
        MOCK_BOOKS.find((b) => b.slug === slug) ?? MOCK_BOOKS[1];
    const { addItem } = useCart();

    const [variationModalOpen, setVariationModalOpen] = useState(false);
    const [selectedVarId, setSelectedVarId] = useState(
        book.variations?.[0]?.id ?? '',
    );
    const [qty, setQty] = useState(1);

    const activeVariation = book.variations?.find((v) => v.id === selectedVarId);
    const modalPrice = activeVariation?.price ?? book.price;
    const maxStock = activeVariation?.stock ?? book.stock;

    const handleAddToCartClick = () => {
        if (book.variations && book.variations.length > 0) {
            setVariationModalOpen(true);
            return;
        }
        addItem(book, 1, undefined, book.price);
        toast.success('Buku ditambahkan ke keranjang', {
            description: book.title,
            action: {
                label: 'Lihat Keranjang',
                onClick: () => router.visit('/partner/keranjang'),
            },
        });
    };

    const handleConfirmVariation = () => {
        addItem(book, qty, activeVariation?.label, modalPrice);
        setVariationModalOpen(false);
        toast.success('Buku ditambahkan ke keranjang', {
            description: `${book.title}${activeVariation ? ` (${activeVariation.label})` : ''} × ${qty}`,
            action: {
                label: 'Lihat Keranjang',
                onClick: () => router.visit('/partner/keranjang'),
            },
        });
    };

    return (
        <>
            <Head title={book.title} />

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <Link href="/partner/buku" className="hover:text-slate-900">
                    Daftar Buku
                </Link>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">{book.title}</span>
            </div>

            <Link
                href="/partner/buku"
                prefetch="hover"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
            >
                <ArrowLeft className="size-3.5" />
                <span>Kembali ke catalog</span>
            </Link>

            {/* Top 2-Column Layout */}
            <div className="mt-4 grid gap-5 lg:grid-cols-[1.45fr_1fr]">
                {/* Left Cover Showcase */}
                <div className="portal-card flex items-center justify-center bg-slate-50/40 p-6 sm:p-10">
                    <BookCover
                        book={book}
                        size="lg"
                        className="aspect-[4/4.3] w-full max-w-[460px] rounded-2xl shadow-lg"
                    />
                </div>

                {/* Right Purchase Panel */}
                <div className="portal-card h-fit p-6">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="portal-pill">Harga Retail</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                            <PackageCheck className="size-3.5" />
                            {book.stock} tersedia
                        </span>
                    </div>

                    <h1 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                        {book.title}
                    </h1>
                    <p className="mt-1 text-xs text-slate-500">{book.author}</p>

                    <div className="mt-4 rounded-2xl border border-[#dbeafe] bg-[#eff6ff]/70 p-4">
                        <p className="text-[10.5px] font-bold tracking-wider text-[#007bff] uppercase">
                            Harga Retail
                        </p>
                        <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950">
                            {book.maxPrice
                                ? `${formatRupiah(book.price)} - ${formatRupiah(book.maxPrice)}`
                                : formatRupiah(book.price)}
                        </p>
                        {book.variations && (
                            <p className="mt-1 text-[11.5px] text-slate-500">
                                Harga final mengikuti variasi yang dipilih.
                            </p>
                        )}
                    </div>

                    <div className="mt-4 space-y-2.5">
                        {[
                            { label: 'SKU', value: book.sku },
                            { label: 'ISBN', value: book.isbn },
                            { label: 'Kategori', value: book.category },
                            { label: 'Penerbit', value: book.publisher },
                        ].map((row) => (
                            <div
                                key={row.label}
                                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5 text-xs"
                            >
                                <span className="text-slate-500">{row.label}</span>
                                <span className="font-bold text-slate-900">
                                    {row.value}
                                </span>
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={handleAddToCartClick}
                        className="portal-btn-primary mt-5 flex h-11 w-full items-center justify-center gap-2 text-sm shadow-[0_6px_16px_rgba(0,123,255,0.28)]"
                    >
                        <ShoppingCart className="size-4" />
                        <span>Tambah ke Keranjang</span>
                    </button>
                </div>
            </div>

            {/* Tentang Buku */}
            <div className="portal-card mt-5 p-6">
                <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-[11px] font-semibold text-slate-600">
                    Deskripsi
                </span>
                <h2 className="mt-3 text-base font-bold text-slate-950">
                    Tentang Buku
                </h2>
                <p className="mt-3 text-sm font-medium text-slate-600">
                    **{book.title}**
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {book.description}
                </p>
            </div>

            {/* Informasi Buku */}
            <div className="portal-card mt-5 p-6">
                <h2 className="text-base font-bold text-slate-950">
                    Informasi Buku
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        { label: 'JUMLAH HALAMAN', value: book.pages, icon: BookOpen },
                        { label: 'TAHUN TERBIT', value: book.publishYear, icon: Calendar },
                        { label: 'BAHASA', value: book.language, icon: Globe },
                        { label: 'JENIS COVER', value: book.coverType, icon: Tag },
                        { label: 'BERAT', value: book.weight, icon: Scale },
                        { label: 'PENERBIT', value: book.publisher, icon: Building2 },
                    ].map((info) => {
                        const Icon = info.icon;
                        return (
                            <div
                                key={info.label}
                                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                            >
                                <Icon className="size-4 text-[#007bff]" />
                                <p className="mt-2.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                    {info.label}
                                </p>
                                <p className="mt-1 text-sm font-bold text-slate-900">
                                    {info.value}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Pilih Variasi Modal (User/tambah_buku_ke_keranjang.png) */}
            {variationModalOpen && book.variations && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
                    onClick={() => setVariationModalOpen(false)}
                >
                    <div
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <h3 className="text-base font-bold text-slate-950">
                                    Pilih Variasi
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    Pilih variasi {book.title} sebelum menambahkan ke keranjang.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setVariationModalOpen(false)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="mt-5 border-t border-slate-100 pt-4">
                            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                                Edisi
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                                {book.variations.map((v) => (
                                    <button
                                        key={v.id}
                                        type="button"
                                        onClick={() => setSelectedVarId(v.id)}
                                        className={cn(
                                            'rounded-xl border px-3.5 py-2 text-xs font-semibold transition',
                                            selectedVarId === v.id
                                                ? 'border-[#007bff] bg-[#eff6ff] text-[#007bff]'
                                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                                        )}
                                    >
                                        {v.label}
                                    </button>
                                ))}
                            </div>

                            <div className="mt-4 rounded-xl border border-[#dbeafe] bg-[#eff6ff]/70 p-4">
                                <p className="text-[10.5px] font-bold tracking-wider text-[#007bff] uppercase">
                                    Harga Retail
                                </p>
                                <p className="mt-1 text-xl font-extrabold text-slate-950">
                                    {formatRupiah(modalPrice)}
                                </p>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold text-slate-800">
                                        Jumlah
                                    </p>
                                    <p className="text-[11px] text-slate-400">
                                        Maksimal {maxStock}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQty((q) => Math.max(1, q - 1))
                                        }
                                        className="flex size-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                                    >
                                        <Minus className="size-3.5" />
                                    </button>
                                    <span className="w-8 text-center text-sm font-bold text-slate-900">
                                        {qty}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQty((q) => Math.min(maxStock, q + 1))
                                        }
                                        className="flex size-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                                    >
                                        <Plus className="size-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button
                                    type="button"
                                    onClick={handleConfirmVariation}
                                    className="portal-btn-primary px-5 py-2.5 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                                >
                                    Tambahkan ke Keranjang
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
