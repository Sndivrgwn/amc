import { Head, router } from '@inertiajs/react';
import { ChevronRight, Save, ShieldEllipsis } from 'lucide-react';
import { useState } from 'react';

type RoleItem = {
    id: number;
    code: string;
    name: string;
    users_count: number;
    permission_ids: number[];
};

type PermissionItem = {
    id: number;
    code: string;
    name: string;
};

type Props = {
    roles: RoleItem[];
    permissions: PermissionItem[];
};

export default function AdminRoles({ roles, permissions }: Props) {
    const [selectedMap, setSelectedMap] = useState<Record<number, number[]>>(() =>
        Object.fromEntries(roles.map((r) => [r.id, r.permission_ids])),
    );

    const togglePermission = (roleId: number, permId: number) => {
        setSelectedMap((prev) => {
            const current = prev[roleId] ?? [];
            const next = current.includes(permId)
                ? current.filter((id) => id !== permId)
                : [...current, permId];
            return { ...prev, [roleId]: next };
        });
    };

    const saveRole = (roleId: number) => {
        router.put(
            `/admin/roles/${roleId}/permissions`,
            { permission_ids: selectedMap[roleId] ?? [] },
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Hak Akses" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Hak Akses</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Pengaturan</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Hak Akses &amp; Permission
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Kelola izin akses setiap role internal pada operasional toko buku.
                </p>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
                {roles.map((role) => {
                    const current = selectedMap[role.id] ?? [];
                    return (
                        <section key={role.id} className="portal-card p-5">
                            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                                        <ShieldEllipsis className="size-4" />
                                    </div>
                                    <div>
                                        <h2 className="text-sm font-bold text-slate-950">{role.name}</h2>
                                        <p className="text-[11px] text-slate-500">
                                            Kode: <span className="font-mono">{role.code}</span> · {role.users_count} pengguna
                                        </p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => saveRole(role.id)}
                                    className="portal-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs"
                                >
                                    <Save className="size-3.5" />
                                    <span>Simpan</span>
                                </button>
                            </div>

                            <div className="mt-4 grid gap-2 sm:grid-cols-2">
                                {permissions.map((perm) => {
                                    const checked = current.includes(perm.id);
                                    return (
                                        <label
                                            key={perm.id}
                                            className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200/80 p-2.5 text-xs hover:bg-slate-50"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={checked}
                                                onChange={() => togglePermission(role.id, perm.id)}
                                                className="mt-0.5 size-4 rounded border-slate-300 text-[#007bff]"
                                            />
                                            <div>
                                                <div className="font-semibold text-slate-800">{perm.name}</div>
                                                <div className="font-mono text-[10.5px] text-slate-400">{perm.code}</div>
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>
                        </section>
                    );
                })}
            </div>
        </>
    );
}
