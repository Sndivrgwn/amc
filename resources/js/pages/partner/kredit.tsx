import { Head } from '@inertiajs/react';
import { ChevronRight, Clock, CreditCard, DollarSign, Wallet } from 'lucide-react';
import { formatRupiah } from '@/data/mock-data';

type Props = {
    credit: {
        credit_limit: number;
        used_amount: number;
        reserved_amount: number;
        available_amount: number;
        usage_percent: number;
        status: string;
    };
};

export default function PartnerKredit({ credit }: Props) {
    return (
        <>
            <Head title="Credit Partner" />

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Partner</span>
                <ChevronRight className="size-3.5" />
                <span className="font-semibold text-slate-900">Kredit</span>
            </div>

            <div className="mt-4">
                <p className="text-[11px] font-bold tracking-wider text-[#007bff] uppercase">
                    Credit Facility
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">
                    Credit Partner
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-slate-500">
                    Nilai limit, used, reserved, dan available credit berasal langsung dari backend. Frontend hanya membuat visualisasi persentase pemakaian.
                </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="portal-card p-5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <CreditCard className="size-4.5" />
                    </div>
                    <p className="mt-4 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Batas Kredit
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                        {formatRupiah(credit.credit_limit)}
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <DollarSign className="size-4.5" />
                    </div>
                    <p className="mt-4 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Kredit Terpakai
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                        {formatRupiah(credit.used_amount)}
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#007bff]">
                        <Clock className="size-4.5" />
                    </div>
                    <p className="mt-4 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Kredit Ditahan
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                        {formatRupiah(credit.reserved_amount)}
                    </p>
                </div>

                <div className="portal-card p-5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#007bff] text-white shadow-[0_4px_10px_rgba(0,123,255,0.28)]">
                        <Wallet className="size-4.5" />
                    </div>
                    <p className="mt-4 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                        Sisa Kredit
                    </p>
                    <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                        {formatRupiah(credit.available_amount)}
                    </p>
                </div>
            </div>

            <div className="portal-card mt-5 p-6">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="text-sm font-bold text-slate-900">
                            Pemakaian Kredit
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                            Menunjukkan bagian kredit yang sedang terpakai atau ditahan untuk pesanan.
                        </p>
                    </div>
                    <span className="text-lg font-extrabold text-slate-950">
                        {credit.usage_percent}%
                    </span>
                </div>

                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full rounded-full bg-[#007bff]"
                        style={{
                            width: `${Math.min(100, Math.max(1.5, credit.usage_percent))}%`,
                        }}
                    />
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                        <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            Kredit yang Digunakan
                        </p>
                        <p className="mt-1.5 text-base font-bold text-slate-950">
                            {formatRupiah(credit.used_amount)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                        <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            Sisa Tersedia
                        </p>
                        <p className="mt-1.5 text-base font-bold text-slate-950">
                            {formatRupiah(credit.available_amount)}
                        </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                        <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">
                            Status
                        </p>
                        <p className="mt-1.5 text-base font-bold text-slate-950">
                            {credit.status}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
