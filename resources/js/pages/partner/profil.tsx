import { Head, useForm } from '@inertiajs/react';
import {
    Building2,
    ChevronRight,
    Eye,
    EyeOff,
    FileText,
    Lock,
    Mail,
    MapPin,
    Pencil,
    Phone,
    User,
    X,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

type Props = {
    account: {
        full_name: string;
        phone: string;
        email: string;
    };
    business: {
        business_name: string;
        business_phone: string;
        pic_name: string;
        pic_phone: string;
        city: string;
        province: string;
        address: string;
        notes: string;
        status: string;
    };
};

export default function PartnerProfil({ account, business }: Props) {
    const [accountModalOpen, setAccountModalOpen] = useState(false);
    const [businessModalOpen, setBusinessModalOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [optimisticAccount, setOptimisticAccount] = useState(account);
    const [optimisticBusiness, setOptimisticBusiness] = useState(business);

    useEffect(() => setOptimisticAccount(account), [account]);
    useEffect(() => setOptimisticBusiness(business), [business]);

    const accountForm = useForm({
        full_name: account.full_name,
        phone: account.phone,
    });

    const businessForm = useForm({
        business_name: business.business_name,
        business_phone: business.business_phone,
        pic_name: business.pic_name,
        pic_phone: business.pic_phone,
        city: business.city,
        province: business.province,
        address: business.address,
        notes: business.notes,
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handleSaveAccount = (e: FormEvent) => {
        e.preventDefault();
        const prev = optimisticAccount;
        setOptimisticAccount({
            ...optimisticAccount,
            full_name: accountForm.data.full_name,
            phone: accountForm.data.phone,
        });
        setAccountModalOpen(false);
        accountForm.patch('/partner/profil/akun', {
            preserveScroll: true,
            onError: () => {
                setOptimisticAccount(prev);
                setAccountModalOpen(true);
                toast.error('Gagal menyimpan profil akun.');
            },
        });
    };

    const handleSaveBusiness = (e: FormEvent) => {
        e.preventDefault();
        const prev = optimisticBusiness;
        setOptimisticBusiness({
            ...optimisticBusiness,
            ...businessForm.data,
        });
        setBusinessModalOpen(false);
        businessForm.patch('/partner/profil/usaha', {
            preserveScroll: true,
            onError: () => {
                setOptimisticBusiness(prev);
                setBusinessModalOpen(true);
                toast.error('Gagal menyimpan data usaha.');
            },
        });
    };

    const handleChangePassword = (e: FormEvent) => {
        e.preventDefault();
        passwordForm.put('/partner/profil/password', {
            onSuccess: () => passwordForm.reset(),
        });
    };

    return (
        <>
            <Head title="Profil Usaha" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Profil Usaha</span>
            </div>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                        Partner Account
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                        Profile Partner
                    </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setAccountModalOpen(true)}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
                    >
                        <User className="size-3.5" />
                        <span>Edit Profil Akun</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setBusinessModalOpen(true)}
                        className="portal-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.25)]"
                    >
                        <Building2 className="size-3.5" />
                        <span>Edit Data Usaha</span>
                    </button>
                </div>
            </div>

            <div className="portal-card mt-6 p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h2 className="text-base font-bold text-slate-950">
                            Profil Akun
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Identitas pengguna yang mengelola akun Partner.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setAccountModalOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                        <Pencil className="size-3.5" />
                        <span>Edit Profil Akun</span>
                    </button>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-xs text-slate-400">Nama Lengkap</p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                            {optimisticAccount.full_name}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-400">Telepon Akun</p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                            {optimisticAccount.phone || 'Belum tersedia'}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-400">
                            Email Login (tidak dapat diubah di sini)
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                            {optimisticAccount.email}
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-base font-bold text-slate-950">
                        Data Usaha
                    </h2>
                    <p className="text-xs text-slate-500">
                        Informasi toko, penanggung jawab, dan alamat pengiriman.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setBusinessModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                    <Pencil className="size-3.5" />
                    <span>Edit Data Usaha</span>
                </button>
            </div>

            <div className="portal-card mt-3 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                        <div className="flex size-11 items-center justify-center rounded-2xl bg-[#eff6ff] text-[#007bff]">
                            <Building2 className="size-5" />
                        </div>
                        <div>
                            <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                                Profile Partner
                            </p>
                            <h3 className="text-base font-bold text-slate-950">
                                {optimisticBusiness.business_name}
                            </h3>
                        </div>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                        {optimisticBusiness.status}
                    </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            <User className="size-3.5 text-[#007bff]" />
                            <span>PIC</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-900">
                            {optimisticBusiness.pic_name || 'Belum tersedia'}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            <Phone className="size-3.5 text-[#007bff]" />
                            <span>Telepon PIC</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-700">
                            {optimisticBusiness.pic_phone || 'Belum tersedia'}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            <Phone className="size-3.5 text-[#007bff]" />
                            <span>Telepon Usaha</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-700">
                            {optimisticBusiness.business_phone || 'Belum tersedia'}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            <Mail className="size-3.5 text-[#007bff]" />
                            <span>Email Akun</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-900">
                            {optimisticAccount.email}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            <MapPin className="size-3.5 text-[#007bff]" />
                            <span>Kota dan Provinsi</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-700">
                            {optimisticBusiness.city || optimisticBusiness.province
                                ? `${optimisticBusiness.city}${optimisticBusiness.city && optimisticBusiness.province ? ', ' : ''}${optimisticBusiness.province}`
                                : 'Belum tersedia'}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            <MapPin className="size-3.5 text-[#007bff]" />
                            <span>Alamat Usaha</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-700">
                            {optimisticBusiness.address || 'Belum tersedia'}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            <FileText className="size-3.5 text-[#007bff]" />
                            <span>Catatan</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-700">
                            {optimisticBusiness.notes || 'Belum tersedia'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="portal-card mt-6 p-6">
                <div className="flex items-center gap-3.5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <Lock className="size-4.5" />
                    </div>
                    <div>
                        <h2 className="text-base font-bold text-slate-950">
                            Keamanan Akun
                        </h2>
                        <p className="text-xs text-slate-500">
                            Ganti password akun Partner secara berkala untuk menjaga keamanan akun.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleChangePassword} className="mt-5 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Password Saat Ini
                        </label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={passwordForm.data.current_password}
                            onChange={(e) =>
                                passwordForm.setData('current_password', e.target.value)
                            }
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                        {passwordForm.errors.current_password && (
                            <p className="mt-1 text-xs text-rose-600">
                                {passwordForm.errors.current_password}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Password Baru
                        </label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={passwordForm.data.password}
                            onChange={(e) =>
                                passwordForm.setData('password', e.target.value)
                            }
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                        {passwordForm.errors.password && (
                            <p className="mt-1 text-xs text-rose-600">
                                {passwordForm.errors.password}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Konfirmasi Password Baru
                        </label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={passwordForm.data.password_confirmation}
                            onChange={(e) =>
                                passwordForm.setData(
                                    'password_confirmation',
                                    e.target.value,
                                )
                            }
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007bff] hover:underline"
                    >
                        {showPassword ? (
                            <EyeOff className="size-3.5" />
                        ) : (
                            <Eye className="size-3.5" />
                        )}
                        <span>
                            {showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                        </span>
                    </button>

                    <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
                        Password baru minimal 8 karakter dan harus menggunakan kombinasi huruf besar, huruf kecil, serta angka.
                    </div>

                    <button
                        type="submit"
                        disabled={passwordForm.processing}
                        className="portal-btn-primary px-5 py-2.5 text-xs shadow-[0_4px_12px_rgba(0,123,255,0.25)] disabled:opacity-60"
                    >
                        {passwordForm.processing ? 'Menyimpan...' : 'Ganti Password'}
                    </button>
                </form>
            </div>

            {accountModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
                    onClick={() => setAccountModalOpen(false)}
                >
                    <div
                        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <h3 className="text-base font-bold text-slate-950">
                                    Edit Profil Akun
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    Perbarui nama dan nomor telepon pengguna. Email login tidak diubah demi keamanan akun.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setAccountModalOpen(false)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSaveAccount} className="mt-5 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    value={accountForm.data.full_name}
                                    onChange={(e) =>
                                        accountForm.setData('full_name', e.target.value)
                                    }
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                                {accountForm.errors.full_name && (
                                    <p className="mt-1 text-xs text-rose-600">
                                        {accountForm.errors.full_name}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Nomor Telepon
                                </label>
                                <input
                                    type="text"
                                    value={accountForm.data.phone}
                                    onChange={(e) =>
                                        accountForm.setData('phone', e.target.value)
                                    }
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                                {accountForm.errors.phone && (
                                    <p className="mt-1 text-xs text-rose-600">
                                        {accountForm.errors.phone}
                                    </p>
                                )}
                            </div>
                            <p className="text-xs text-slate-500">
                                Email login: {account.email}
                            </p>

                            <div className="flex justify-end gap-2.5 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setAccountModalOpen(false)}
                                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={accountForm.processing}
                                    className="portal-btn-primary px-4 py-2 text-xs disabled:opacity-60"
                                >
                                    Simpan Profil
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {businessModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
                    onClick={() => setBusinessModalOpen(false)}
                >
                    <div
                        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <h3 className="text-base font-bold text-slate-950">
                                    Edit Data Usaha
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    Perbarui informasi toko, kontak, PIC, dan alamat usaha Anda.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setBusinessModalOpen(false)}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSaveBusiness} className="mt-5 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-800">
                                        Nama Usaha
                                    </label>
                                    <input
                                        type="text"
                                        value={businessForm.data.business_name}
                                        onChange={(e) =>
                                            businessForm.setData('business_name', e.target.value)
                                        }
                                        className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-800">
                                        Telepon Usaha
                                    </label>
                                    <input
                                        type="text"
                                        value={businessForm.data.business_phone}
                                        onChange={(e) =>
                                            businessForm.setData('business_phone', e.target.value)
                                        }
                                        className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-800">
                                        Nama PIC
                                    </label>
                                    <input
                                        type="text"
                                        value={businessForm.data.pic_name}
                                        onChange={(e) =>
                                            businessForm.setData('pic_name', e.target.value)
                                        }
                                        className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-800">
                                        Telepon PIC
                                    </label>
                                    <input
                                        type="text"
                                        value={businessForm.data.pic_phone}
                                        onChange={(e) =>
                                            businessForm.setData('pic_phone', e.target.value)
                                        }
                                        className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-800">
                                        Kota
                                    </label>
                                    <input
                                        type="text"
                                        value={businessForm.data.city}
                                        onChange={(e) =>
                                            businessForm.setData('city', e.target.value)
                                        }
                                        className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-800">
                                        Provinsi
                                    </label>
                                    <input
                                        type="text"
                                        value={businessForm.data.province}
                                        onChange={(e) =>
                                            businessForm.setData('province', e.target.value)
                                        }
                                        className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Alamat Usaha
                                </label>
                                <textarea
                                    rows={3}
                                    value={businessForm.data.address}
                                    onChange={(e) =>
                                        businessForm.setData('address', e.target.value)
                                    }
                                    className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Catatan
                                </label>
                                <textarea
                                    rows={2}
                                    value={businessForm.data.notes}
                                    onChange={(e) =>
                                        businessForm.setData('notes', e.target.value)
                                    }
                                    className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-[#007bff] focus:outline-none"
                                />
                            </div>

                            <div className="flex justify-end gap-2.5 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setBusinessModalOpen(false)}
                                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={businessForm.processing}
                                    className="portal-btn-primary px-4 py-2 text-xs disabled:opacity-60"
                                >
                                    Simpan Perubahan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
