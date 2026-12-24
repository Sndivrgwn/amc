import { Head, router } from '@inertiajs/react';
import {
    Check,
    ChevronRight,
    ClipboardList,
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
    sender_name: string;
    sender_store: string;
    recipient_name: string;
    recipient_phone: string;
    recipient_address: string;
    order_date: string;
    order_date_short: string;
    source: string;
    is_printed: boolean;
    items: Array<{ title: string; qty: number }>;
};

type Props = {
    shipments: ShipmentRow[];
};

export default function WarehouseCetakResi({ shipments }: Props) {
    const [localShipments, setLocalShipments] = useState<ShipmentRow[]>(shipments);
    const [tab, setTab] = useState<'pending' | 'history'>('pending');
    const [search, setSearch] = useState('');
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [previewLabel, setPreviewLabel] = useState<ShipmentRow | null>(null);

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
        visibleLabels.length > 0 &&
        visibleLabels.every((l) => selectedIds.includes(l.id));

    const toggleAll = () => {
        setSelectedIds(allChecked ? [] : visibleLabels.map((l) => l.id));
    };

    const toggleOne = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    const markPrinted = (id: string) => {
        const prev = localShipments;
        // 0ms optimistic move from Belum Dicetak -> Histori
        setLocalShipments((rows) =>
            rows.map((r) => (r.id === id ? { ...r, is_printed: true } : r)),
        );
        setSelectedIds((ids) => ids.filter((x) => x !== id));
        router.post(
            `/warehouse/cetak-resi/${id}/mark-printed`,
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

    return (
        <>
            <Head title="Cetak Resi" />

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

            <div className="portal-card mt-5 p-5">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nomor pesanan, partner, atau penerima"
                            className="h-10 w-full rounded-xl border border-slate-200 bg-white pr-3.5 pl-10 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                        />
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-slate-100 pb-3.5">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-900">
                        <input
                            type="checkbox"
                            checked={allChecked}
                            onChange={toggleAll}
                            className="size-4 rounded border-slate-300 text-[#007bff]"
                        />
                        <span>Pilih Semua</span>
                    </label>
                    <span className="text-xs text-slate-500">
                        {tab === 'pending'
                            ? `Daftar resi belum dicetak · ${visibleLabels.length} pesanan`
                            : `Histori resi tercetak · ${visibleLabels.length} pesanan`}
                    </span>
                </div>

                <div className="mt-4 space-y-3">
                    {visibleLabels.length === 0 ? (
                        <div className="rounded-xl border border-slate-100 bg-slate-50/50 py-12 text-center text-xs text-slate-500">
                            Tidak ada data resi pada tab ini.
                        </div>
                    ) : (
                        visibleLabels.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition hover:border-slate-300 lg:flex-row lg:items-center"
                            >
                                <div className="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.includes(item.id)}
                                        onChange={() => toggleOne(item.id)}
                                        className="mt-1 size-4 rounded border-slate-300 text-[#007bff]"
                                    />
                                    <div>
                                        <p className="text-sm font-bold text-slate-950">
                                            {item.order_number}
                                        </p>
                                        <p className="mt-0.5 text-xs font-medium text-slate-700">
                                            Partner: {item.partner}
                                        </p>
                                        <p className="mt-0.5 text-xs text-slate-500">
                                            Penerima: {item.recipient_name} ·{' '}
                                            {item.recipient_phone}
                                        </p>
                                        <p className="mt-0.5 text-[11px] text-slate-400">
                                            Pesanan: {item.order_date} · {item.source}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 pl-7 lg:pl-0">
                                    <button
                                        type="button"
                                        onClick={() => setPreviewLabel(item)}
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                    >
                                        <Eye className="size-3.5" />
                                        <span>Lihat Resi</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPreviewLabel(item)}
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                    >
                                        <Printer className="size-3.5" />
                                        <span>Cetak Resi</span>
                                    </button>
                                    {!item.is_printed && (
                                        <button
                                            type="button"
                                            onClick={() => markPrinted(item.id)}
                                            className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs shadow-[0_4px_10px_rgba(0,123,255,0.22)]"
                                        >
                                            <Check className="size-3.5" />
                                            <span>Resi Dicetak</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="mt-5 flex justify-end">
                    <button
                        type="button"
                        onClick={() => router.reload()}
                        className="text-xs font-semibold text-slate-700 hover:text-[#007bff]"
                    >
                        Segarkan daftar
                    </button>
                </div>
            </div>

            {previewLabel && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
                    onClick={() => setPreviewLabel(null)}
                >
                    <div
                        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-5"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-700">
                                Preview Label Pengiriman
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => window.print()}
                                    className="portal-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
                                >
                                    <Printer className="size-3.5" />
                                    <span>Cetak</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPreviewLabel(null)}
                                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                                >
                                    <X className="size-4" />
                                </button>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-slate-400 bg-white">
                            <div className="flex items-center justify-between border-b border-slate-200 bg-[#eff6ff] px-4 py-2.5">
                                <span className="text-xs font-extrabold tracking-wide text-slate-950 uppercase">
                                    LABEL PENGIRIMAN
                                </span>
                                <span className="text-xs font-bold text-slate-800">
                                    {previewLabel.order_number}
                                </span>
                            </div>

                            <div className="space-y-2.5 p-3">
                                <div className="rounded-lg border border-slate-200 p-3">
                                    <p className="text-[10px] font-bold tracking-wider text-[#007bff] uppercase">
                                        Penerima
                                    </p>
                                    <p className="mt-1 text-sm font-extrabold text-slate-950">
                                        {previewLabel.recipient_name}
                                    </p>
                                    <p className="text-xs text-slate-700">
                                        {previewLabel.recipient_phone}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                        {previewLabel.recipient_address}
                                    </p>
                                </div>

                                <div className="rounded-lg border border-slate-200 p-3">
                                    <p className="text-[10px] font-bold tracking-wider text-[#007bff] uppercase">
                                        Pengirim
                                    </p>
                                    <p className="mt-1 text-sm font-extrabold text-slate-950">
                                        {previewLabel.sender_name}
                                    </p>
                                    <p className="text-xs text-slate-700">
                                        {previewLabel.sender_store}
                                    </p>
                                </div>

                                <div className="rounded-lg border border-slate-200 p-3">
                                    <p className="text-[10px] font-bold tracking-wider text-[#007bff] uppercase">
                                        Isi Paket
                                    </p>
                                    {previewLabel.items.map((it) => (
                                        <div
                                            key={it.title}
                                            className="mt-1 flex items-center justify-between text-xs"
                                        >
                                            <span className="font-bold text-slate-900">
                                                {it.title}
                                            </span>
                                            <span className="font-semibold text-slate-700">
                                                @ {it.qty} unit
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[10px] text-slate-500">
                                <span>
                                    Tanggal pesanan: {previewLabel.order_date_short}
                                </span>
                                <span>
                                    Label internal · bukan nomor AWB ekspedisi
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
