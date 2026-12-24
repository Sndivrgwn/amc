import { Head, router } from '@inertiajs/react';
import { ChevronRight, Search, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type LogRow = {
    id: string;
    created_at: string;
    admin_name: string;
    admin_email: string;
    module: string;
    action: string;
    entity_type: string;
    entity_id: string;
    ip_address: string;
    user_agent: string;
    payload: Record<string, unknown> | null;
};

type Props = {
    total_count: number;
    logs: {
        data: LogRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    filters: { module: string; search: string };
};

export default function AdminAuditLogs({ total_count, logs, filters }: Props) {
    const [module, setModule] = useState(filters.module);
    const [search, setSearch] = useState(filters.search);
    const [detailLog, setDetailLog] = useState<LogRow | null>(null);

    const applyFilter = (nextSearch: string, nextModule: string) => {
        router.get(
            '/admin/audit-logs',
            {
                search: nextSearch || undefined,
                module: nextModule !== 'Semua' ? nextModule : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Riwayat Aktivitas" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Riwayat Aktivitas</span>
            </div>

            <section className="portal-card mt-5 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h1 className="text-lg font-extrabold text-slate-950">Riwayat Aktivitas</h1>
                        <p className="mt-0.5 text-xs text-slate-500">{total_count} aktivitas tercatat.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && applyFilter(search, module)}
                                placeholder="Cari admin / action..."
                                className="h-9 w-48 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                        <select
                            value={module}
                            onChange={(e) => {
                                setModule(e.target.value);
                                applyFilter(search, e.target.value);
                            }}
                            className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                        >
                            <option value="Semua">Semua Module</option>
                            <option value="AUTH">AUTH</option>
                            <option value="CATALOG">CATALOG</option>
                            <option value="INVENTORY">INVENTORY</option>
                            <option value="PARTNER">PARTNER</option>
                            <option value="ORDER">ORDER</option>
                            <option value="FINANCE">FINANCE</option>
                            <option value="USERS">USERS</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Waktu</th>
                                <th className="px-4 py-3">Admin</th>
                                <th className="px-3 py-3">Module</th>
                                <th className="px-3 py-3">Action</th>
                                <th className="px-3 py-3">Entity</th>
                                <th className="px-3 py-3">IP Address</th>
                                <th className="px-3 py-3">User Agent</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {logs.data.length === 0 ? (
                                <tr><td colSpan={8} className="px-5 py-10 text-center text-slate-500">Belum ada log aktivitas.</td></tr>
                            ) : (
                                logs.data.map((log) => (
                                    <tr key={log.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5 text-slate-600">{log.created_at}</td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-bold text-slate-900">{log.admin_name}</div>
                                            <div className="text-[11px] text-slate-400">{log.admin_email}</div>
                                        </td>
                                        <td className="px-3 py-3.5">
                                            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10.5px] font-bold text-slate-700">
                                                {log.module}
                                            </span>
                                        </td>
                                        <td className="px-3 py-3.5">
                                            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700">
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="px-3 py-3.5">
                                            <div className="font-semibold text-slate-800">{log.entity_type}</div>
                                            <div className="max-w-[160px] truncate font-mono text-[10.5px] text-slate-400">
                                                {log.entity_id}
                                            </div>
                                        </td>
                                        <td className="px-3 py-3.5 font-mono text-slate-600">{log.ip_address}</td>
                                        <td className="max-w-[180px] truncate px-3 py-3.5 text-slate-500">
                                            {log.user_agent}
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <button
                                                type="button"
                                                onClick={() => setDetailLog(log)}
                                                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                            >
                                                Detail
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {logs.links.length > 3 && (
                    <div className="flex flex-wrap justify-end gap-1.5 border-t border-slate-100 px-5 py-3.5">
                        {logs.links.map((link, idx) => (
                            <button
                                key={idx}
                                type="button"
                                disabled={!link.url}
                                onClick={() => link.url && router.visit(link.url, { preserveScroll: true })}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={cn(
                                    'rounded-lg px-3 py-1.5 text-xs font-semibold',
                                    link.active
                                        ? 'bg-[#007bff] text-white'
                                        : 'border border-slate-200 bg-white text-slate-700 disabled:opacity-40',
                                )}
                            />
                        ))}
                    </div>
                )}
            </section>

            {detailLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-bold text-slate-950">Detail Aktivitas</h3>
                            <button type="button" onClick={() => setDetailLog(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <div className="mt-4 space-y-2 text-xs">
                            <div><span className="font-semibold text-slate-500">Admin:</span> {detailLog.admin_name} ({detailLog.admin_email})</div>
                            <div><span className="font-semibold text-slate-500">Action:</span> {detailLog.module} · {detailLog.action}</div>
                            <div><span className="font-semibold text-slate-500">Entity:</span> {detailLog.entity_type} ({detailLog.entity_id})</div>
                            <div><span className="font-semibold text-slate-500">IP / UA:</span> {detailLog.ip_address} · {detailLog.user_agent}</div>
                            <div className="pt-2">
                                <div className="font-semibold text-slate-500">Payload:</div>
                                <pre className="mt-1 max-h-60 overflow-auto rounded-xl bg-slate-50 p-3 font-mono text-[11px] text-slate-800">
                                    {JSON.stringify(detailLog.payload ?? {}, null, 2)}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
