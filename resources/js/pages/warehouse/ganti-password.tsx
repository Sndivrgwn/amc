import { Head, useForm } from '@inertiajs/react';
import { ChevronRight, Eye, EyeOff, KeyRound, Save } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';

export default function WarehouseGantiPassword() {
    const [showPassword, setShowPassword] = useState(false);
    const form = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        form.put('/warehouse/ganti-password', {
            onSuccess: () => form.reset(),
        });
    };

    return (
        <>
            <Head title="Ganti Password" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Ganti Password</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                    Pengaturan Akun
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Ganti Password
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Perbarui password akun admin yang sedang digunakan.
                </p>
            </div>

            <div className="portal-card mt-5 max-w-2xl p-6">
                <div className="flex items-center gap-3.5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <KeyRound className="size-4.5" />
                    </div>
                    <div>
                        <h2 className="text-base font-bold text-slate-950">Keamanan Password</h2>
                        <p className="text-xs text-slate-500">
                            Masukkan password saat ini terlebih dahulu, lalu buat password baru.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Password Saat Ini
                        </label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={form.data.current_password}
                            onChange={(e) => form.setData('current_password', e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                        {form.errors.current_password && (
                            <p className="mt-1 text-xs text-rose-600">{form.errors.current_password}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Password Baru
                        </label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={form.data.password}
                            onChange={(e) => form.setData('password', e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                        {form.errors.password && (
                            <p className="mt-1 text-xs text-rose-600">{form.errors.password}</p>
                        )}
                        <p className="mt-1.5 text-[11px] text-slate-500">
                            Minimal 8 karakter, mengandung huruf besar, huruf kecil, dan angka.
                        </p>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-800">
                            Konfirmasi Password Baru
                        </label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={form.data.password_confirmation}
                            onChange={(e) => form.setData('password_confirmation', e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-[#007bff] focus:outline-none"
                        />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            {showPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                            <span>{showPassword ? 'Sembunyikan Password' : 'Lihat Password'}</span>
                        </button>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="portal-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs shadow-[0_6px_16px_rgba(0,123,255,0.28)] disabled:opacity-60"
                        >
                            <Save className="size-3.5" />
                            <span>{form.processing ? 'Menyimpan...' : 'Simpan Password Baru'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
