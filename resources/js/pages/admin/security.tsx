import { Head, router } from '@inertiajs/react';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type SecurityEventRow = {
    id: string;
    created_at: string;
    event_type: string;
    description: string;
    severity: string;
    user_name: string;
    correlation_id: string;
    endpoint: string;
    ip_address: string;
    verified: boolean;
};

type Props = {
    events: {
        data: SecurityEventRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    filters: { tab: string; severity: string };
};

export default function AdminSecurity({ events, filters }: Props) {
    const [tab, setTab] = useState(filters.tab || 'events');
    const [severity, setSeverity] = useState(filters.severity || 'Semua');

    const applyFilter = (nextTab: string, nextSeverity: string) => {
        router.get(
            '/admin/security',
            {
                tab: nextTab,
                severity: nextSeverity !== 'Semua' ? nextSeverity : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const verifyEvent = (id: string) => {
        router.post(`/admin/security/${id}/verify`, {}, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Keamanan Sistem" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Keamanan Sistem</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Keamanan</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Keamanan Sistem
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Pantau security events, riwayat login, dan verifikasi integritas log keamanan.
                </p>
            </div>

            {/* Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
                {[
                    { key: 'events', label: 'Security Events' },
                    { key: 'login', label: 'Login History' },
                    { key: 'reconciliation', label: 'Reconciliation' },
                ].map((t) => (
                    <button
                        key={t.key}
                        type="button"
                        onClick={() => {
                            setTab(t.key);
                            applyFilter(t.key, severity);
                        }}
                        className={cn(
                            'rounded-xl px-4 py-2 text-xs font-semibold transition',
                            tab === t.key
                                ? 'bg-[#007bff] text-white shadow-xs'
                                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                        )}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {/* Severity Filter */}
            <div className="portal-card mt-4 p-5">
                <label className="block text-xs font-semibold text-slate-700">Severity</label>
                <select
                    value={severity}
                    onChange={(e) => {
                        setSeverity(e.target.value);
                        applyFilter(tab, e.target.value);
                    }}
                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                >
                    <option value="Semua">Semua</option>
                    <option value="info">info</option>
                    <option value="warning">warning</option>
                    <option value="critical">critical</option>
                </select>
            </div>

            {/* Table */}
            <section className="portal-card mt-4 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Waktu</th>
                                <th className="px-4 py-3">Kejadian</th>
                                <th className="px-3 py-3">Tingkat</th>
                                <th className="px-3 py-3">Pengguna</th>
                                <th className="px-3 py-3">Kode Bantuan</th>
                                <th className="px-3 py-3">Halaman / Proses</th>
                                <th className="px-5 py-3 text-right">Integrity</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {events.data.length === 0 ? (
                                <tr><td colSpan={7} className="px-5 py-10 text-center text-slate-500">Belum ada security event.</td></tr>
                            ) : (
                                events.data.map((ev) => (
                                    <tr key={ev.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5 text-slate-600">{ev.created_at}</td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-bold text-slate-900">{ev.event_type}</div>
                                            <div className="text-[11px] text-slate-500">{ev.description}</div>
                                        </td>
                                        <td className="px-3 py-3.5">
                                            <span
                                                className={cn(
                                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    ev.severity === 'critical'
                                                        ? 'bg-rose-50 text-rose-700'
                                                        : ev.severity === 'warning'
                                                          ? 'bg-amber-50 text-amber-700'
                                                          : 'bg-[#eff6ff] text-[#007bff]',
                                                )}
                                            >
                                                {ev.severity}
                                            </span>
                                        </td>
                                        <td className="px-3 py-3.5 font-medium text-slate-800">{ev.user_name}</td>
                                        <td className="max-w-[160px] truncate px-3 py-3.5 font-mono text-[11px] text-slate-500">
                                            {ev.correlation_id}
                                        </td>
                                        <td className="px-3 py-3.5 font-mono text-[11px] text-slate-600">{ev.endpoint}</td>
                                        <td className="px-5 py-3.5 text-right">
                                            <button
                                                type="button"
                                                onClick={() => verifyEvent(ev.id)}
                                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                <ShieldCheck className="size-3.5 text-emerald-600" />
                                                <span>Verify</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    );
}
