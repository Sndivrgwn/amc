import { Head, Link, router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, PackageCheck, RotateCcw, Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { BookCover } from '@/components/portal/book-cover';
import { formatRupiah } from '@/data/mock-data';

type BookCard = {
    id: string;
    title: string;
    author: string;
    category: string;
    sku: string;
    price: number;
    price_label: string;
    stock: number;
    language: string;
    pages: string;
    image_url?: string | null;
};

type Props = {
    books: {
        data: BookCard[];
        current_page: number;
        last_page: number;
        total: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    filters: {
        search: string;
    };
};

export default function PartnerDaftarBuku({ books, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        router.get('/partner/buku', { search }, { preserveState: true, replace: true });
    };

    const handleReset = () => {
        setSearch('');
        router.get('/partner/buku', {}, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Catalog Buku Partner" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Daftar Buku</span>
            </div>

            <div className="mt-4">
                <span className="portal-pill">Daftar Buku</span>
                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Catalog Buku Partner
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Harga pada halaman ini berasal dari endpoint catalog khusus partner. Harga yang ditampilkan adalah harga khusus Partner dari sistem.
                </p>
            </div>

            <form
                onSubmit={handleSearch}
                className="portal-card mt-5 flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center"
            >
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari judul, SKU, atau ISBN..."
                        className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:bg-white focus:outline-none"
                    />
                </div>
                <button
                    type="submit"
                    className="portal-btn-primary h-10 px-4 text-xs"
                >
                    Cari
                </button>
                <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                    <RotateCcw className="size-3.5" />
                    <span>Reset</span>
                </button>
            </form>

            <div className="mt-6">
                <h2 className="text-sm font-bold text-slate-900">Daftar Buku</h2>
                <p className="text-xs text-slate-500">
                    {books.total} buku ditemukan
                </p>
            </div>

            {books.data.length === 0 ? (
                <div className="portal-card mt-4 p-12 text-center">
                    <p className="text-sm font-semibold text-slate-800">
                        Buku tidak ditemukan
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        Coba gunakan kata kunci judul, kategori, atau SKU lainnya.
                    </p>
                </div>
            ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {books.data.map((book) => (
                        <Link
                            key={book.id}
                            href={`/partner/buku/${book.id}`}
                            prefetch="hover"
                            className="group portal-card flex flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-[#007bff]/40 hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)]"
                        >
                            <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                                <BookCover
                                    title={book.title}
                                    category={book.category}
                                    language={book.language}
                                    pages={book.pages}
                                    imageUrl={book.image_url}
                                    className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
                                />
                                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 shadow-xs backdrop-blur-xs">
                                    <PackageCheck className="size-3 text-emerald-600" />
                                    {book.stock} tersedia
                                </span>
                            </div>

                            <div className="flex flex-1 flex-col p-4">
                                <span className="inline-block w-fit rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                                    {book.category}
                                </span>
                                <h3 className="mt-2 line-clamp-2 text-[13.5px] font-bold leading-snug text-slate-950 group-hover:text-[#007bff]">
                                    {book.title}
                                </h3>
                                <p className="mt-1 text-[11.5px] text-slate-400">
                                    {book.author}
                                </p>

                                <div className="mt-auto pt-3">
                                    <p className="text-[10px] font-bold tracking-wider text-[#007bff] uppercase">
                                        {book.price_label}
                                    </p>
                                    <p className="mt-0.5 text-[15px] font-extrabold text-slate-950">
                                        {formatRupiah(book.price)}
                                    </p>
                                    <div className="mt-2.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-500">
                                        SKU:{' '}
                                        <span className="font-semibold text-slate-700">
                                            {book.sku}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            <div className="portal-card mt-6 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <p className="text-xs text-slate-500">
                    Halaman <strong className="text-slate-900">{books.current_page}</strong> dari{' '}
                    <strong className="text-slate-900">{books.last_page}</strong> · Total{' '}
                    <strong className="text-slate-900">{books.total}</strong> buku
                </p>
                <div className="flex items-center gap-2">
                    <Link
                        href={books.prev_page_url ?? '#'}
                        as="button"
                        disabled={!books.prev_page_url}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-45"
                    >
                        <ChevronLeft className="size-3.5" />
                        <span>Sebelumnya</span>
                    </Link>
                    <Link
                        href={books.next_page_url ?? '#'}
                        as="button"
                        disabled={!books.next_page_url}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 disabled:opacity-45"
                    >
                        <span>Berikutnya</span>
                        <ChevronRight className="size-3.5" />
                    </Link>
                </div>
            </div>
        </>
    );
}
