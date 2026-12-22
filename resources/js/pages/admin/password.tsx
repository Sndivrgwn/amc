import { Head, useForm } from '@inertiajs/react';
import { ChevronRight, KeyRound } from 'lucide-react';
import type { FormEvent } from 'react';

export default function AdminPassword() {
    const form = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.put('/admin/password', {
            preserveScroll: true,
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
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">Pengaturan</p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Ganti Password
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Perbarui password akun Super Admin secara berkala untuk menjaga keamanan sistem.
                </p>
            </div>

            <form onSubmit={submit} className="portal-card mt-6 max-w-xl space-y-4 p-6">
                <div>
                    <label className="text-xs font-semibold text-slate-700">Password Saat Ini</label>
                    <input
                        type="password"
                        required
                        value={form.data.current_password}
                        onChange={(e) => form.setData('current_password', e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                    />
                    {form.errors.current_password && <p className="mt-1 text-xs text-rose-600">{form.errors.current_password}</p>}
                </div>

                <div>
                    <label className="text-xs font-semibold text-slate-700">Password Baru</label>
                    <input
                        type="password"
                        required
                        value={form.data.password}
                        onChange={(e) => form.setData('password', e.target.value)}
                        placeholder="Minimal 8 karakter, huruf besar, huruf kecil, dan angka"
                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                    />
                    {form.errors.password && <p className="mt-1 text-xs text-rose-600">{form.errors.password}</p>}
                </div>

                <div>
                    <label className="text-xs font-semibold text-slate-700">Konfirmasi Password Baru</label>
                    <input
                        type="password"
                        required
                        value={form.data.password_confirmation}
                        onChange={(e) => form.setData('password_confirmation', e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm focus:border-[#007bff] focus:outline-none"
                    />
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="portal-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs disabled:opacity-60"
                    >
                        <KeyRound className="size-3.5" />
                        <span>{form.processing ? 'Menyimpan...' : 'Simpan Password'}</span>
                    </button>
                </div>
            </form>
        </>
    );
}
