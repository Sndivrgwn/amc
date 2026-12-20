import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, PackageCheck, RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BookCover } from '@/components/portal/book-cover';
import { formatRupiah, MOCK_BOOKS } from '@/data/mock-data';

const CATALOG_BOOKS = MOCK_BOOKS.filter((b) => b.status === 'Active');

export default function PartnerDaftarBuku() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

    const filteredBooks = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return CATALOG_BOOKS;
        return CATALOG_BOOKS.filter(
            (b) =>
                b.title.toLowerCase().includes(q) ||
                b.category.toLowerCase().includes(q) ||
                b.sku.toLowerCase().includes(q) ||
                b.isbn.toLowerCase().includes(q),
        );
    }, [search]);

    const perPage = 12;
    const totalPages = Math.max(1, Math.ceil(filteredBooks.length / perPage));
    const currentBooks = filteredBooks.slice(
        (page - 1) * perPage,
        page * perPage,
    );

    return (
        <>
            <Head title="Catalog Buku Partner" />

            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Daftar Buku</span>
            </div>

            {/* Header */}
            <div className="mt-4">
                <span className="portal-pill">Daftar Buku</span>
                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Catalog Buku Partner
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Harga pada halaman ini berasal dari endpoint catalog khusus partner. Harga yang ditampilkan adalah harga khusus Partner dari sistem.
                </p>
            </div>

            {/* Search Bar */}
            <div className="portal-card mt-5 flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        placeholder="Cari judul, SKU, atau ISBN..."
                        className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:bg-white focus:outline-none"
                    />
                </div>
                <button
                    type="button"
                    onClick={() => {
                        setSearch('');
                        setPage(1);
                    }}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                    <RotateCcw className="size-3.5" />
                    <span>Reset</span>
                </button>
            </div>

            {/* Count Heading */}
            <div className="mt-6">
                <h2 className="text-sm font-bold text-slate-900">Daftar Buku</h2>
                <p className="text-xs text-slate-500">
                    {search.trim()
                        ? `${filteredBooks.length} buku ditemukan`
                        : '98 buku ditemukan'}
                </p>
            </div>

            {/* 4-Column Book Grid */}
            {currentBooks.length === 0 ? (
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
                    {currentBooks.map((book) => (
                        <Link
                            key={book.id}
                            href={`/partner/buku/${book.slug}`}
                            prefetch="hover"
                            className="group portal-card flex flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-[#007bff]/40 hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)]"
                        >
                            <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                                <BookCover
                                    book={book}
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
                                        {book.priceLabel}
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

            {/* Pagination Footer */}
            <div className="portal-card mt-6 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <p className="text-xs text-slate-500">
                    Halaman <strong className="text-slate-900">{page}</strong> dari{' '}
                    <strong className="text-slate-900">
                        {search.trim() ? totalPages : 9}
                    </strong>{' '}
                    · Total{' '}
                    <strong className="text-slate-900">
                        {search.trim() ? filteredBooks.length : 98}
                    </strong>{' '}
                    buku
                </p>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-45"
                    >
                        <ChevronLeft className="size-3.5" />
                        <span>Sebelumnya</span>
                    </button>
                    <button
                        type="button"
                        disabled={page >= totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 disabled:opacity-45"
                    >
                        <span>Berikutnya</span>
                        <ChevronRight className="size-3.5" />
                    </button>
                </div>
            </div>
        </>
    );
}
