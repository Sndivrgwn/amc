import { Head, router, useForm } from '@inertiajs/react';
import { BellRing, ChevronRight, Send } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type CaseRow = {
    id: string;
    partner_id: string;
    partner_name: string;
    invoice_number: string;
    outstanding: number;
    status: string;
    promise_date: string | null;
    promise_amount: number | null;
    notes: string;
    assigned_to: string;
    created_at: string;
};

type ReminderRow = {
    id: number;
    partner_name: string;
    invoice_number: string;
    channel: string;
    message: string;
    status: string;
    sent_at: string;
    sent_by: string;
};

type Props = {
    cases: CaseRow[];
    reminders: ReminderRow[];
    open_invoices: Array<{ id: string; partner_id: string; label: string }>;
};

export default function AdminBillingReminders({ cases, reminders, open_invoices }: Props) {
    const [tab, setTab] = useState<'cases' | 'history'>('cases');
    const form = useForm({
        invoice_id: open_invoices[0]?.id ?? '',
        channel: 'whatsapp',
        message: '',
    });

    const sendReminder = (e: FormEvent) => {
        e.preventDefault();
        form.post('/admin/billing-reminders', {
            preserveScroll: true,
            onSuccess: () => form.setData('message', ''),
        });
    };

    const updateCaseStatus = (caseId: string, status: string) => {
        router.patch(`/admin/collection-cases/${caseId}`, { status }, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Pengingat Tagihan" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Pengingat Tagihan</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Keuangan</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Pengingat Tagihan
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Kirim pengingat tagihan ke Partner dan pantau perkembangan kasus penagihan.
                </p>
            </div>

            {/* Kirim Pengingat Baru */}
            <form onSubmit={sendReminder} className="portal-card mt-6 p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                    <BellRing className="size-4 text-[#007bff]" />
                    <span>Kirim Pengingat Tagihan Baru</span>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                        <label className="text-xs font-semibold text-slate-700">Invoice Belum Lunas</label>
                        <select
                            required
                            value={form.data.invoice_id}
                            onChange={(e) => form.setData('invoice_id', e.target.value)}
                            className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                        >
                            {open_invoices.length === 0 ? (
                                <option value="">Tidak ada invoice terbuka</option>
                            ) : (
                                open_invoices.map((inv) => (
                                    <option key={inv.id} value={inv.id}>
                                        {inv.label}
                                    </option>
                                ))
                            )}
                        </select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-700">Channel</label>
                        <select
                            value={form.data.channel}
                            onChange={(e) => form.setData('channel', e.target.value)}
                            className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="whatsapp">WhatsApp</option>
                            <option value="email">Email</option>
                            <option value="sms">SMS</option>
                        </select>
                    </div>
                </div>
                <div className="mt-3">
                    <label className="text-xs font-semibold text-slate-700">Pesan Pengingat</label>
                    <textarea
                        rows={2}
                        required
                        value={form.data.message}
                        onChange={(e) => form.setData('message', e.target.value)}
                        placeholder="Halo Partner, mohon segera menyelesaikan tagihan invoice sebelum jatuh tempo..."
                        className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-xs focus:border-[#007bff] focus:outline-none"
                    />
                </div>
                <div className="mt-3 flex justify-end">
                    <button
                        type="submit"
                        disabled={form.processing || open_invoices.length === 0}
                        className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs disabled:opacity-50"
                    >
                        <Send className="size-3.5" />
                        <span>Kirim Pengingat</span>
                    </button>
                </div>
            </form>

            {/* Tabs */}
            <div className="mt-6 flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => setTab('cases')}
                    className={cn(
                        'rounded-xl px-4 py-2 text-xs font-semibold transition',
                        tab === 'cases' ? 'bg-[#007bff] text-white' : 'border border-slate-200 bg-white text-slate-700',
                    )}
                >
                    Kasus Penagihan ({cases.length})
                </button>
                <button
                    type="button"
                    onClick={() => setTab('history')}
                    className={cn(
                        'rounded-xl px-4 py-2 text-xs font-semibold transition',
                        tab === 'history' ? 'bg-[#007bff] text-white' : 'border border-slate-200 bg-white text-slate-700',
                    )}
                >
                    Riwayat Pengingat ({reminders.length})
                </button>
            </div>

            {tab === 'cases' ? (
                <section className="portal-card mt-4 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                                <tr>
                                    <th className="px-5 py-3">Partner &amp; Invoice</th>
                                    <th className="px-4 py-3 text-right">Sisa Tagihan</th>
                                    <th className="px-4 py-3">Janji Bayar</th>
                                    <th className="px-4 py-3">Catatan</th>
                                    <th className="px-5 py-3 text-right">Status Kasus</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {cases.length === 0 ? (
                                    <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-500">Belum ada kasus penagihan.</td></tr>
                                ) : (
                                    cases.map((c) => (
                                        <tr key={c.id}>
                                            <td className="px-5 py-3.5">
                                                <div className="font-bold text-slate-900">{c.partner_name}</div>
                                                <div className="text-[11px] text-slate-500">{c.invoice_number} · {c.created_at}</div>
                                            </td>
                                            <td className="px-4 py-3.5 text-right font-bold text-slate-900">
                                                {formatRupiah(c.outstanding)}
                                            </td>
                                            <td className="px-4 py-3.5 text-slate-600">
                                                {c.promise_date ?? '-'}
                                            </td>
                                            <td className="max-w-xs px-4 py-3.5 text-slate-600">{c.notes}</td>
                                            <td className="px-5 py-3.5 text-right">
                                                <select
                                                    value={c.status}
                                                    onChange={(e) => updateCaseStatus(c.id, e.target.value)}
                                                    className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700"
                                                >
                                                    <option value="open">Open</option>
                                                    <option value="in_progress">In Progress</option>
                                                    <option value="promised">Promised</option>
                                                    <option value="resolved">Resolved</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            ) : (
                <section className="portal-card mt-4 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                                <tr>
                                    <th className="px-5 py-3">Waktu</th>
                                    <th className="px-4 py-3">Partner</th>
                                    <th className="px-4 py-3">Channel</th>
                                    <th className="px-4 py-3">Pesan</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-5 py-3 text-right">Pengirim</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {reminders.length === 0 ? (
                                    <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-500">Belum ada riwayat pengingat.</td></tr>
                                ) : (
                                    reminders.map((r) => (
                                        <tr key={r.id}>
                                            <td className="px-5 py-3.5 text-slate-500">{r.sent_at}</td>
                                            <td className="px-4 py-3.5">
                                                <div className="font-semibold text-slate-900">{r.partner_name}</div>
                                                <div className="text-[11px] text-slate-400">{r.invoice_number}</div>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-bold text-slate-700">
                                                    {r.channel}
                                                </span>
                                            </td>
                                            <td className="max-w-sm px-4 py-3.5 text-slate-600">{r.message}</td>
                                            <td className="px-4 py-3.5">
                                                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                                    {r.status}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 text-right text-slate-600">{r.sent_by}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}
        </>
    );
}
