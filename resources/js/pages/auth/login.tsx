import { Head, Link, router, useForm } from '@inertiajs/react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';

type Props = {
    status?: string;
};

export default function Login({ status }: Props) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        identifier: '',
        password: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <>
            <Head title="Masuk ke akun" />
            <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4 py-8 sm:px-6 sm:py-12">
                <div className="grid w-full max-w-[1060px] items-center gap-8 sm:gap-12 lg:grid-cols-[1.15fr_420px]">
                    {/* Left Hero Copy */}
                    <div className="max-w-xl">
                        <span className="portal-pill">Book Distribution</span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:mt-5 sm:text-[46px] sm:leading-[1.12]">
                            Satu akses untuk partner dan operasional internal.
                        </h1>
                        <p className="mt-5 text-[15.5px] leading-relaxed text-slate-500">
                            Partner dapat melihat buku, membuat pesanan, membayar tagihan, dan mengajukan pengembalian. Tim internal memakai halaman Admin sesuai tugas masing-masing.
                        </p>

                        {/* Quick Demo Login (uses real DB accounts) */}
                        <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs">
                            <span className="font-medium text-slate-400">
                                Masuk Akun Demo:
                            </span>
                            <button
                                type="button"
                                onClick={() => router.post('/demo-login/partner')}
                                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 shadow-2xs transition hover:border-[#007bff] hover:text-[#007bff]"
                            >
                                Partner (suduttulis) →
                            </button>
                            <button
                                type="button"
                                onClick={() => router.post('/demo-login/warehouse')}
                                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 shadow-2xs transition hover:border-[#007bff] hover:text-[#007bff]"
                            >
                                Warehouse Admin (riaa) →
                            </button>
                            <button
                                type="button"
                                onClick={() => router.post('/demo-login/admin')}
                                className="rounded-full border border-[#007bff]/30 bg-[#eff6ff] px-3.5 py-1.5 font-semibold text-[#007bff] shadow-2xs transition hover:bg-[#007bff] hover:text-white"
                            >
                                Super Admin →
                            </button>
                        </div>
                    </div>

                    {/* Right Login Card */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_36px_rgba(15,23,42,0.06)] sm:p-8">
                        <h2 className="text-[22px] font-bold tracking-tight text-slate-950">
                            Masuk ke akun
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Gunakan email atau nomor HP yang sudah terdaftar.
                        </p>

                        {status && (
                            <div className="mt-4 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
                                {status}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                            <div>
                                <label
                                    htmlFor="identifier"
                                    className="block text-xs font-semibold text-slate-800"
                                >
                                    Email atau nomor HP
                                </label>
                                <input
                                    id="identifier"
                                    type="text"
                                    value={data.identifier}
                                    onChange={(e) => setData('identifier', e.target.value)}
                                    placeholder="aldi@example.com"
                                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/15 focus:outline-none"
                                />
                                {errors.identifier && (
                                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                                        {errors.identifier}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-xs font-semibold text-slate-800"
                                >
                                    Password
                                </label>
                                <div className="relative mt-2">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Masukkan password"
                                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pr-10 pl-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/15 focus:outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        aria-label="Tampilkan password"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="size-4" />
                                        ) : (
                                            <Eye className="size-4" />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="portal-btn-primary flex h-11 w-full items-center justify-center gap-2 text-sm shadow-[0_6px_16px_rgba(0,123,255,0.28)] disabled:opacity-60"
                            >
                                <LogIn className="size-4" />
                                <span>{processing ? 'Memproses...' : 'Masuk'}</span>
                            </button>
                        </form>

                        <p className="mt-6 text-center text-xs text-slate-500">
                            Belum memiliki akun?{' '}
                            <Link
                                href="/register"
                                prefetch="hover"
                                className="font-semibold text-[#007bff] hover:underline"
                            >
                                Daftar
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
