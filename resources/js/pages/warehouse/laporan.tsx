import { Head, Link } from '@inertiajs/react';
import {
    AlertTriangle,
    ChevronRight,
    Download,
    RefreshCw,
    RotateCcw,
    Search,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function WarehouseLaporanUsaha() {
    const [fromDate, setFromDate] = useState('2026-12-01');
    const [toDate, setToDate] = useState('2026-12-19');
    const [selectedBook, setSelectedBook] = useState('Semua Buku');
    const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');

    return (
        <>
            <Head title="Laporan Usaha" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Laporan</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Laporan Usaha
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Laporan Usaha
                    </h1>
                    <p className="mt-1 max-w-2xl text-sm text-slate-500">
                        Pusat informasi untuk memantau penjualan, tagihan Partner, persediaan buku, dan penagihan. Angka disertai keterangan agar mudah dipahami.
                    </p>
                </div>

                <div className="flex items-center gap-2.5">
                    <Link
                        href="/warehouse/unduh-laporan"
                        prefetch="hover"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs hover:bg-slate-50"
                    >
                        <Download className="size-3.5" />
                        <span>Unduh Laporan</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => toast.info('Memuat ulang laporan...')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
                    >
                        <RefreshCw className="size-3.5" />
                        <span>Muat Ulang</span>
                    </button>
                </div>
            </div>

            {/* Jenis Laporan */}
            <div className="portal-card mt-5 p-5">
                <p className="text-xs font-medium text-slate-500">
                    Jenis Laporan
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                    <button
                        type="button"
                        className="portal-btn-primary px-4 py-2 text-xs shadow-[0_4px_10px_rgba(0,123,255,0.25)]"
                    >
                        Persediaan Buku
                    </button>
                </div>
            </div>

            {/* Saring Persediaan Buku */}
            <div className="portal-card mt-4 p-5">
                <h2 className="text-sm font-bold text-slate-950">
                    Saring Persediaan Buku
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                    Pilihan ini hanya menyaring laporan dan tidak mengubah data transaksi.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Dari Tanggal
                        </label>
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Sampai Tanggal
                        </label>
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Buku
                        </label>
                        <select
                            value={selectedBook}
                            onChange={(e) => setSelectedBook(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="Semua Buku">Semua Buku</option>
                            <option value="ARENA A1 - A2 - B1">
                                ARENA A1 - A2 - B1
                            </option>
                            <option value="AL FAIZ SKD CPNS & KEDINASAN">
                                AL FAIZ SKD CPNS &amp; KEDINASAN
                            </option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Kategori
                        </label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="Semua Kategori">Semua Kategori</option>
                            <option value="PENDIDIKAN">PENDIDIKAN</option>
                            <option value="Kamus">Kamus</option>
                        </select>
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => toast.success('Penyaringan diterapkan')}
                        className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs shadow-[0_4px_10px_rgba(0,123,255,0.22)]"
                    >
                        <Search className="size-3.5" />
                        <span>Terapkan Penyaringan</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setFromDate('2026-12-01');
                            setToDate('2026-12-19');
                            setSelectedBook('Semua Buku');
                            setSelectedCategory('Semua Kategori');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        <RotateCcw className="size-3.5" />
                        <span>Atur Ulang</span>
                    </button>
                </div>
            </div>

            {/* Result Card matching Warehouse/laporan_usaha.png */}
            <div className="portal-card mt-5 flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                    <AlertTriangle className="size-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-950">
                    Gagal memuat Persediaan Buku
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                    Jenis laporan ini tidak tersedia untuk partner.
                </p>
                <button
                    type="button"
                    onClick={() => toast.info('Mencoba memuat ulang...')}
                    className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                    Coba lagi
                </button>
            </div>
        </>
    );
}
