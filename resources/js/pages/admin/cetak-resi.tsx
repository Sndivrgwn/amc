import { Head, router } from '@inertiajs/react';
import {
    Check,
    ChevronRight,
    ClipboardList,
    Download,
    Eye,
    History,
    Printer,
    Search,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type ShipmentRow = {
    id: string;
    order_number: string;
    partner: string;
    partner_name: string;
    sender_name: string;
    sender_store: string;
    recipient_name: string;
    recipient_phone: string;
    recipient_address: string;
    order_date: string;
    order_date_short: string;
    source: string;
    is_printed: boolean;
    printed_at: string | null;
    printed_by_name: string;
    items: Array<{ title: string; qty: number }>;
};

type Props = {
    shipments: ShipmentRow[];
};

export default function AdminCetakResi({ shipments }: Props) {
    const [localShipments, setLocalShipments] = useState<ShipmentRow[]>(shipments);
    const [tab, setTab] = useState<'pending' | 'history'>('pending');
    const [search, setSearch] = useState('');
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [previewList, setPreviewList] = useState<ShipmentRow[]>([]);
    const [confirmBatchOpen, setConfirmBatchOpen] = useState(false);

    useEffect(() => setLocalShipments(shipments), [shipments]);

    const visibleLabels = useMemo(() => {
        const q = search.trim().toLowerCase();
        return localShipments.filter((l) => {
            const matchTab = tab === 'pending' ? !l.is_printed : l.is_printed;
            if (!matchTab) return false;
            if (!q) return true;
            return (
                l.order_number.toLowerCase().includes(q) ||
                l.partner.toLowerCase().includes(q) ||
                l.recipient_name.toLowerCase().includes(q)
            );
        });
    }, [localShipments, tab, search]);

    const allChecked =
        visibleLabels.length > 0 && visibleLabels.every((l) => selectedIds.includes(l.id));

    const toggleAll = () => {
        setSelectedIds(allChecked ? [] : visibleLabels.map((l) => l.id));
    };

    const toggleOne = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    const markPrintedSingle = (id: string) => {
        const prev = localShipments;
        setLocalShipments((rows) => rows.map((r) => (r.id === id ? { ...r, is_printed: true } : r)));
        setSelectedIds((ids) => ids.filter((x) => x !== id));
        router.post(
            `/admin/cetak-resi/${id}/mark-printed`,
            {},
            {
                preserveScroll: true,
                onError: () => {
                    setLocalShipments(prev);
                    toast.error('Gagal menandai resi dicetak.');
                },
            },
        );
    };

    const markPrintedBatch = () => {
        if (selectedIds.length === 0) return;
        const idsToMark = [...selectedIds];
        const prev = localShipments;
        setConfirmBatchOpen(false);
        setLocalShipments((rows) =>
            rows.map((r) => (idsToMark.includes(r.id) ? { ...r, is_printed: true } : r)),
        );
        setSelectedIds([]);
        router.post(
            '/admin/cetak-resi/mark-printed-batch',
            { ids: idsToMark },
            {
                preserveScroll: true,
                onError: () => {
                    setLocalShipments(prev);
                    toast.error('Gagal menandai resi terpilih.');
                },
            },
        );
    };

    const selectedRows = localShipments.filter((s) => selectedIds.includes(s.id));

    return (
        <>
            <Head title="Cetak Resi Pesanan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Cetak Resi</span>
            </div>

            <div className="mt-4">
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Cetak Resi
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Pilih satu atau beberapa resi untuk dilihat, dicetak, atau diunduh sekaligus. Tandai &ldquo;Resi Dicetak&rdquo; setelah selesai mencetak agar masuk Histori.
                </p>
            </div>

            {/* Tabs */}
            <div className="mt-5 flex items-center gap-2.5">
                <button
                    type="button"
                    onClick={() => {
                        setTab('pending');
                        setSelectedIds([]);
                    }}
                    className={cn(
                        'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition',
                        tab === 'pending'
                            ? 'bg-[#007bff] text-white shadow-[0_4px_12px_rgba(0,123,255,0.28)]'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                    )}
                >
                    <ClipboardList className="size-4" />
                    <span>Belum Dicetak</span>
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setTab('history');
                        setSelectedIds([]);
                    }}
                    className={cn(
                        'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition',
                        tab === 'history'
                            ? 'bg-[#007bff] text-white shadow-[0_4px_12px_rgba(0,123,255,0.28)]'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                    )}
                >
                    <History className="size-4" />
                    <span>Histori</span>
                </button>
            </div>

            {/* Main Card */}
            <section className="portal-card mt-5 p-5">
                <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nomor pesanan, partner, atau penerima"
                            className="h-10 w-full rounded-xl border border-slate-200 bg-white pr-4 pl-10 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={() => router.reload({ only: ['shipments'] })}
                        className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Cari
                    </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs">
                        <input
                            type="checkbox"
                            checked={allChecked}
                            onChange={toggleAll}
                            className="size-4 rounded border-slate-300 text-[#007bff] focus:ring-[#007bff]"
                        />
                        <span className="font-bold text-slate-900">Pilih Semua</span>
                        <span className="text-slate-500">
                            {tab === 'pending'
                                ? `Daftar resi belum dicetak · ${visibleLabels.length} pesanan`
                                : `Riwayat resi sudah dicetak · ${visibleLabels.length} pesanan`}
                        </span>
                    </label>
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                    Pilih Semua mencakup seluruh hasil pencarian pada tab ini, termasuk halaman lainnya.
                </p>

                <div className="mt-4 space-y-3">
                    {visibleLabels.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center text-xs text-slate-500">
                            Tidak ada resi pada tab ini.
                        </div>
                    ) : (
                        visibleLabels.map((item) => {
                            const checked = selectedIds.includes(item.id);
                            return (
                                <div
                                    key={item.id}
                                    className={cn(
                                        'flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 transition',
                                        checked
                                            ? 'border-[#007bff] bg-[#eff6ff]/40'
                                            : 'border-slate-200/80 bg-white hover:border-slate-300',
                                    )}
                                >
                                    <div className="flex items-start gap-3">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => toggleOne(item.id)}
                                            className="mt-1 size-4 rounded border-slate-300 text-[#007bff] focus:ring-[#007bff]"
                                        />
                                        <div className="space-y-0.5">
                                            <div className="text-sm font-bold text-slate-950">
                                                {item.order_number}
                                            </div>
                                            <div className="text-xs font-medium text-slate-700">
                                                Partner: {item.partner}
                                            </div>
                                            <div className="text-xs text-slate-500">
                                                Penerima: {item.recipient_name} · {item.recipient_phone}
                                            </div>
                                            <div className="text-[11px] text-slate-400">
                                                Pesanan: {item.order_date} · {item.source}
                                            </div>
                                            {item.is_printed && item.printed_at && (
                                                <div className="text-[11px] text-slate-400">
                                                    Dicetak: {item.printed_at} · oleh {item.printed_by_name}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setPreviewList([item])}
                                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                        >
                                            <Eye className="size-3.5" />
                                            <span>Lihat Resi</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPreviewList([item]);
                                                setTimeout(() => window.print(), 200);
                                            }}
                                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                        >
                                            <Printer className="size-3.5" />
                                            <span>Cetak Resi</span>
                                        </button>
                                        {item.is_printed ? (
                                            <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                                                <Check className="size-3.5" />
                                                Selesai
                                            </span>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => markPrintedSingle(item.id)}
                                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#007bff] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#0069d9]"
                                            >
                                                <Check className="size-3.5" />
                                                <span>Resi Dicetak</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Batch Action Bar */}
                {selectedIds.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/90 p-4">
                        <div>
                            <div className="text-xs font-bold text-slate-900">
                                {selectedIds.length} resi dipilih
                            </div>
                            <p className="text-[11px] text-slate-500">
                                Aksi berlaku untuk resi yang dicentang, termasuk pilihan di halaman lain.
                            </p>
                            <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setPreviewList(selectedRows)}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    <Eye className="size-3.5" />
                                    <span>Lihat Resi</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPreviewList(selectedRows);
                                        setTimeout(() => window.print(), 200);
                                    }}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    <Printer className="size-3.5" />
                                    <span>Cetak Resi</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPreviewList(selectedRows);
                                        toast.success('Gunakan Print -> Save as PDF untuk menyimpan resi terpilih.');
                                    }}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    <Download className="size-3.5" />
                                    <span>Unduh PDF</span>
                                </button>
                                {tab === 'pending' && (
                                    <button
                                        type="button"
                                        onClick={() => setConfirmBatchOpen(true)}
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#007bff] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0069d9]"
                                    >
                                        <Check className="size-3.5" />
                                        <span>Resi Dicetak</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setSelectedIds([])}
                            className="text-xs font-semibold text-slate-600 hover:text-slate-900"
                        >
                            Batal pilih
                        </button>
                    </div>
                )}

                <div className="mt-4 flex justify-end">
                    <button
                        type="button"
                        onClick={() => router.reload({ only: ['shipments'] })}
                        className="text-xs font-semibold text-slate-600 hover:text-[#007bff]"
                    >
                        Segarkan daftar
                    </button>
                </div>
            </section>

            {/* Confirm Batch Modal */}
            {confirmBatchOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <h3 className="text-base font-bold text-slate-950">Konfirmasi Resi Dicetak</h3>
                        <p className="mt-2 text-sm text-slate-600">
                            Tandai resi {selectedIds.length} pesanan terpilih SUDAH dicetak? Pesanan akan dipindahkan ke Histori.
                        </p>
                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setConfirmBatchOpen(false)}
                                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={markPrintedBatch}
                                className="portal-btn-primary px-4 py-2 text-xs"
                            >
                                Ya, Tandai Dicetak
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Preview Resi Modal */}
            {previewList.length > 0 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4 print:hidden">
                            <h3 className="text-base font-bold text-slate-950">
                                Pratinjau Resi ({previewList.length})
                            </h3>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => window.print()}
                                    className="portal-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs"
                                >
                                    <Printer className="size-3.5" />
                                    Cetak
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPreviewList([])}
                                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                                >
                                    <X className="size-4" />
                                </button>
                            </div>
                        </div>

                        <div className="mt-4 space-y-4">
                            {previewList.map((label) => (
                                <div
                                    key={label.id}
                                    className="rounded-xl border-2 border-slate-900 p-5 text-xs"
                                >
                                    <div className="flex items-center justify-between border-b border-slate-300 pb-3">
                                        <div>
                                            <div className="text-base font-extrabold text-slate-950">
                                                {label.order_number}
                                            </div>
                                            <div className="text-[11px] text-slate-500">
                                                {label.source} · {label.order_date}
                                            </div>
                                        </div>
                                        <span className="rounded-lg bg-slate-900 px-3 py-1 font-bold text-white">
                                            AMC BOOKSTORE
                                        </span>
                                    </div>
                                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                                Penerima
                                            </div>
                                            <div className="mt-1 font-bold text-slate-900">{label.recipient_name}</div>
                                            <div className="text-slate-600">{label.recipient_phone}</div>
                                            <div className="mt-1 text-slate-600">{label.recipient_address}</div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                                Pengirim
                                            </div>
                                            <div className="mt-1 font-bold text-slate-900">{label.sender_name}</div>
                                            <div className="text-slate-600">{label.sender_store}</div>
                                        </div>
                                    </div>
                                    <div className="mt-3 border-t border-slate-200 pt-3">
                                        <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                            Isi Paket
                                        </div>
                                        <ul className="mt-1 space-y-1">
                                            {label.items.map((it, idx) => (
                                                <li key={idx} className="flex justify-between text-slate-700">
                                                    <span>{it.title}</span>
                                                    <span className="font-bold">x{it.qty}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
