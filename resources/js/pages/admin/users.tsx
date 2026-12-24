import { Head, router, useForm } from '@inertiajs/react';
import {
    ChevronRight,
    Eye,
    EyeOff,
    Pencil,
    Plus,
    Save,
    Trash2,
    UserPlus,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type AdminRole = { id: number; code: string; name: string };

type UserRow = {
    id: string;
    name: string;
    email: string;
    phone: string;
    role_id: number | null;
    role_code: string;
    role_name: string;
    status: string;
    raw_status: string;
    last_login_at: string;
    created_at: string;
    is_self: boolean;
};

type Props = {
    users: {
        data: UserRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    admin_roles: AdminRole[];
    filters: { view: string; search: string; status: string };
};

export default function AdminUsers({ users, admin_roles, filters }: Props) {
    const [view, setView] = useState(filters.view || 'admins');
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [showPw, setShowPw] = useState(false);
    const [editTarget, setEditTarget] = useState<UserRow | null>(null);
    const [promoteTarget, setPromoteTarget] = useState<UserRow | null>(null);

    const createForm = useForm({
        name: '',
        email: '',
        phone: '',
        status: 'active',
        password: '',
        password_confirmation: '',
        role_id: String(admin_roles[0]?.id ?? ''),
    });

    const editForm = useForm({
        name: '',
        email: '',
        phone: '',
        status: 'active',
        role_id: '',
        password: '',
    });

    const promoteForm = useForm({
        role_id: String(admin_roles[0]?.id ?? ''),
    });

    const applyFilter = (nextView: string, nextSearch: string, nextStatus: string) => {
        router.get(
            '/admin/users',
            {
                view: nextView !== 'admins' ? nextView : undefined,
                search: nextSearch || undefined,
                status: nextStatus !== 'Semua' ? nextStatus : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const submitCreate = (e: FormEvent) => {
        e.preventDefault();
        createForm.post('/admin/users', {
            preserveScroll: true,
            onSuccess: () => {
                setShowCreateForm(false);
                createForm.reset();
            },
        });
    };

    const openEdit = (u: UserRow) => {
        setEditTarget(u);
        editForm.setData({
            name: u.name,
            email: u.email,
            phone: u.phone,
            status: u.raw_status,
            role_id: String(u.role_id ?? admin_roles[0]?.id ?? ''),
            password: '',
        });
    };

    const submitEdit = (e: FormEvent) => {
        e.preventDefault();
        if (!editTarget) return;
        editForm.put(`/admin/users/${editTarget.id}`, {
            preserveScroll: true,
            onSuccess: () => setEditTarget(null),
        });
    };

    const submitPromote = (e: FormEvent) => {
        e.preventDefault();
        if (!promoteTarget) return;
        promoteForm.post(`/admin/users/${promoteTarget.id}/promote`, {
            preserveScroll: true,
            onSuccess: () => setPromoteTarget(null),
        });
    };

    const handleDelete = (u: UserRow) => {
        if (!window.confirm(`Hapus akun admin "${u.name}" (${u.email})?`)) return;
        router.delete(`/admin/users/${u.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Admin Users" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Pengguna</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Manajemen Akses
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Kelola Pengguna &amp; Admin
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Super Admin dapat membuat akun admin, mengatur role, serta mengangkat pelanggan dan partner menjadi admin Finance, Warehouse, dan lainnya.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowCreateForm((v) => !v)}
                    className="portal-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                >
                    <Plus className="size-4" />
                    <span>Tambah Admin Baru</span>
                </button>
            </div>

            {/* Security Warning Note */}
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-800">
                <div className="font-bold">Catatan keamanan</div>
                <p className="mt-0.5">
                    Satu role dapat dimiliki banyak admin, misalnya dua akun Finance Admin. Berikan role hanya sesuai kebutuhan kerja; hindari memberikan Super Admin kepada akun operasional.
                </p>
            </div>

            {/* Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={() => {
                        setView('admins');
                        applyFilter('admins', search, status);
                    }}
                    className={cn(
                        'rounded-xl px-4 py-2 text-xs font-semibold transition',
                        view === 'admins'
                            ? 'bg-[#007bff] text-white shadow-xs'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                    )}
                >
                    Daftar Admin
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setView('customers');
                        applyFilter('customers', search, status);
                    }}
                    className={cn(
                        'rounded-xl px-4 py-2 text-xs font-semibold transition',
                        view === 'customers'
                            ? 'bg-[#007bff] text-white shadow-xs'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                    )}
                >
                    Pengguna &amp; Partner (Jadikan Admin)
                </button>
            </div>

            {/* Inline Tambah Admin Baru Form (matches screenshot 16.38.31) */}
            {showCreateForm && (
                <section className="portal-card mt-5 p-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">Tambah Admin Baru</h2>
                            <p className="text-xs text-slate-500">
                                Atur data akun dan role. Beberapa orang boleh menggunakan role yang sama.
                            </p>
                        </div>
                        <button type="button" onClick={() => setShowCreateForm(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                            <X className="size-4" />
                        </button>
                    </div>

                    <form onSubmit={submitCreate} className="mt-5 space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Nama</label>
                                <input
                                    type="text"
                                    required
                                    value={createForm.data.name}
                                    onChange={(e) => createForm.setData('name', e.target.value)}
                                    placeholder="Contoh: Admin Gudang"
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                                {createForm.errors.name && <p className="mt-1 text-xs text-rose-600">{createForm.errors.name}</p>}
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={createForm.data.email}
                                    onChange={(e) => createForm.setData('email', e.target.value)}
                                    placeholder="admin@example.com"
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                                {createForm.errors.email && <p className="mt-1 text-xs text-rose-600">{createForm.errors.email}</p>}
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Phone</label>
                                <input
                                    type="text"
                                    value={createForm.data.phone}
                                    onChange={(e) => createForm.setData('phone', e.target.value)}
                                    placeholder="Opsional"
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Status</label>
                                <select
                                    value={createForm.data.status}
                                    onChange={(e) => createForm.setData('status', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Password</label>
                                <div className="relative mt-1">
                                    <input
                                        type={showPw ? 'text' : 'password'}
                                        required
                                        value={createForm.data.password}
                                        onChange={(e) => createForm.setData('password', e.target.value)}
                                        placeholder="Minimal 8 karakter"
                                        className="h-10 w-full rounded-xl border border-slate-200 pr-10 pl-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                    <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400">
                                        {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                                    </button>
                                </div>
                                {createForm.errors.password && <p className="mt-1 text-xs text-rose-600">{createForm.errors.password}</p>}
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Konfirmasi Password</label>
                                <input
                                    type={showPw ? 'text' : 'password'}
                                    required
                                    value={createForm.data.password_confirmation}
                                    onChange={(e) => createForm.setData('password_confirmation', e.target.value)}
                                    placeholder="Ulangi password"
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-slate-700">Role</label>
                            <p className="text-[11px] text-slate-500">Pilih role untuk user admin ini.</p>
                            <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                                {admin_roles.map((r) => (
                                    <label
                                        key={r.id}
                                        className={cn(
                                            'flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition',
                                            String(r.id) === createForm.data.role_id
                                                ? 'border-[#007bff] bg-[#eff6ff]/60 text-[#007bff]'
                                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                                        )}
                                    >
                                        <input
                                            type="radio"
                                            name="create_role_id"
                                            value={r.id}
                                            checked={String(r.id) === createForm.data.role_id}
                                            onChange={() => createForm.setData('role_id', String(r.id))}
                                        />
                                        <span>{r.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                            <button
                                type="button"
                                onClick={() => setShowCreateForm(false)}
                                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={createForm.processing}
                                className="portal-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                            >
                                <Save className="size-3.5" />
                                <span>Simpan User</span>
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {/* Table Card */}
            <section className="portal-card mt-5 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">
                            {view === 'customers' ? 'Daftar Pelanggan & Partner' : 'Daftar Admin Internal'}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            {view === 'customers'
                                ? 'Pilih akun pelanggan atau partner untuk dijadikan admin tanpa membuat akun baru. Hak akses sebelumnya akan diganti.'
                                : 'Ubah role pengguna admin atau tambahkan lebih dari satu admin dalam divisi yang sama.'}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Cari pengguna</label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && applyFilter(view, search, status)}
                                placeholder="Nama atau email..."
                                className="mt-1 h-9 w-48 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-[#007bff] focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Status</label>
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    applyFilter(view, search, e.target.value);
                                }}
                                className="mt-1 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs"
                            >
                                <option value="Semua">Semua status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">{view === 'customers' ? 'Pengguna' : 'User'}</th>
                                <th className="px-4 py-3">{view === 'customers' ? 'Jenis Akun' : 'Role'}</th>
                                <th className="px-4 py-3">Status</th>
                                {view === 'admins' && <th className="px-4 py-3">Last Login</th>}
                                <th className="px-4 py-3">{view === 'customers' ? 'Terdaftar' : 'Created'}</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {users.data.length === 0 ? (
                                <tr><td colSpan={6} className="px-5 py-10 text-center text-slate-500">Tidak ada pengguna ditemukan.</td></tr>
                            ) : (
                                users.data.map((u) => (
                                    <tr key={u.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5">
                                            <div className="font-bold text-slate-900">{u.name}</div>
                                            <div className="text-[11px] text-slate-400">{u.email}</div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className="inline-flex rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#007bff]">
                                                {view === 'customers' ? 'Partner' : u.role_name}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={cn(
                                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    u.raw_status === 'active'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'bg-slate-100 text-slate-600',
                                                )}
                                            >
                                                {u.status}
                                            </span>
                                        </td>
                                        {view === 'admins' && (
                                            <td className="px-4 py-3.5 text-slate-600">{u.last_login_at}</td>
                                        )}
                                        <td className="px-4 py-3.5 text-slate-600">{u.created_at}</td>
                                        <td className="px-5 py-3.5 text-right">
                                            {view === 'customers' ? (
                                                <button
                                                    type="button"
                                                    onClick={() => setPromoteTarget(u)}
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                                >
                                                    <UserPlus className="size-3.5" />
                                                    <span>Jadikan Admin</span>
                                                </button>
                                            ) : (
                                                <div className="inline-flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEdit(u)}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                                    >
                                                        <Pencil className="size-3" /> Edit
                                                    </button>
                                                    {!u.is_self && (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(u)}
                                                            className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                                                        >
                                                            <Trash2 className="size-3" /> Hapus
                                                        </button>
                                                    )}
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Edit Admin Modal */}
            {editTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-bold text-slate-950">Edit Admin</h3>
                            <button type="button" onClick={() => setEditTarget(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <form onSubmit={submitEdit} className="mt-4 space-y-3.5">
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Nama</label>
                                <input
                                    type="text"
                                    required
                                    value={editForm.data.name}
                                    onChange={(e) => editForm.setData('name', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={editForm.data.email}
                                    onChange={(e) => editForm.setData('email', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Role</label>
                                <select
                                    value={editForm.data.role_id}
                                    onChange={(e) => editForm.setData('role_id', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                                >
                                    {admin_roles.map((r) => (
                                        <option key={r.id} value={r.id}>{r.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Status</label>
                                <select
                                    value={editForm.data.status}
                                    onChange={(e) => editForm.setData('status', e.target.value)}
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-700">Password Baru (opsional)</label>
                                <input
                                    type="password"
                                    value={editForm.data.password}
                                    onChange={(e) => editForm.setData('password', e.target.value)}
                                    placeholder="Kosongkan jika tidak ingin mengubah"
                                    className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm"
                                />
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button type="button" onClick={() => setEditTarget(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                                    Batal
                                </button>
                                <button type="submit" disabled={editForm.processing} className="portal-btn-primary px-4 py-2 text-xs">
                                    Simpan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Promote Customer/Partner Modal */}
            {promoteTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-bold text-slate-950">Jadikan Admin</h3>
                            <button type="button" onClick={() => setPromoteTarget(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>
                        <p className="mt-2 text-xs text-slate-600">
                            Pilih role admin untuk <strong>{promoteTarget.name}</strong> ({promoteTarget.email}).
                        </p>
                        <form onSubmit={submitPromote} className="mt-4 space-y-4">
                            <select
                                value={promoteForm.data.role_id}
                                onChange={(e) => promoteForm.setData('role_id', e.target.value)}
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                            >
                                {admin_roles.map((r) => (
                                    <option key={r.id} value={r.id}>{r.name}</option>
                                ))}
                            </select>
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setPromoteTarget(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
                                    Batal
                                </button>
                                <button type="submit" disabled={promoteForm.processing} className="portal-btn-primary px-4 py-2 text-xs">
                                    Konfirmasi Jadikan Admin
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
