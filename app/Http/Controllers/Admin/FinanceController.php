<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ArLedgerEntry;
use App\Models\BillingReminder;
use App\Models\CollectionCase;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\PartnerCredit;
use App\Models\Payment;
use App\Models\Stock;
use App\Support\AuditLogger;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class FinanceController extends Controller
{
    public function invoices(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $status = (string) $request->query('status', 'Semua');

        $query = Invoice::with(['partner.user', 'order.items'])
            ->latest('issued_at');

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(invoice_number) LIKE ?', [$needle])
                    ->orWhereHas('partner', fn ($pq) => $pq->whereRaw('LOWER(business_name) LIKE ?', [$needle])
                        ->orWhereRaw('LOWER(COALESCE(pic_name, \'\')) LIKE ?', [$needle]));
            });
        }

        if ($status !== '' && $status !== 'Semua') {
            $query->where('status', $status);
        }

        $invoices = $query->paginate(15)->withQueryString()->through(fn (Invoice $inv) => [
            'id' => $inv->id,
            'invoice_number' => $inv->invoice_number,
            'order_number' => $inv->order?->order_number ?? '-',
            'partner_name' => $inv->partner?->business_name ?? '-',
            'pic_name' => $inv->partner?->pic_name ?: '-',
            'account_name' => $inv->partner?->user?->full_name ?: ($inv->partner?->user?->name ?? '-'),
            'account_email' => $inv->partner?->user?->email ?? '-',
            'status' => $inv->status,
            'status_label' => match ($inv->status) {
                'paid' => 'Lunas',
                'partial' => 'Sebagian',
                'unpaid' => 'Belum Dibayar',
                'overdue' => 'Terlambat',
                'void' => 'Dibatalkan',
                default => ucfirst($inv->status),
            },
            'total_amount' => (float) $inv->total_amount,
            'paid_amount' => (float) $inv->paid_amount,
            'outstanding_amount' => (float) $inv->outstanding_amount,
            'due_date' => $inv->due_date?->translatedFormat('d F Y') ?? '-',
            'issued_at' => $inv->issued_at?->translatedFormat('d F Y') ?? '-',
            'items' => $inv->order?->items->map(fn ($it) => [
                'title' => $it->title_snapshot,
                'qty' => $it->qty,
                'unit_price' => (float) $it->unit_price,
                'subtotal' => (float) $it->subtotal,
            ])->all() ?? [],
        ]);

        return Inertia::render('admin/invoices', [
            'invoices' => $invoices,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function payments(Request $request): Response
    {
        $status = (string) $request->query('status', 'Semua');
        $search = trim((string) $request->query('search', ''));

        $query = Payment::with(['invoice', 'partner.user', 'paymentMethod', 'verifier'])
            ->latest('created_at');

        if ($status !== '' && $status !== 'Semua') {
            $query->where('status', $status);
        }

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(COALESCE(reference_number, \'\')) LIKE ?', [$needle])
                    ->orWhereHas('invoice', fn ($iq) => $iq->whereRaw('LOWER(invoice_number) LIKE ?', [$needle]))
                    ->orWhereHas('partner', fn ($pq) => $pq->whereRaw('LOWER(business_name) LIKE ?', [$needle]));
            });
        }

        $payments = $query->paginate(15)->withQueryString()->through(fn (Payment $p) => [
            'id' => $p->id,
            'invoice_id' => $p->invoice_id,
            'invoice_number' => $p->invoice?->invoice_number ?? '-',
            'invoice_total' => (float) ($p->invoice?->total_amount ?? 0),
            'invoice_outstanding' => (float) ($p->invoice?->outstanding_amount ?? 0),
            'partner_name' => $p->partner?->business_name ?? '-',
            'partner_email' => $p->partner?->user?->email ?? '-',
            'method_name' => $p->paymentMethod?->name ?? '-',
            'payment_date' => $p->payment_date?->translatedFormat('d F Y') ?? '-',
            'reference_number' => $p->reference_number ?: '-',
            'proof_file_url' => $p->proof_file_url,
            'verified_amount' => $p->verified_amount !== null ? (float) $p->verified_amount : null,
            'status' => $p->status,
            'status_label' => match ($p->status) {
                'pending_verification' => 'Menunggu Verifikasi',
                'verified' => 'Terverifikasi',
                'rejected' => 'Ditolak',
                default => ucfirst($p->status),
            },
            'rejection_reason' => $p->rejection_reason,
            'verified_by' => $p->verifier?->name,
            'verified_at' => $p->verified_at?->translatedFormat('d F Y H.i'),
        ]);

        return Inertia::render('admin/payments', [
            'summary' => [
                'pending_count' => Payment::where('status', 'pending_verification')->count(),
                'verified_count' => Payment::where('status', 'verified')->count(),
                'verified_total' => (float) Payment::where('status', 'verified')->sum('verified_amount'),
                'rejected_count' => Payment::where('status', 'rejected')->count(),
            ],
            'payments' => $payments,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function verifyPayment(Request $request, Payment $payment): RedirectResponse
    {
        $validated = $request->validate([
            'verified_amount' => ['required', 'numeric', 'min:1'],
        ]);

        DB::transaction(function () use ($validated, $payment, $request): void {
            $amount = (float) $validated['verified_amount'];
            $payment->update([
                'verified_amount' => $amount,
                'status' => 'verified',
                'verified_by' => $request->user()->id,
                'verified_at' => now(),
                'rejection_reason' => null,
            ]);

            $invoice = $payment->invoice;
            if ($invoice) {
                $newPaid = min((float) $invoice->total_amount, (float) $invoice->paid_amount + $amount);
                $newOutstanding = max(0, (float) $invoice->total_amount - $newPaid);
                $newStatus = $newOutstanding <= 0 ? 'paid' : 'partial';

                $invoice->update([
                    'paid_amount' => $newPaid,
                    'outstanding_amount' => $newOutstanding,
                    'status' => $newStatus,
                ]);

                $credit = PartnerCredit::where('partner_id', $invoice->partner_id)->first();
                if ($credit) {
                    $before = (float) $credit->used_amount;
                    $after = max(0, $before - $amount);
                    $credit->update(['used_amount' => $after, 'updated_at' => now()]);

                    ArLedgerEntry::create([
                        'entry_number' => 'AR-'.now()->format('Ymd').'-'.str_pad((string) (ArLedgerEntry::count() + 1), 6, '0', STR_PAD_LEFT),
                        'partner_id' => $invoice->partner_id,
                        'entry_type' => 'payment_received',
                        'debit' => 0,
                        'credit' => $amount,
                        'net_amount' => -$amount,
                        'balance_before' => $before,
                        'balance_after' => $after,
                        'reference_type' => 'payment',
                        'reference_id' => $payment->id,
                        'description' => "Pembayaran {$invoice->invoice_number} diverifikasi Admin.",
                        'occurred_at' => now(),
                    ]);
                }
            }
        });

        AuditLogger::log('FINANCE', 'payment.verify', Payment::class, $payment->id, ['verified_amount' => $validated['verified_amount']], $request);
        PortalCache::bump('warehouse');

        return back()->with('success', 'Pembayaran berhasil diverifikasi dan saldo tagihan diperbarui.');
    }

    public function rejectPayment(Request $request, Payment $payment): RedirectResponse
    {
        $validated = $request->validate([
            'rejection_reason' => ['required', 'string', 'max:500'],
        ]);

        $payment->update([
            'status' => 'rejected',
            'verified_by' => $request->user()->id,
            'verified_at' => now(),
            'rejection_reason' => $validated['rejection_reason'],
        ]);

        AuditLogger::log('FINANCE', 'payment.reject', Payment::class, $payment->id, ['reason' => $validated['rejection_reason']], $request);

        return back()->with('success', 'Bukti pembayaran ditolak.');
    }

    public function receivables(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $show = (string) $request->query('show', 'all');

        $query = Partner::with([
            'user',
            'credit',
            'invoices' => fn ($q) => $q->where('status', '!=', 'void')->latest('issued_at'),
            'ledgerEntries' => fn ($q) => $q->latest('occurred_at')->limit(10),
        ])->orderBy('business_name');

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(business_name) LIKE ?', [$needle])
                    ->orWhereRaw('LOWER(COALESCE(pic_name, \'\')) LIKE ?', [$needle])
                    ->orWhereHas('user', fn ($uq) => $uq->whereRaw('LOWER(email) LIKE ?', [$needle]));
            });
        }

        $all = $query->get()->map(function (Partner $p) {
            $outstanding = (float) $p->invoices->whereIn('status', ['unpaid', 'partial', 'overdue'])->sum('outstanding_amount');
            $used = (float) ($p->credit?->used_amount ?? 0);
            $reserved = (float) ($p->credit?->reserved_amount ?? 0);
            $available = (float) ($p->credit?->available_amount ?? 0);

            return [
                'id' => $p->id,
                'business_name' => $p->business_name,
                'pic_name' => $p->pic_name ?: '-',
                'email' => $p->user?->email ?? '-',
                'status' => $p->status === 'active' ? 'Aktif' : ucfirst($p->status),
                'outstanding' => $outstanding,
                'used_amount' => $used,
                'reserved_amount' => $reserved,
                'available_amount' => $available,
                'condition' => $outstanding > 0 ? 'Belum Lunas' : 'Lunas',
                'invoices' => $p->invoices->map(fn (Invoice $inv) => [
                    'id' => $inv->id,
                    'invoice_number' => $inv->invoice_number,
                    'total_amount' => (float) $inv->total_amount,
                    'paid_amount' => (float) $inv->paid_amount,
                    'outstanding_amount' => (float) $inv->outstanding_amount,
                    'due_date' => $inv->due_date?->translatedFormat('d F Y') ?? '-',
                    'status' => $inv->status,
                ])->all(),
                'ledger' => $p->ledgerEntries->map(fn (ArLedgerEntry $e) => [
                    'entry_number' => $e->entry_number,
                    'entry_type' => $e->entry_type,
                    'debit' => (float) $e->debit,
                    'credit' => (float) $e->credit,
                    'balance_after' => (float) $e->balance_after,
                    'description' => $e->description ?: '-',
                    'occurred_at' => $e->occurred_at?->translatedFormat('d M Y H.i') ?? '-',
                ])->all(),
            ];
        });

        if ($show === 'unpaid') {
            $all = $all->filter(fn (array $row) => $row['outstanding'] > 0)->values();
        }

        $summary = [
            'shown_count' => $all->count(),
            'with_debt_count' => $all->filter(fn (array $r) => $r['outstanding'] > 0)->count(),
            'total_outstanding' => (float) $all->sum('outstanding'),
            'total_credit_used' => (float) $all->sum('used_amount'),
        ];

        return Inertia::render('admin/receivables', [
            'summary' => $summary,
            'partners' => $all->values()->all(),
            'filters' => [
                'search' => $search,
                'show' => $show,
            ],
        ]);
    }

    public function billingReminders(): Response
    {
        $cases = CollectionCase::with(['partner', 'invoice', 'assignee'])
            ->latest('created_at')
            ->get()
            ->map(fn (CollectionCase $c) => [
                'id' => $c->id,
                'partner_id' => $c->partner_id,
                'partner_name' => $c->partner?->business_name ?? '-',
                'invoice_number' => $c->invoice?->invoice_number ?? '-',
                'outstanding' => (float) ($c->invoice?->outstanding_amount ?? 0),
                'status' => $c->status,
                'promise_date' => $c->promise_date?->toDateString(),
                'promise_amount' => $c->promise_amount !== null ? (float) $c->promise_amount : null,
                'notes' => $c->notes ?: '-',
                'assigned_to' => $c->assignee?->name ?? 'Admin',
                'created_at' => $c->created_at?->translatedFormat('d M Y H.i') ?? '-',
            ])
            ->all();

        $reminders = BillingReminder::with(['partner', 'invoice', 'sender'])
            ->latest('sent_at')
            ->limit(50)
            ->get()
            ->map(fn (BillingReminder $r) => [
                'id' => $r->id,
                'partner_name' => $r->partner?->business_name ?? '-',
                'invoice_number' => $r->invoice?->invoice_number ?? '-',
                'channel' => strtoupper($r->channel),
                'message' => $r->message,
                'status' => ucfirst($r->status),
                'sent_at' => $r->sent_at?->translatedFormat('d M Y H.i') ?? '-',
                'sent_by' => $r->sender?->name ?? 'Otomatis',
            ])
            ->all();

        $openInvoices = Invoice::with('partner')
            ->whereIn('status', ['unpaid', 'partial', 'overdue'])
            ->where('outstanding_amount', '>', 0)
            ->orderBy('due_date')
            ->get()
            ->map(fn (Invoice $i) => [
                'id' => $i->id,
                'partner_id' => $i->partner_id,
                'label' => "{$i->invoice_number} — {$i->partner?->business_name} (Rp ".number_format((float) $i->outstanding_amount, 0, ',', '.').')',
            ])
            ->all();

        return Inertia::render('admin/billing-reminders', [
            'cases' => $cases,
            'reminders' => $reminders,
            'open_invoices' => $openInvoices,
        ]);
    }

    public function storeReminder(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'invoice_id' => ['required', 'exists:invoices,id'],
            'channel' => ['required', 'in:whatsapp,email,sms,other'],
            'message' => ['required', 'string', 'max:1000'],
        ]);

        $invoice = Invoice::findOrFail($validated['invoice_id']);

        $reminder = BillingReminder::create([
            'partner_id' => $invoice->partner_id,
            'invoice_id' => $invoice->id,
            'channel' => $validated['channel'],
            'message' => $validated['message'],
            'status' => 'sent',
            'sent_at' => now(),
            'sent_by' => $request->user()->id,
        ]);

        AuditLogger::log('FINANCE', 'reminder.send', BillingReminder::class, (string) $reminder->id, ['channel' => $validated['channel']], $request);

        return back()->with('success', 'Pengingat tagihan berhasil dikirim.');
    }

    public function updateCollectionCase(Request $request, CollectionCase $collectionCase): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:open,in_progress,promised,resolved'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $collectionCase->update([
            'status' => $validated['status'],
            'notes' => $validated['notes'] ?? $collectionCase->notes,
            'closed_at' => $validated['status'] === 'resolved' ? now() : null,
        ]);

        AuditLogger::log('FINANCE', 'collection_case.update', CollectionCase::class, $collectionCase->id, ['status' => $validated['status']], $request);

        return back()->with('success', 'Status kasus penagihan diperbarui.');
    }

    public function reconciliation(): Response
    {
        $checks = [];

        // Check 1: Partner credit used_amount vs unpaid invoices
        $creditMismatches = [];
        foreach (Partner::with(['credit', 'invoices'])->get() as $partner) {
            $invoiceOutstanding = (float) $partner->invoices->whereIn('status', ['unpaid', 'partial', 'overdue'])->sum('outstanding_amount');
            $creditUsed = (float) ($partner->credit?->used_amount ?? 0);
            if (abs($invoiceOutstanding - $creditUsed) > 0.01) {
                $creditMismatches[] = [
                    'partner_id' => $partner->id,
                    'business_name' => $partner->business_name,
                    'invoice_outstanding' => $invoiceOutstanding,
                    'credit_used' => $creditUsed,
                    'diff' => $invoiceOutstanding - $creditUsed,
                ];
            }
        }
        $checks[] = [
            'key' => 'partner_credit',
            'title' => 'Saldo Kredit Partner vs Invoice Belum Lunas',
            'description' => 'Membandingkan nilai used_amount pada tabel partner_credits dengan total outstanding_amount invoice aktif.',
            'status' => count($creditMismatches) === 0 ? 'match' : 'mismatch',
            'mismatch_count' => count($creditMismatches),
            'details' => $creditMismatches,
        ];

        // Check 2: Stock math check
        $stockMismatches = Stock::with('book')->get()
            ->filter(fn (Stock $s) => $s->available_qty !== ($s->total_qty - $s->reserved_qty) || $s->available_qty < 0)
            ->map(fn (Stock $s) => [
                'book' => $s->book?->title ?? '-',
                'total_qty' => $s->total_qty,
                'reserved_qty' => $s->reserved_qty,
                'available_qty' => $s->available_qty,
            ])
            ->values()
            ->all();
        $checks[] = [
            'key' => 'stock_integrity',
            'title' => 'Konsistensi Stok Fisik & Reserved',
            'description' => 'Memastikan stok tersedia sama dengan stok fisik dikurangi stok pesanan dan tidak bernilai negatif.',
            'status' => count($stockMismatches) === 0 ? 'match' : 'mismatch',
            'mismatch_count' => count($stockMismatches),
            'details' => $stockMismatches,
        ];

        // Check 3: Order vs Invoice totals
        $orderInvoiceMismatches = Invoice::with('order')->get()
            ->filter(fn (Invoice $inv) => $inv->order && abs((float) $inv->total_amount - (float) $inv->order->total_amount) > 0.01)
            ->map(fn (Invoice $inv) => [
                'invoice_number' => $inv->invoice_number,
                'order_number' => $inv->order?->order_number,
                'invoice_total' => (float) $inv->total_amount,
                'order_total' => (float) ($inv->order?->total_amount ?? 0),
            ])
            ->values()
            ->all();
        $checks[] = [
            'key' => 'order_invoice',
            'title' => 'Total Pesanan vs Nilai Invoice',
            'description' => 'Memastikan setiap invoice memiliki nominal total yang sesuai dengan pesanan Partner terkait.',
            'status' => count($orderInvoiceMismatches) === 0 ? 'match' : 'mismatch',
            'mismatch_count' => count($orderInvoiceMismatches),
            'details' => $orderInvoiceMismatches,
        ];

        return Inertia::render('admin/reconciliation', [
            'checked_at' => now()->translatedFormat('d F Y \p\u\k\u\l H.i'),
            'checks' => $checks,
            'totals' => [
                'partners' => Partner::count(),
                'orders' => Order::count(),
                'invoices' => Invoice::count(),
                'payments' => Payment::count(),
            ],
        ]);
    }

    public function syncReconciliation(Request $request): RedirectResponse
    {
        $fixed = 0;
        DB::transaction(function () use (&$fixed): void {
            foreach (Partner::with(['credit', 'invoices'])->get() as $partner) {
                $invoiceOutstanding = (float) $partner->invoices->whereIn('status', ['unpaid', 'partial', 'overdue'])->sum('outstanding_amount');
                $credit = $partner->credit;
                if ($credit && abs($invoiceOutstanding - (float) $credit->used_amount) > 0.01) {
                    $credit->update(['used_amount' => $invoiceOutstanding, 'updated_at' => now()]);
                    $fixed++;
                }
            }
        });

        AuditLogger::log('FINANCE', 'reconciliation.sync', PartnerCredit::class, null, ['fixed_count' => $fixed], $request);
        AuditLogger::securityEvent('reconciliation_executed', "Pencocokan data selesai ({$fixed} saldo disinkronkan).", 'info', $request->user(), $request);

        return back()->with('success', "Pencocokan data selesai. {$fixed} saldo kredit Partner disinkronkan.");
    }
}
