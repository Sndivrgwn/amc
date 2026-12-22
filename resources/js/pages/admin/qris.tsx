import { Head, useForm } from '@inertiajs/react';
import { ChevronRight, ImagePlus, QrCode } from 'lucide-react';
import type { ChangeEvent, FormEvent } from 'react';
import { useRef, useState } from 'react';

type Props = {
    qris: {
        id: number | null;
        name: string;
        qr_image_url: string | null;
        updated_at: string | null;
    };
};

export default function AdminQris({ qris }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(qris.qr_image_url);
    const { data, setData, post, processing, errors } = useForm<{ qr_image: File | null }>({
        qr_image: null,
    });

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setData('qr_image', file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/admin/qris', { forceFormData: true });
    };

    return (
        <>
            <Head title="QRIS Toko" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Admin</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">QRIS Toko</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                    Pengaturan Pembayaran
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    QRIS Toko
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Upload QRIS toko dan Gambar QRIS ini akan ditampilkan kepada Partner saat melakukan pembayaran.
                </p>
            </div>

            <div className="mt-8 flex justify-center">
                <form
                    onSubmit={handleSubmit}
                    className="portal-card grid w-full max-w-2xl items-center gap-6 p-6 sm:grid-cols-2"
                >
                    <div className="flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-center">
                        {preview ? (
                            <img
                                src={preview}
                                alt="Preview QRIS Toko"
                                className="max-h-full max-w-full rounded-xl object-contain"
                            />
                        ) : (
                            <>
                                <QrCode className="size-10 text-slate-400" />
                                <p className="mt-3 text-xs text-slate-500">
                                    Pilih gambar QRIS untuk melihat tampilannya.
                                </p>
                            </>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h2 className="text-base font-bold text-slate-950">Unggah Gambar</h2>
                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                                Gunakan gambar QRIS berformat PNG dengan ukuran maksimal 5 MB.
                            </p>
                        </div>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/jpeg"
                            onChange={handleFileChange}
                            className="hidden"
                        />

                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
                        >
                            <ImagePlus className="size-4" />
                            <span>{data.qr_image ? data.qr_image.name : 'Pilih PNG'}</span>
                        </button>

                        {errors.qr_image && (
                            <p className="text-xs font-medium text-rose-600">{errors.qr_image}</p>
                        )}

                        <button
                            type="submit"
                            disabled={!data.qr_image || processing}
                            className="portal-btn-primary h-11 w-full text-xs disabled:opacity-50"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan QRIS'}
                        </button>

                        {qris.updated_at && (
                            <p className="text-[11px] text-slate-400">
                                Terakhir diperbarui: {qris.updated_at}
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </>
    );
}
