import { Head } from '@inertiajs/react';
import {
    ChevronRight,
    Image as ImageIcon,
    Pencil,
    Plus,
    Save,
    Trash2,
    UploadCloud,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { BookCover } from '@/components/portal/book-cover';
import type { BookItem } from '@/data/mock-data';
import { formatRupiah, MOCK_BOOKS } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type PanelMode =
    | { type: 'none' }
    | { type: 'create' }
    | { type: 'edit'; book: BookItem }
    | { type: 'images'; book: BookItem };

export default function WarehouseDaftarBuku() {
    const [books, setBooks] = useState<BookItem[]>(MOCK_BOOKS);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('Semua');
    const [panel, setPanel] = useState<PanelMode>({ type: 'none' });

    // Form fields for create / edit
    const [formTitle, setFormTitle] = useState('');
    const [formSku, setFormSku] = useState('');
    const [formSubtitle, setFormSubtitle] = useState('');
    const [formIsbn, setFormIsbn] = useState('');
    const [formCategory, setFormCategory] = useState('');
    const [formPublisher, setFormPublisher] = useState('');
    const [formPrice, setFormPrice] = useState('0');
    const [formDiscount, setFormDiscount] = useState('');
    const [formCoverType, setFormCoverType] = useState('Paperback');
    const [formLanguage, setFormLanguage] = useState('Indonesia');
    const [formPages, setFormPages] = useState('');
    const [formWeight, setFormWeight] = useState('');
    const [formYear, setFormYear] = useState('');
    const [formStatus, setFormStatus] = useState<'Active' | 'Inactive'>('Active');
    const [formDesc, setFormDesc] = useState('');

    // Image manager state
    const [altText, setAltText] = useState('');
    const [isPrimary, setIsPrimary] = useState(false);

    const openCreate = () => {
        setFormTitle('');
        setFormSku('');
        setFormSubtitle('');
        setFormIsbn('');
        setFormCategory('');
        setFormPublisher('');
        setFormPrice('0');
        setFormDiscount('');
        setFormCoverType('Paperback');
        setFormLanguage('Indonesia');
        setFormPages('');
        setFormWeight('');
        setFormYear('');
        setFormStatus('Active');
        setFormDesc('');
        setPanel({ type: 'create' });
    };

    const openEdit = (book: BookItem) => {
        setFormTitle(book.title);
        setFormSku(book.sku === '-' || book.sku === 'Belum tersedia' ? '' : book.sku);
        setFormSubtitle('');
        setFormIsbn(book.isbn === '-' || book.isbn === 'Belum tersedia' ? '' : book.isbn);
        setFormCategory(book.category);
        setFormPublisher(book.publisher === '-' ? '' : book.publisher);
        setFormPrice(String(book.price));
        setFormDiscount('');
        setFormCoverType(book.coverType === 'hardcover' ? 'Hardcover' : 'Paperback');
        setFormLanguage(book.language);
        setFormPages(book.pages.replace(/\D/g, ''));
        setFormWeight(book.weight.replace(/\D/g, ''));
        setFormYear(book.publishYear === 'Belum tersedia' ? '' : book.publishYear);
        setFormStatus(book.status);
        setFormDesc(book.description);
        setPanel({ type: 'edit', book });
    };

    const handleSaveBook = (e: FormEvent) => {
        e.preventDefault();
        if (!formTitle.trim()) {
            toast.error('Judul buku wajib diisi');
            return;
        }
        if (panel.type === 'create') {
            const newBook: BookItem = {
                id: `bk-${Date.now()}`,
                slug: formTitle.toLowerCase().replace(/\s+/g, '-'),
                title: formTitle.trim(),
                author: 'Author belum dipilih',
                category: formCategory || 'PENDIDIKAN',
                publisher: formPublisher || '-',
                sku: formSku || '-',
                isbn: formIsbn || '-',
                price: Number(formPrice) || 0,
                priceLabel: 'HARGA RETAIL',
                stock: 0,
                reserved: 0,
                minimumStock: 0,
                status: formStatus,
                createdAt: '20 Desember 2026',
                updatedAt: '20 Desember 2026',
                pages: formPages ? `${formPages} halaman` : '-',
                publishYear: formYear || 'Belum tersedia',
                language: formLanguage || 'Indonesia',
                coverType: formCoverType.toLowerCase(),
                weight: formWeight ? `${formWeight} gram` : '0 gram',
                description: formDesc,
                coverGradient: 'from-blue-500 to-indigo-700',
                coverAccent: 'text-white',
                hasImage: false,
            };
            setBooks((prev) => [newBook, ...prev]);
            toast.success('Buku baru berhasil disimpan');
        } else if (panel.type === 'edit') {
            setBooks((prev) =>
                prev.map((b) =>
                    b.id === panel.book.id
                        ? {
                              ...b,
                              title: formTitle.trim(),
                              category: formCategory || b.category,
                              price: Number(formPrice) || 0,
                              status: formStatus,
                              description: formDesc,
                          }
                        : b,
                ),
            );
            toast.success('Perubahan buku berhasil disimpan');
        }
        setPanel({ type: 'none' });
    };

    const filteredBooks = useMemo(() => {
        const q = search.trim().toLowerCase();
        return books.filter((b) => {
            if (statusFilter !== 'Semua' && b.status !== statusFilter) {
                return false;
            }
            if (!q) return true;
            return (
                b.title.toLowerCase().includes(q) ||
                b.category.toLowerCase().includes(q) ||
                b.sku.toLowerCase().includes(q)
            );
        });
    }, [books, search, statusFilter]);

    return (
        <>
            <Head title="Admin Catalog - Books" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Daftar Buku</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Admin Catalog
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Books
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Kelola data buku, relasi category, author, publisher, harga, metadata, status, dan gambar catalog.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreate}
                    className="portal-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                >
                    <Plus className="size-4" />
                    <span>Tambah Buku</span>
                </button>
            </div>

            {/* Inline Create / Edit Panel (Warehouse/tambah_buku.png & edit_buku.png) */}
            {(panel.type === 'create' || panel.type === 'edit') && (
                <form
                    onSubmit={handleSaveBook}
                    className="portal-card mt-5 space-y-5 p-6"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">
                                {panel.type === 'create'
                                    ? 'Tambah Buku'
                                    : 'Edit Buku'}
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Lengkapi metadata buku. Setelah buku disimpan, kamu bisa upload gambar cover.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setPanel({ type: 'none' })}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                        >
                            <X className="size-4" />
                        </button>
                    </div>

                    {/* Informasi Dasar */}
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5">
                        <h3 className="text-sm font-bold text-slate-900">
                            Informasi Dasar
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Judul wajib diisi. SKU, ISBN, subtitle, category, author, dan publisher dapat dikosongkan jika informasinya belum tersedia.
                        </p>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Judul
                                </label>
                                <input
                                    type="text"
                                    value={formTitle}
                                    onChange={(e) => setFormTitle(e.target.value)}
                                    placeholder="Atomic Habits"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    SKU (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={formSku}
                                    onChange={(e) => setFormSku(e.target.value)}
                                    placeholder="BK-ATOMIC-HABITS"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Subtitle (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={formSubtitle}
                                    onChange={(e) => setFormSubtitle(e.target.value)}
                                    placeholder="Opsional"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    ISBN (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={formIsbn}
                                    onChange={(e) => setFormIsbn(e.target.value)}
                                    placeholder="9786020633176"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Category (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={formCategory}
                                    onChange={(e) => setFormCategory(e.target.value)}
                                    placeholder="Cari atau tambah category..."
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Publisher (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={formPublisher}
                                    onChange={(e) => setFormPublisher(e.target.value)}
                                    placeholder="Cari atau tambah publisher..."
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className="block text-xs font-semibold text-slate-800">
                                Authors (Opsional)
                            </label>
                            <input
                                type="text"
                                placeholder="Cari atau tambah author..."
                                className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Harga dan Metadata */}
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5">
                        <h3 className="text-sm font-bold text-slate-900">
                            Harga dan Metadata
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Harga buku, diskon, tipe cover, bahasa, halaman, berat, dan tahun terbit.
                        </p>

                        <div className="mt-4 grid gap-4 sm:grid-cols-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Harga
                                </label>
                                <input
                                    type="number"
                                    value={formPrice}
                                    onChange={(e) => setFormPrice(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Harga Diskon
                                </label>
                                <input
                                    type="number"
                                    value={formDiscount}
                                    onChange={(e) => setFormDiscount(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Cover Type
                                </label>
                                <select
                                    value={formCoverType}
                                    onChange={(e) => setFormCoverType(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                >
                                    <option value="Paperback">Paperback</option>
                                    <option value="Hardcover">Hardcover</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Bahasa
                                </label>
                                <input
                                    type="text"
                                    value={formLanguage}
                                    onChange={(e) => setFormLanguage(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Jumlah Halaman
                                </label>
                                <input
                                    type="number"
                                    value={formPages}
                                    onChange={(e) => setFormPages(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Berat Gram
                                </label>
                                <input
                                    type="number"
                                    value={formWeight}
                                    onChange={(e) => setFormWeight(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Tahun Terbit
                                </label>
                                <input
                                    type="text"
                                    value={formYear}
                                    onChange={(e) => setFormYear(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Status
                                </label>
                                <select
                                    value={formStatus}
                                    onChange={(e) =>
                                        setFormStatus(
                                            e.target.value as 'Active' | 'Inactive',
                                        )
                                    }
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Variasi Produk */}
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5">
                        <h3 className="text-sm font-bold text-slate-900">
                            Variasi Produk (Opsional)
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Sama seperti Shopee: buat kelompok seperti Edisi dan Ukuran, lalu isi harga setiap kombinasi. Tanpa variasi, harga normal buku tetap digunakan.
                        </p>
                        <button
                            type="button"
                            onClick={() =>
                                toast.info('Kelompok variasi ditambahkan')
                            }
                            className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            <Plus className="size-3.5" />
                            <span>Tambah Variasi 1</span>
                        </button>
                    </div>

                    {/* Deskripsi */}
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5">
                        <h3 className="text-sm font-bold text-slate-900">
                            Deskripsi
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Deskripsi akan tampil pada halaman detail buku customer.
                        </p>
                        <label className="mt-3 block text-xs font-semibold text-slate-800">
                            Deskripsi Buku
                        </label>
                        <textarea
                            rows={4}
                            value={formDesc}
                            onChange={(e) => setFormDesc(e.target.value)}
                            placeholder="Tulis deskripsi buku..."
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>

                    <div className="flex justify-end gap-2.5">
                        <button
                            type="button"
                            onClick={() => setPanel({ type: 'none' })}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="portal-btn-primary inline-flex items-center gap-1.5 px-5 py-2 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                        >
                            <Save className="size-3.5" />
                            <span>Simpan Buku</span>
                        </button>
                    </div>
                </form>
            )}

            {/* Inline Kelola Gambar Buku Panel (Warehouse/kelola_gambar_buku.png) */}
            {panel.type === 'images' && (
                <div className="portal-card mt-5 p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">
                                Kelola Gambar Buku
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Upload cover dan gambar pendukung untuk buku:{' '}
                                <strong className="text-slate-900">
                                    {panel.book.title}
                                </strong>
                                .
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setPanel({ type: 'none' })}
                            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                        >
                            <X className="size-4" />
                        </button>
                    </div>

                    <div className="mt-5 grid gap-5 md:grid-cols-[320px_1fr]">
                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                                <ImageIcon className="size-4 text-[#007bff]" />
                                <span>Upload Gambar</span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                                Format JPG, PNG, atau WEBP.
                            </p>

                            <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-7 text-center hover:border-[#007bff]">
                                <UploadCloud className="size-6 text-slate-500" />
                                <span className="mt-2 text-xs font-bold text-slate-800">
                                    Pilih gambar
                                </span>
                                <span className="mt-0.5 text-[11px] text-slate-400">
                                    Klik area ini untuk memilih file
                                </span>
                                <input type="file" accept="image/*" className="hidden" />
                            </label>

                            <div className="mt-4">
                                <label className="block text-xs font-semibold text-slate-800">
                                    Alt Text
                                </label>
                                <input
                                    type="text"
                                    value={altText}
                                    onChange={(e) => setAltText(e.target.value)}
                                    placeholder="Cover buku Atomic Habits"
                                    className="mt-1.5 h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                                />
                            </div>

                            <label className="mt-3 flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={isPrimary}
                                    onChange={(e) => setIsPrimary(e.target.checked)}
                                    className="size-3.5 rounded border-slate-300 text-[#007bff]"
                                />
                                <span>Jadikan gambar utama.</span>
                            </label>

                            <button
                                type="button"
                                onClick={() =>
                                    toast.success('Gambar berhasil diunggah')
                                }
                                className="portal-btn-primary mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                            >
                                <UploadCloud className="size-3.5" />
                                <span>Upload Gambar</span>
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <div className="w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                                <div className="relative aspect-[3/4] w-full">
                                    <BookCover
                                        book={panel.book}
                                        className="h-full w-full"
                                    />
                                    <span className="absolute top-2.5 left-2.5 rounded-full bg-[#007bff] px-2.5 py-0.5 text-[10px] font-bold text-white">
                                        Primary
                                    </span>
                                </div>
                                <div className="p-3">
                                    <p className="truncate text-xs font-semibold text-slate-800">
                                        {panel.book.title}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            toast.success('Gambar dihapus')
                                        }
                                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-600"
                                    >
                                        <Trash2 className="size-3" />
                                        <span>Hapus</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Books Table Card */}
            <div className="portal-card mt-5 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">
                            Daftar Buku
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Cari, lihat, tambah, edit, hapus, dan kelola gambar buku sesuai permission admin.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">
                                Cari
                            </label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari judul, SKU, ISBN..."
                                className="mt-1 h-9 w-52 rounded-xl border border-slate-200 px-3 text-xs focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">
                                Status
                            </label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="mt-1 h-9 w-32 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="Semua">Semua</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[920px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                <th className="py-3 pr-4 pl-5">Buku</th>
                                <th className="py-3 pr-4">SKU</th>
                                <th className="py-3 pr-4">Category</th>
                                <th className="py-3 pr-4">Publisher</th>
                                <th className="py-3 pr-4">Harga</th>
                                <th className="py-3 pr-4">Stok</th>
                                <th className="py-3 pr-4">Status</th>
                                <th className="py-3 pr-4">Dibuat</th>
                                <th className="py-3 pr-5 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredBooks.map((book) => (
                                <tr
                                    key={book.id}
                                    className="transition hover:bg-slate-50/70"
                                >
                                    <td className="py-3.5 pr-4 pl-5">
                                        <div className="flex items-center gap-3">
                                            <BookCover
                                                book={book}
                                                size="sm"
                                                className="h-12 w-10 shrink-0 rounded-lg"
                                            />
                                            <div className="min-w-0">
                                                <p className="max-w-[230px] truncate font-bold text-slate-900">
                                                    {book.title}
                                                </p>
                                                <p className="text-[11px] text-slate-400">
                                                    Author belum dipilih
                                                </p>
                                                {!book.hasImage && (
                                                    <span className="mt-1 inline-block rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                                                        Belum ada gambar
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3.5 pr-4 text-slate-400">-</td>
                                    <td className="py-3.5 pr-4 font-medium text-slate-600">
                                        {book.category}
                                    </td>
                                    <td className="py-3.5 pr-4 text-slate-400">-</td>
                                    <td className="py-3.5 pr-4 font-bold text-slate-900">
                                        {formatRupiah(book.price)}
                                    </td>
                                    <td className="py-3.5 pr-4 text-slate-400">-</td>
                                    <td className="py-3.5 pr-4">
                                        <span
                                            className={cn(
                                                'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                book.status === 'Active'
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : 'bg-slate-100 text-slate-600',
                                            )}
                                        >
                                            {book.status}
                                        </span>
                                    </td>
                                    <td className="py-3.5 pr-4 text-slate-500">
                                        {book.createdAt}
                                    </td>
                                    <td className="py-3.5 pr-5">
                                        <div className="flex flex-col items-end gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(book)}
                                                className="inline-flex w-22 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <Pencil className="size-3" />
                                                <span>Edit</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setPanel({
                                                        type: 'images',
                                                        book,
                                                    })
                                                }
                                                className="inline-flex w-22 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <ImageIcon className="size-3" />
                                                <span>Images</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination Footer */}
            <div className="portal-card mt-4 flex items-center justify-between px-4 py-3 text-xs text-slate-500">
                <span>
                    Halaman <strong className="text-slate-900">1</strong> dari{' '}
                    <strong className="text-slate-900">8</strong>
                </span>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        disabled
                        className="rounded-xl border border-slate-200 px-3 py-1.5 font-semibold text-slate-400"
                    >
                        Sebelumnya
                    </button>
                    <button
                        type="button"
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-800 hover:bg-slate-50"
                    >
                        Berikutnya
                    </button>
                </div>
            </div>
        </>
    );
}
