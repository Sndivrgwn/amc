<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Partner;
use App\Models\Payment;
use App\Models\PaymentMethod;
use App\Support\MediaStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InvoiceController extends Controller
{
    public function index(Request $request): Response
    {
        $partner = $this->resolvePartner($request);
        $invoice = Invoice::where('partner_id', $partner->id)
            ->with(['payments.paymentMethod'])
            ->latest('issued_at')
            ->first();

        return $this->renderInvoice($invoice);
    }

    public function show(Request $request, Invoice $invoice): Response
    {
        $partner = $this->resolvePartner($request);
        abort_unless($invoice->partner_id === $partner->id, 403);

        $invoice->load(['payments.paymentMethod']);

        return $this->renderInvoice($invoice);
    }

    public function storePayment(Request $request, Invoice $invoice): RedirectResponse
    {
        $partner = $this->resolvePartner($request);
        abort_unless($invoice->partner_id === $partner->id, 403);

        $validated = $request->validate([
            'payment_date' => ['required', 'date'],
            'payment_method_id' => ['required', 'integer', 'exists:payment_methods,id'],
            'reference_number' => ['nullable', 'string', 'max:100'],
            'proof_file' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:4096'],
        ]);

        $proofUrl = MediaStorage::store($request->file('proof_file'), 'payment-proofs', maxDimension: 1600, quality: 78);

        Payment::create([
            'invoice_id' => $invoice->id,
            'partner_id' => $partner->id,
            'payment_method_id' => $validated['payment_method_id'],
            'payment_date' => $validated['payment_date'],
            'reference_number' => $validated['reference_number'] ?? null,
            'proof_file_url' => $proofUrl,
            'status' => 'pending_verification',
        ]);

        return back()->with('success', 'Bukti pembayaran berhasil diunggah dan menunggu verifikasi Keuangan.');
    }

    private function renderInvoice(?Invoice $invoice): Response
    {
        return Inertia::render('partner/invoice', [
            'invoice' => $invoice ? [
                'id' => $invoice->id,
                'invoice_number' => $invoice->invoice_number,
                'status' => match ($invoice->status) {
                    'unpaid' => 'Belum Lunas',
                    'partial' => 'Sebagian',
                    'paid' => 'Lunas',
                    'overdue' => 'Lewat Jatuh Tempo',
                    'void' => 'Dibatalkan',
                    default => ucfirst($invoice->status),
                },
                'total_amount' => (float) $invoice->total_amount,
                'paid_amount' => (float) $invoice->paid_amount,
                'outstanding_amount' => (float) $invoice->outstanding_amount,
                'due_date' => $invoice->due_date?->translatedFormat('d M Y') ?? '-',
                'pickup_code' => $invoice->pickup_code ?: $invoice->invoice_number,
                'payments' => $invoice->payments->map(fn (Payment $p) => [
                    'id' => $p->id,
                    'payment_date' => $p->payment_date?->translatedFormat('d M Y') ?? '-',
                    'method' => $p->paymentMethod?->name ?? 'QRIS',
                    'reference_number' => $p->reference_number ?: '-',
                    'verified_amount' => $p->verified_amount,
                    'status' => $p->status,
                ])->all(),
            ] : null,
            'payment_methods' => PaymentMethod::where('is_active', true)->orderBy('id')->get(['id', 'code', 'name']),
        ]);
    }

    private function resolvePartner(Request $request): Partner
    {
        return Partner::firstOrCreate(
            ['user_id' => $request->user()->id],
            ['business_name' => $request->user()->name, 'status' => 'active']
        );
    }
}
