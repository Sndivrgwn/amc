<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\ArLedgerEntry;
use App\Models\BillingReminder;
use App\Models\CollectionCase;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\Payment;
use App\Support\PortalCache;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BillingController extends Controller
{
    public function tagihan(Request $request): Response
    {
        $userId = $request->user()->id;

        $payload = PortalCache::rememberScoped("partner:{$userId}", 'tagihan', function () use ($request): array {
            $partner = $this->resolvePartner($request);
            $credit = $partner->credit;

            $invoices = Invoice::where('partner_id', $partner->id)->get();
            $unpaidInvoices = $invoices->whereIn('status', ['unpaid', 'partial', 'overdue']);
            $entries = ArLedgerEntry::where('partner_id', $partner->id)->orderByDesc('occurred_at')->get();
            $payments = Payment::where('partner_id', $partner->id)->with('paymentMethod')->latest('created_at')->get();

            $totalInvoiced = (float) $invoices->sum('total_amount');
            $totalPaid = (float) $invoices->sum('paid_amount');
            $totalOutstanding = (float) $invoices->sum('outstanding_amount');

            $notDue = (float) $unpaidInvoices->filter(fn ($i) => $i->due_date && $i->due_date->isAfter(now()->addDays(7)))->sum('outstanding_amount');
            $dueSoon = (float) $unpaidInvoices->filter(fn ($i) => $i->due_date && $i->due_date->between(now(), now()->addDays(7)))->sum('outstanding_amount');
            $overdue = (float) $unpaidInvoices->filter(fn ($i) => $i->due_date && $i->due_date->isPast())->sum('outstanding_amount');

            $limit = (float) ($credit?->credit_limit ?? 0);
            $used = (float) ($credit?->used_amount ?? 0);
            $reserved = (float) ($credit?->reserved_amount ?? 0);

            return [
                'business' => [
                    'name' => $partner->business_name,
                    'pic_name' => $partner->pic_name ?: '-',
                    'status' => $partner->status === 'active' ? 'Aktif' : ucfirst($partner->status),
                ],
                'billing' => [
                    'outstanding' => $totalOutstanding,
                    'total_invoiced' => $totalInvoiced,
                    'total_paid' => $totalPaid,
                    'last_activity' => $entries->first()?->occurred_at?->translatedFormat('d M Y, H.i') ?? '-',
                ],
                'credit' => [
                    'limit' => $limit,
                    'used' => $used,
                    'reserved' => $reserved,
                    'available' => max(0.0, $limit - $used - $reserved),
                ],
                'invoice_summary' => [
                    'unpaid_count' => $unpaidInvoices->count(),
                    'unpaid_total' => (float) $unpaidInvoices->sum('outstanding_amount'),
                    'not_due' => $notDue,
                    'due_soon' => $dueSoon,
                    'overdue' => $overdue,
                ],
                'ledger_entries' => $entries->map(fn (ArLedgerEntry $e) => [
                    'id' => $e->id,
                    'entry_number' => $e->entry_number,
                    'entry_type' => $e->entry_type,
                    'debit' => (float) $e->debit,
                    'credit' => (float) $e->credit,
                    'net_amount' => (float) $e->net_amount,
                    'balance_before' => (float) $e->balance_before,
                    'balance_after' => (float) $e->balance_after,
                    'occurred_at' => $e->occurred_at?->translatedFormat('d M Y, H.i') ?? '-',
                    'description' => $e->description ?: '-',
                ])->values()->all(),
                'payments' => $payments->map(fn (Payment $p) => [
                    'id' => $p->id,
                    'date' => $p->payment_date?->translatedFormat('d M Y') ?? '-',
                    'method' => $p->paymentMethod?->name ?? 'QRIS',
                    'reference' => $p->reference_number ?: '-',
                    'amount' => $p->verified_amount,
                    'status' => $p->status,
                ])->values()->all(),
            ];
        });

        return Inertia::render('partner/tagihan-saya', $payload);
    }

    public function pengingat(Request $request): Response
    {
        $partner = $this->resolvePartner($request);

        $cases = CollectionCase::where('partner_id', $partner->id)
            ->with('invoice')
            ->latest('created_at')
            ->get()
            ->map(fn (CollectionCase $c) => [
                'id' => $c->id,
                'invoice_number' => $c->invoice?->invoice_number ?? '-',
                'status' => $c->status,
                'promise_date' => $c->promise_date?->translatedFormat('d M Y'),
                'promise_amount' => $c->promise_amount,
                'notes' => $c->notes,
            ]);

        $reminders = BillingReminder::where('partner_id', $partner->id)
            ->with('invoice')
            ->latest('sent_at')
            ->get()
            ->map(fn (BillingReminder $r) => [
                'id' => $r->id,
                'invoice_number' => $r->invoice?->invoice_number ?? '-',
                'channel' => strtoupper($r->channel),
                'message' => $r->message,
                'status' => $r->status,
                'sent_at' => $r->sent_at?->translatedFormat('d M Y, H.i') ?? '-',
            ]);

        return Inertia::render('partner/pengingat-tagihan', [
            'cases' => $cases,
            'reminders' => $reminders,
        ]);
    }

    public function laporan(Request $request): Response
    {
        $partner = $this->resolvePartner($request);

        return Inertia::render('partner/laporan', [
            'order_summary' => [
                'total_orders' => Order::where('partner_id', $partner->id)->count(),
                'total_spend' => (float) Order::where('partner_id', $partner->id)->sum('total_amount'),
                'total_items' => (int) Order::where('partner_id', $partner->id)->sum('total_items'),
            ],
            'billing_summary' => [
                'total_invoices' => Invoice::where('partner_id', $partner->id)->count(),
                'total_invoiced' => (float) Invoice::where('partner_id', $partner->id)->sum('total_amount'),
                'total_outstanding' => (float) Invoice::where('partner_id', $partner->id)->sum('outstanding_amount'),
            ],
            'reminder_summary' => [
                'active_cases' => CollectionCase::where('partner_id', $partner->id)->where('status', '!=', 'resolved')->count(),
                'total_reminders' => BillingReminder::where('partner_id', $partner->id)->count(),
            ],
        ]);
    }

    private function resolvePartner(Request $request): Partner
    {
        return Partner::with('credit')->firstOrCreate(
            ['user_id' => $request->user()->id],
            ['business_name' => $request->user()->name, 'status' => 'active']
        );
    }
}
