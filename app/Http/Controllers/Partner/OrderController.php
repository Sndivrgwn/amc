<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\ArLedgerEntry;
use App\Models\Cart;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Partner;
use App\Models\PartnerCredit;
use App\Models\Payment;
use App\Models\PaymentMethod;
use App\Models\Shipment;
use App\Models\Stock;
use App\Models\StockMovement;
use App\Support\MediaStorage;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function checkout(Request $request): Response
    {
        $partner = $this->resolvePartner($request);
        $cart = Cart::firstOrCreate(['partner_id' => $partner->id]);
        $cart->load(['items.book', 'items.variant.option1', 'items.variant.option2']);

        $items = $cart->items->map(function ($item): array {
            $unitPrice = $item->variant ? (float) $item->variant->price : (float) $item->book->price;

            return [
                'id' => $item->id,
                'title' => $item->book->title,
                'qty' => $item->qty,
                'unit_price' => $unitPrice,
                'subtotal' => $unitPrice * $item->qty,
            ];
        })->values();

        $credit = $partner->credit;
        $availableCredit = $credit
            ? max(0.0, (float) $credit->credit_limit - (float) $credit->used_amount - (float) $credit->reserved_amount)
            : 0.0;

        return Inertia::render('partner/buat-pesanan', [
            'items' => $items,
            'summary' => [
                'total_qty' => (int) $items->sum('qty'),
                'total_titles' => $items->count(),
                'subtotal' => (float) $items->sum('subtotal'),
            ],
            'available_credit' => $availableCredit,
            'payment_methods' => PaymentMethod::where('is_active', true)->orderBy('id')->get(['id', 'code', 'name', 'instructions']),
            'partner_profile' => [
                'business_name' => $partner->business_name ?? '',
                'pic_name' => $partner->pic_name ?? '',
                'phone' => $partner->pic_phone ?: ($partner->business_phone ?? ''),
                'province' => $partner->province ?? '',
                'city' => $partner->city ?? '',
                'address' => $partner->address ?? '',
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $isDeliveryWithoutLabel = $request->input('fulfillment_method') === 'delivery'
            && ! $request->hasFile('shipping_label_file');

        $validated = $request->validate([
            'payment_method_id' => ['required', 'integer', 'exists:payment_methods,id'],
            'fulfillment_method' => ['required', 'in:pickup,delivery'],
            'payment_date' => ['required', 'date'],
            'reference_number' => ['nullable', 'string', 'max:100'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'proof_file' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:4096'],
            'shipping_label_file' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:4096'],
            'recipient_name' => [$isDeliveryWithoutLabel ? 'required' : 'nullable', 'string', 'max:150'],
            'recipient_phone' => [$isDeliveryWithoutLabel ? 'required' : 'nullable', 'string', 'max:20'],
            'recipient_province' => ['nullable', 'string', 'max:100'],
            'recipient_city' => ['nullable', 'string', 'max:100'],
            'recipient_district' => ['nullable', 'string', 'max:100'],
            'recipient_village' => ['nullable', 'string', 'max:100'],
            'recipient_postal_code' => ['nullable', 'string', 'max:20'],
            'recipient_address' => [$isDeliveryWithoutLabel ? 'required' : 'nullable', 'string', 'max:1000'],
            'sender_store' => ['nullable', 'string', 'max:150'],
            'sender_name' => ['nullable', 'string', 'max:150'],
            'sender_phone' => ['nullable', 'string', 'max:20'],
            'sender_province' => ['nullable', 'string', 'max:100'],
            'sender_city' => ['nullable', 'string', 'max:100'],
            'sender_district' => ['nullable', 'string', 'max:100'],
            'sender_village' => ['nullable', 'string', 'max:100'],
            'sender_postal_code' => ['nullable', 'string', 'max:20'],
            'sender_address' => ['nullable', 'string', 'max:1000'],
        ], [
            'recipient_name.required' => 'Nama penerima wajib diisi jika tidak mengunggah resi.',
            'recipient_phone.required' => 'Nomor telepon penerima wajib diisi jika tidak mengunggah resi.',
            'recipient_address.required' => 'Alamat lengkap penerima wajib diisi jika tidak mengunggah resi.',
        ]);

        $user = $request->user();
        $partner = $this->resolvePartner($request);
        $cart = Cart::with(['items.book.stock', 'items.variant.option1', 'items.variant.option2'])
            ->where('partner_id', $partner->id)
            ->first();

        if (! $cart || $cart->items->isEmpty()) {
            return redirect('/partner/keranjang')->with('error', 'Keranjang masih kosong.');
        }

        $proofPath = null;
        if ($request->hasFile('proof_file')) {
            $proofPath = MediaStorage::store($request->file('proof_file'), 'payment-proofs', maxDimension: 1600, quality: 78);
        }

        $shippingLabelPath = null;
        if ($request->hasFile('shipping_label_file')) {
            $shippingLabelPath = MediaStorage::store($request->file('shipping_label_file'), 'shipping-labels', maxDimension: 1600, quality: 82);
        }

        $order = DB::transaction(function () use ($validated, $user, $partner, $cart, $proofPath, $shippingLabelPath): Order {
            $seq = str_pad((string) (Order::count() + 1), 4, '0', STR_PAD_LEFT);
            $dateCode = now()->format('Ymd');
            $orderNumber = "ORD-{$dateCode}-{$seq}";
            $invoiceNumber = "INV-{$dateCode}-{$seq}";

            $subtotal = 0.0;
            $totalItems = 0;

            foreach ($cart->items as $ci) {
                $unit = $ci->variant ? (float) $ci->variant->price : (float) $ci->book->price;
                $subtotal += $unit * $ci->qty;
                $totalItems += $ci->qty;
            }

            $order = Order::create([
                'order_number' => $orderNumber,
                'partner_id' => $partner->id,
                'created_by' => $user->id,
                'payment_method_id' => $validated['payment_method_id'],
                'fulfillment_method' => $validated['fulfillment_method'],
                'status' => 'pending',
                'total_items' => $totalItems,
                'total_titles' => $cart->items->count(),
                'subtotal' => $subtotal,
                'total_amount' => $subtotal,
                'notes' => $validated['notes'] ?? null,
                'cancel_deadline' => now()->addHours(24),
            ]);

            foreach ($cart->items as $ci) {
                $unit = $ci->variant ? (float) $ci->variant->price : (float) $ci->book->price;
                $variantSnap = $ci->variant
                    ? trim(implode(' / ', array_filter([$ci->variant->option1?->value, $ci->variant->option2?->value])))
                    : null;

                OrderItem::create([
                    'order_id' => $order->id,
                    'book_id' => $ci->book_id,
                    'variant_id' => $ci->variant_id,
                    'title_snapshot' => $ci->book->title,
                    'variant_snapshot' => $variantSnap,
                    'qty' => $ci->qty,
                    'unit_price' => $unit,
                    'subtotal' => $unit * $ci->qty,
                ]);

                // Reserve stock & record stock movement
                $stock = Stock::where('book_id', $ci->book_id)->first();
                if ($stock) {
                    $resBefore = $stock->reserved_qty;
                    $stock->increment('reserved_qty', $ci->qty);
                    StockMovement::create([
                        'stock_id' => $stock->id,
                        'type' => 'reserved',
                        'qty' => -$ci->qty,
                        'stock_before' => $stock->total_qty,
                        'stock_after' => $stock->total_qty,
                        'reserved_before' => $resBefore,
                        'reserved_after' => $resBefore + $ci->qty,
                        'reference_type' => 'order',
                        'reference_id' => $order->id,
                        'notes' => "Reserved untuk pesanan {$orderNumber}",
                        'created_by' => $user->id,
                    ]);
                }
            }

            $invoice = Invoice::create([
                'invoice_number' => $invoiceNumber,
                'order_id' => $order->id,
                'partner_id' => $partner->id,
                'total_amount' => $subtotal,
                'paid_amount' => 0,
                'outstanding_amount' => $subtotal,
                'due_date' => now()->addDays(30)->toDateString(),
                'status' => 'unpaid',
                'pickup_code' => $invoiceNumber,
                'issued_at' => now(),
            ]);

            if ($proofPath) {
                Payment::create([
                    'invoice_id' => $invoice->id,
                    'partner_id' => $partner->id,
                    'payment_method_id' => $validated['payment_method_id'],
                    'payment_date' => $validated['payment_date'],
                    'reference_number' => $validated['reference_number'] ?? null,
                    'proof_file_url' => $proofPath,
                    'status' => 'pending_verification',
                ]);
            }

            // Update Partner Credit & AR Ledger
            $credit = PartnerCredit::firstOrCreate(
                ['partner_id' => $partner->id],
                ['credit_limit' => 0, 'used_amount' => 0, 'reserved_amount' => 0, 'status' => 'active']
            );
            $credit->increment('used_amount', $subtotal);

            $lastBalance = (float) (ArLedgerEntry::where('partner_id', $partner->id)->orderByDesc('id')->value('balance_after') ?? 0);
            $arSeq = str_pad((string) (ArLedgerEntry::count() + 1), 6, '0', STR_PAD_LEFT);
            ArLedgerEntry::create([
                'entry_number' => "AR-{$dateCode}-{$arSeq}",
                'partner_id' => $partner->id,
                'entry_type' => 'invoice_issued',
                'debit' => $subtotal,
                'credit' => 0,
                'net_amount' => $subtotal,
                'balance_before' => $lastBalance,
                'balance_after' => $lastBalance + $subtotal,
                'reference_type' => 'invoice',
                'reference_id' => $invoice->id,
                'description' => "Invoice {$invoiceNumber} diterbitkan.",
                'occurred_at' => now(),
            ]);

            if ($validated['fulfillment_method'] === 'delivery') {
                $recipientAddress = trim(implode(', ', array_filter([
                    $validated['recipient_address'] ?? null,
                    $validated['recipient_village'] ?? null,
                    $validated['recipient_district'] ?? null,
                    $validated['recipient_city'] ?? null,
                    $validated['recipient_province'] ?? null,
                    $validated['recipient_postal_code'] ?? null,
                ])));

                $senderAddress = trim(implode(', ', array_filter([
                    $validated['sender_address'] ?? null,
                    $validated['sender_village'] ?? null,
                    $validated['sender_district'] ?? null,
                    $validated['sender_city'] ?? null,
                    $validated['sender_province'] ?? null,
                    $validated['sender_postal_code'] ?? null,
                ])));

                Shipment::create([
                    'order_id' => $order->id,
                    'source' => $shippingLabelPath ? 'partner_upload' : 'auto',
                    'label_file_url' => $shippingLabelPath,
                    'recipient_name' => ($validated['recipient_name'] ?? null) ?: ($partner->pic_name ?: $partner->business_name),
                    'recipient_phone' => ($validated['recipient_phone'] ?? null) ?: ($partner->pic_phone ?: $partner->business_phone),
                    'recipient_address' => $recipientAddress ?: ($shippingLabelPath
                        ? 'Alamat mengikuti resi unggahan partner'
                        : (trim(implode(', ', array_filter([$partner->address, $partner->city, $partner->province]))) ?: 'Alamat usaha partner')),
                    'sender_name' => ($validated['sender_name'] ?? null) ?: ($partner->pic_name ?: $partner->business_name ?: 'Toko Buku AMC'),
                    'sender_store' => ($validated['sender_store'] ?? null) ?: ($partner->business_name ?: 'AMC Book Distribution'),
                    'sender_phone' => ($validated['sender_phone'] ?? null) ?: ($partner->pic_phone ?: $partner->business_phone),
                    'sender_address' => $senderAddress ?: null,
                    'is_printed' => false,
                ]);
            }

            $cart->items()->delete();

            return $order;
        });

        PortalCache::forgetUser($user->id);
        PortalCache::bump("partner:{$user->id}", 'catalog', 'warehouse');

        return redirect("/partner/pesanan/{$order->id}")
            ->with('success', "Pesanan {$order->order_number} berhasil dibuat.");
    }

    public function index(Request $request): Response
    {
        $partner = $this->resolvePartner($request);
        $orders = Order::where('partner_id', $partner->id)
            ->latest()
            ->get()
            ->map(fn (Order $o) => [
                'id' => $o->id,
                'order_number' => $o->order_number,
                'status' => $this->statusLabel($o->status),
                'created_at' => $o->created_at?->translatedFormat('d M Y, H.i') ?? '-',
                'total_items' => $o->total_items,
                'total_amount' => (float) $o->total_amount,
            ]);

        return Inertia::render('partner/pesanan-saya', [
            'orders' => $orders,
        ]);
    }

    public function show(Request $request, Order $order): Response
    {
        $partner = $this->resolvePartner($request);
        abort_unless($order->partner_id === $partner->id, 403);

        $order->load(['items', 'invoice']);
        $canCancel = $order->status === 'pending'
            && $order->cancel_deadline
            && now()->lessThan($order->cancel_deadline);

        return Inertia::render('partner/detail-pesanan', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => $this->statusLabel($order->status),
                'total_items' => $order->total_items,
                'subtotal' => (float) $order->subtotal,
                'total_amount' => (float) $order->total_amount,
                'invoice_id' => $order->invoice?->id,
                'can_cancel' => $canCancel,
                'items' => $order->items->map(fn ($it) => [
                    'id' => $it->id,
                    'title' => $it->title_snapshot,
                    'variant' => $it->variant_snapshot,
                    'qty' => $it->qty,
                    'unit_price' => (float) $it->unit_price,
                    'subtotal' => (float) $it->subtotal,
                ])->all(),
            ],
        ]);
    }

    public function cancel(Request $request, Order $order): RedirectResponse
    {
        $partner = $this->resolvePartner($request);
        abort_unless($order->partner_id === $partner->id, 403);

        if ($order->status !== 'pending' || ! $order->cancel_deadline || now()->greaterThan($order->cancel_deadline)) {
            return back()->with('error', 'Pesanan tidak lagi memenuhi syarat pembatalan 24 jam.');
        }

        $order->update([
            'status' => 'cancelled',
            'cancelled_at' => now(),
            'cancel_reason' => 'Dibatalkan oleh partner dalam batas 24 jam.',
        ]);

        PortalCache::bump("partner:{$request->user()->id}", 'warehouse');

        return back()->with('success', 'Pesanan berhasil dibatalkan.');
    }

    private function resolvePartner(Request $request): Partner
    {
        return Partner::with('credit')->firstOrCreate(
            ['user_id' => $request->user()->id],
            ['business_name' => $request->user()->name, 'status' => 'active']
        );
    }

    private function statusLabel(string $status): string
    {
        return match ($status) {
            'pending' => 'Menunggu Verifikasi',
            'accepted' => 'Diterima',
            'processing' => 'Diproses',
            'ready_for_pickup' => 'Siap Diambil',
            'shipped' => 'Dikirim',
            'completed' => 'Selesai',
            'cancelled' => 'Dibatalkan',
            default => ucfirst($status),
        };
    }
}
