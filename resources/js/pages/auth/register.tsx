import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, Store, UserPlus } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        full_name: '',
        username: '',
        email: '',
        business_name: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <>
            <Head title="Daftar Sebagai Partner" />
            <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4 py-8 sm:px-6 sm:py-10">
                <div className="grid w-full max-w-[1060px] items-center gap-8 sm:gap-12 lg:grid-cols-[1.05fr_440px]">
                    <div className="max-w-lg">
                        <span className="portal-pill">Akses Akun</span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:mt-5 sm:text-[44px] sm:leading-[1.12]">
                            Bergabung sebagai Partner distribusi buku.
                        </h1>
                        <p className="mt-5 text-[15px] leading-relaxed text-slate-500">
                            Daftarkan akun Partner Anda untuk mengakses katalog buku, pemesanan, fasilitas kredit, dan pelacakan tagihan.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_36px_rgba(15,23,42,0.06)] sm:p-8">
                        <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                            <UserPlus className="size-3.5" />
                            <span>Partner Registration</span>
                        </div>
                        <h2 className="mt-2 text-[22px] font-bold tracking-tight text-slate-950">
                            Daftar Sebagai Partner
                        </h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                            Buat akun Partner Anda. Setelah pendaftaran berhasil, akun perlu disetujui oleh Admin sebelum dapat digunakan untuk masuk.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    value={data.full_name}
                                    onChange={(e) => setData('full_name', e.target.value)}
                                    placeholder="Masukkan nama lengkap"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                />
                                {errors.full_name && (
                                    <p className="mt-1 text-xs text-rose-600">{errors.full_name}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    value={data.username}
                                    onChange={(e) => setData('username', e.target.value)}
                                    placeholder="Contoh: tokomaju"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                />
                                {errors.username && (
                                    <p className="mt-1 text-xs text-rose-600">{errors.username}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="nama@email.com"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Nama Akun Seller (Opsional)
                                </label>
                                <input
                                    type="text"
                                    value={data.business_name}
                                    onChange={(e) => setData('business_name', e.target.value)}
                                    placeholder="Contoh: Toko Buku Maju"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                />
                                <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-slate-500">
                                    <Store className="mt-0.5 size-3.5 shrink-0 text-slate-400" />
                                    <span>
                                        Nama yang akan digunakan sebagai identitas toko atau seller Anda.
                                    </span>
                                </p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Password
                                </label>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Masukkan password"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
                                />
                                {errors.password && (
                                    <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-800">
                                    Konfirmasi Password
                                </label>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData('password_confirmation', e.target.value)
                                    }
                                    placeholder="Ulangi password"
                                    className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm placeholder:text-slate-400 focus:border-[#007bff] focus:outline-none"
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

                            <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600">
                                <p className="font-semibold text-slate-800">
                                    Ketentuan password
                                </p>
                                <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11.5px] text-slate-500">
                                    <li>Minimal 8 karakter</li>
                                    <li>Mengandung huruf besar dan huruf kecil</li>
                                    <li>Mengandung minimal satu angka</li>
                                </ul>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="portal-btn-primary flex h-11 w-full items-center justify-center gap-2 text-sm shadow-[0_6px_16px_rgba(0,123,255,0.28)] disabled:opacity-60"
                            >
                                <UserPlus className="size-4" />
                                <span>{processing ? 'Mendaftar...' : 'Daftar Partner'}</span>
                            </button>
                        </form>

                        <p className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
                            Sudah memiliki akun?{' '}
                            <Link
                                href="/login"
                                prefetch="hover"
                                className="font-semibold text-[#007bff] hover:underline"
                            >
                                Masuk
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
