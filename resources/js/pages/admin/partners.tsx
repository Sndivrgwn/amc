import { Head, router, useForm } from '@inertiajs/react';
import {
    CheckCircle2,
    ChevronRight,
    Clock,
    Eye,
    Plus,
    Search,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { formatRupiah } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type PendingPartner = {
    id: string;
    business_name: string;
    email: string;
    pic_name: string;
    created_at: string;
};

type PartnerRow = {
    id: string;
    user_id: string;
    business_name: string;
    email: string;
    phone: string;
    pic_name: string;
    pic_phone: string;
    city: string;
    province: string;
    address: string;
    notes: string;
    status: string;
    raw_status: 'active' | 'inactive' | 'suspended';
    credit_limit: number;
    used_amount: number;
    reserved_amount: number;
    available_amount: number;
    credit_status: 'active' | 'frozen';
};

type Props = {
    pending_partners: PendingPartner[];
    partners: {
        data: PartnerRow[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
    filters: {
        search: string;
        status: string;
    };
};

export default function AdminPartners({ pending_partners, partners, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [createOpen, setCreateOpen] = useState(false);
    const [detailPartner, setDetailPartner] = useState<PartnerRow | null>(null);

    const createForm = useForm({
        business_name: '',
        pic_name: '',
        email: '',
        phone: '',
        password: 'Password123!',
        credit_limit: '0',
        city: '',
        province: '',
        address: '',
    });

    const editForm = useForm({
        business_name: '',
        pic_name: '',
        business_phone: '',
        city: '',
        province: '',
        address: '',
        notes: '',
        status: 'active' as 'active' | 'inactive' | 'suspended',
        credit_limit: '0',
        credit_status: 'active' as 'active' | 'frozen',
    });

    const applyFilter = (nextSearch: string, nextStatus: string) => {
        router.get(
            '/admin/partners',
            { search: nextSearch || undefined, status: nextStatus !== 'Semua' ? nextStatus : undefined },
            { preserveState: true, replace: true },
        );
    };

    const openDetail = (p: PartnerRow) => {
        setDetailPartner(p);
        editForm.setData({
            business_name: p.business_name,
            pic_name: p.pic_name === '-' ? '' : p.pic_name,
            business_phone: p.phone,
            city: p.city,
            province: p.province,
            address: p.address,
            notes: p.notes,
            status: p.raw_status,
            credit_limit: String(p.credit_limit),
            credit_status: p.credit_status,
        });
    };

    const handleCreate = (e: FormEvent) => {
        e.preventDefault();
        createForm.post('/admin/partners', {
            preserveScroll: true,
            onSuccess: () => {
                setCreateOpen(false);
                createForm.reset();
            },
        });
    };

    const handleUpdate = (e: FormEvent) => {
        e.preventDefault();
        if (!detailPartner) return;
        editForm.patch(`/admin/partners/${detailPartner.id}`, {
            preserveScroll: true,
            onSuccess: () => setDetailPartner(null),
        });
    };

    const handleApprove = (partnerId: string) => {
        router.post(`/admin/partners/${partnerId}/approve`, {}, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Data Partner" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Data Partner</span>
            </div>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Super Admin
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Data Partner
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Kelola akun Partner, status, tempo pembayaran, dan pemakaian kredit.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setCreateOpen(true)}
                    className="portal-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.28)]"
                >
                    <Plus className="size-4" />
                    <span>Tambah Partner</span>
                </button>
            </div>

            {/* Menunggu Persetujuan */}
            {pending_partners.length > 0 && (
                <section className="portal-card mt-6 overflow-hidden">
                    <div className="border-b border-slate-100 p-5">
                        <h2 className="text-base font-bold text-slate-950">Menunggu Persetujuan</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Akun Partner yang mendaftar sendiri dan belum disetujui oleh Admin.
                        </p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                                <tr>
                                    <th className="px-5 py-3">Partner</th>
                                    <th className="px-4 py-3">PIC</th>
                                    <th className="px-4 py-3">Status Akun</th>
                                    <th className="px-5 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {pending_partners.map((p) => (
                                    <tr key={p.id}>
                                        <td className="px-5 py-4">
                                            <div className="font-bold text-slate-950">{p.business_name}</div>
                                            <div className="text-[11px] text-slate-500">{p.email}</div>
                                        </td>
                                        <td className="px-4 py-4 text-slate-700">{p.pic_name}</td>
                                        <td className="px-4 py-4">
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700">
                                                <Clock className="size-3.5" />
                                                Menunggu Persetujuan
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() => handleApprove(p.id)}
                                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#007bff] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0069d9]"
                                            >
                                                <CheckCircle2 className="size-3.5" />
                                                <span>Setujui</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}

            {/* Daftar Partner */}
            <section className="portal-card mt-6 overflow-hidden">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 p-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Daftar Partner</h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Partner aktif dan akun yang sudah disetujui.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Cari</label>
                            <div className="relative mt-1">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && applyFilter(search, status)}
                                    placeholder="Nama usaha / PIC / email..."
                                    className="h-9 w-56 rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] font-semibold text-slate-600">Status</label>
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    applyFilter(search, e.target.value);
                                }}
                                className="mt-1 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#007bff] focus:outline-none"
                            >
                                <option value="Semua">Semua</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="suspended">Suspended</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3">Partner</th>
                                <th className="px-4 py-3">PIC</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Batas Kredit</th>
                                <th className="px-4 py-3 text-right">Used</th>
                                <th className="px-4 py-3 text-right">Kredit Ditahan</th>
                                <th className="px-4 py-3 text-right">Available</th>
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {partners.data.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-5 py-10 text-center text-slate-500">
                                        Tidak ada data partner ditemukan.
                                    </td>
                                </tr>
                            ) : (
                                partners.data.map((p) => (
                                    <tr key={p.id} className="hover:bg-slate-50/60">
                                        <td className="px-5 py-3.5">
                                            <div className="font-bold text-slate-900">{p.business_name}</div>
                                            <div className="text-[11px] text-slate-500">{p.email}</div>
                                        </td>
                                        <td className="px-4 py-3.5 text-slate-700">{p.pic_name}</td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={cn(
                                                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                    p.raw_status === 'active'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : p.raw_status === 'suspended'
                                                          ? 'bg-rose-50 text-rose-700'
                                                          : 'bg-slate-100 text-slate-600',
                                                )}
                                            >
                                                {p.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-slate-700">
                                            {formatRupiah(p.credit_limit)}
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-slate-700">
                                            {formatRupiah(p.used_amount)}
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-slate-700">
                                            {formatRupiah(p.reserved_amount)}
                                        </td>
                                        <td className="px-4 py-3.5 text-right font-bold text-slate-950">
                                            {formatRupiah(p.available_amount)}
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <button
                                                type="button"
                                                onClick={() => openDetail(p)}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                                            >
                                                <Eye className="size-3.5" />
                                                <span>Detail</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {partners.links.length > 3 && (
                    <div className="flex flex-wrap items-center justify-end gap-1.5 border-t border-slate-100 px-5 py-3.5">
                        {partners.links.map((link, idx) => (
                            <button
                                key={idx}
                                type="button"
                                disabled={!link.url}
                                onClick={() => link.url && router.visit(link.url, { preserveScroll: true })}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={cn(
                                    'rounded-lg px-3 py-1.5 text-xs font-semibold transition',
                                    link.active
                                        ? 'bg-[#007bff] text-white'
                                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40',
                                )}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Modal Tambah Partner */}
            {createOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <div>
                                <h3 className="text-base font-bold text-slate-950">Tambah Partner Baru</h3>
                                <p className="text-xs text-slate-500">Buat akun usaha Partner beserta batas kredit awalnya.</p>
                            </div>
                            <button type="button" onClick={() => setCreateOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>

                        <form onSubmit={handleCreate} className="mt-4 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Nama Usaha *</label>
                                    <input
                                        type="text"
                                        required
                                        value={createForm.data.business_name}
                                        onChange={(e) => createForm.setData('business_name', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                    {createForm.errors.business_name && <p className="mt-1 text-xs text-rose-600">{createForm.errors.business_name}</p>}
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Nama PIC *</label>
                                    <input
                                        type="text"
                                        required
                                        value={createForm.data.pic_name}
                                        onChange={(e) => createForm.setData('pic_name', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Email *</label>
                                    <input
                                        type="email"
                                        required
                                        value={createForm.data.email}
                                        onChange={(e) => createForm.setData('email', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                    {createForm.errors.email && <p className="mt-1 text-xs text-rose-600">{createForm.errors.email}</p>}
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Nomor HP</label>
                                    <input
                                        type="text"
                                        value={createForm.data.phone}
                                        onChange={(e) => createForm.setData('phone', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Password Awal *</label>
                                    <input
                                        type="text"
                                        required
                                        value={createForm.data.password}
                                        onChange={(e) => createForm.setData('password', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Batas Kredit (Rp)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={createForm.data.credit_limit}
                                        onChange={(e) => createForm.setData('credit_limit', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Kota</label>
                                    <input
                                        type="text"
                                        value={createForm.data.city}
                                        onChange={(e) => createForm.setData('city', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Provinsi</label>
                                    <input
                                        type="text"
                                        value={createForm.data.province}
                                        onChange={(e) => createForm.setData('province', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-slate-700">Alamat</label>
                                <textarea
                                    rows={2}
                                    value={createForm.data.address}
                                    onChange={(e) => createForm.setData('address', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setCreateOpen(false)}
                                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={createForm.processing}
                                    className="portal-btn-primary px-4 py-2 text-xs disabled:opacity-60"
                                >
                                    {createForm.processing ? 'Menyimpan...' : 'Simpan Partner'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Detail & Edit Partner */}
            {detailPartner && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <div>
                                <h3 className="text-base font-bold text-slate-950">{detailPartner.business_name}</h3>
                                <p className="text-xs text-slate-500">{detailPartner.email}</p>
                            </div>
                            <button type="button" onClick={() => setDetailPartner(null)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-3 text-xs sm:grid-cols-3">
                            <div>
                                <span className="text-slate-500">Used</span>
                                <p className="font-bold text-slate-900">{formatRupiah(detailPartner.used_amount)}</p>
                            </div>
                            <div>
                                <span className="text-slate-500">Ditahan</span>
                                <p className="font-bold text-slate-900">{formatRupiah(detailPartner.reserved_amount)}</p>
                            </div>
                            <div>
                                <span className="text-slate-500">Available</span>
                                <p className="font-bold text-emerald-700">{formatRupiah(detailPartner.available_amount)}</p>
                            </div>
                        </div>

                        <form onSubmit={handleUpdate} className="mt-4 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Nama Usaha</label>
                                    <input
                                        type="text"
                                        required
                                        value={editForm.data.business_name}
                                        onChange={(e) => editForm.setData('business_name', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Nama PIC</label>
                                    <input
                                        type="text"
                                        value={editForm.data.pic_name}
                                        onChange={(e) => editForm.setData('pic_name', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Status Partner</label>
                                    <select
                                        value={editForm.data.status}
                                        onChange={(e) => editForm.setData('status', e.target.value as 'active' | 'inactive' | 'suspended')}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="suspended">Suspended</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Batas Kredit (Rp)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        required
                                        value={editForm.data.credit_limit}
                                        onChange={(e) => editForm.setData('credit_limit', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Status Kredit</label>
                                    <select
                                        value={editForm.data.credit_status}
                                        onChange={(e) => editForm.setData('credit_status', e.target.value as 'active' | 'frozen')}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    >
                                        <option value="active">Active</option>
                                        <option value="frozen">Frozen</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-700">Telepon Usaha</label>
                                    <input
                                        type="text"
                                        value={editForm.data.business_phone}
                                        onChange={(e) => editForm.setData('business_phone', e.target.value)}
                                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-slate-700">Alamat</label>
                                <textarea
                                    rows={2}
                                    value={editForm.data.address}
                                    onChange={(e) => editForm.setData('address', e.target.value)}
                                    className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setDetailPartner(null)}
                                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    Tutup
                                </button>
                                <button
                                    type="submit"
                                    disabled={editForm.processing}
                                    className="portal-btn-primary px-4 py-2 text-xs disabled:opacity-60"
                                >
                                    {editForm.processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
