<?php

namespace App\Http\Controllers\Concerns;

use App\Events\ChatMessageSent;
use App\Events\ChatSessionUpdated;
use App\Models\ArLedgerEntry;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Partner;
use App\Models\PartnerCredit;
use App\Models\PaymentMethod;
use App\Models\Shipment;
use App\Services\ChatLifecycleService;
use App\Support\AuditLogger;
use App\Support\ChatPresenter;
use App\Support\MediaStorage;
use App\Support\PortalCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

trait HandlesStaffChat
{
    abstract protected function portalBase(): string;

    abstract protected function inertiaComponent(): string;

    public function index(Request $request): Response
    {
        app(ChatLifecycleService::class)->reconcile();

        $portalBase = $this->portalBase();

        $sessions = ChatSession::with(['user', 'partner', 'relatedOrder', 'messages.sender'])
            ->orderByDesc('started_at')
            ->limit(50)
            ->get()
            ->sortByDesc(fn (ChatSession $s) => $s->messages->last()?->created_at?->timestamp ?? $s->started_at?->timestamp ?? 0)
            ->values()
            ->map(fn (ChatSession $s) => ChatPresenter::formatSession($s, $portalBase))
            ->all();

        $partners = Partner::with('user')
            ->orderBy('business_name')
            ->limit(50)
            ->get()
            ->map(fn (Partner $p) => [
                'id' => $p->id,
                'user_id' => $p->user_id,
                'business_name' => $p->business_name,
                'username' => $p->user?->username ?: strtolower(preg_replace('/\s+/', '', $p->business_name) ?? 'partner'),
            ])
            ->values()
            ->all();

        $paymentMethods = PaymentMethod::where('is_active', true)
            ->orderBy('id')
            ->get()
            ->map(fn (PaymentMethod $pm) => [
                'id' => $pm->id,
                'code' => $pm->code,
                'name' => $pm->name,
            ])
            ->values()
            ->all();

        return Inertia::render($this->inertiaComponent(), [
            'portalBase' => $portalBase,
            'initialSessions' => $sessions,
            'partners' => $partners,
            'paymentMethods' => $paymentMethods,
        ]);
    }

    public function storeSession(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'partner_id' => ['required', 'uuid', 'exists:partners,id'],
            'title' => ['nullable', 'string', 'max:255'],
        ]);

        $partner = Partner::with('user')->findOrFail($validated['partner_id']);

        // Reuse existing active session if partner already has one (1 active chat per partner)
        $existingActive = ChatSession::with(['user', 'partner', 'relatedOrder', 'messages.sender'])
            ->where('user_id', $partner->user_id)
            ->where('status', '!=', 'closed')
            ->latest('started_at')
            ->first();

        if ($existingActive) {
            return response()->json([
                'session' => ChatPresenter::formatSession($existingActive, $this->portalBase()),
                'already_active' => true,
            ]);
        }

        $latestOrder = Order::where('partner_id', $partner->id)->latest('created_at')->first();

        $session = ChatSession::create([
            'user_id' => $partner->user_id,
            'partner_id' => $partner->id,
            'title' => $validated['title'] ?: "Percakapan dengan {$partner->business_name}",
            'related_order_id' => $latestOrder?->id,
            'assigned_agent_id' => $request->user()->id,
            'handled_by' => 'human',
            'status' => 'open',
            'started_at' => now(),
        ]);

        $session->load(['user', 'partner', 'relatedOrder', 'messages.sender']);
        $formatted = ChatPresenter::formatSession($session, $this->portalBase());

        try {
            broadcast(new ChatSessionUpdated(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                payload: [
                    'action' => 'created',
                    'session' => $formatted,
                ],
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient even if broadcaster fails
        }

        return response()->json(['session' => $formatted], 201);
    }

    public function storeMessage(Request $request, ChatSession $session): JsonResponse
    {
        if ($session->status === 'closed') {
            return response()->json([
                'message' => 'Sesi chat ini sudah selesai dan tidak dapat menerima pesan baru.',
            ], 422);
        }

        $validated = $request->validate([
            'message_text' => ['nullable', 'string', 'max:4000'],
            'attachment' => ['nullable', 'file', 'max:4096'],
        ]);

        $text = trim((string) ($validated['message_text'] ?? ''));
        $file = $request->file('attachment');

        if ($text === '' && ! $file) {
            return response()->json(['message' => 'Pesan atau lampiran tidak boleh kosong.'], 422);
        }

        $attachmentUrl = null;
        $attachmentName = null;
        $attachmentSize = null;

        if ($file) {
            $attachmentUrl = MediaStorage::store($file, 'chat-attachments', maxDimension: 1600, quality: 78);
            $attachmentName = $file->getClientOriginalName();
            $kb = max(1, (int) round($file->getSize() / 1024));
            $attachmentSize = "{$kb} KB";
        }

        $user = $request->user();

        $session->update([
            'handled_by' => 'human',
            'status' => 'open',
            'assigned_agent_id' => $user->id,
        ]);

        $message = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'agent',
            'sender_id' => $user->id,
            'message_text' => $text !== '' ? $text : "Mengirim lampiran {$attachmentName}",
            'attachment_url' => $attachmentUrl,
            'attachment_name' => $attachmentName,
            'attachment_size' => $attachmentSize,
            'is_read' => false,
        ]);

        $message->load('sender');
        $formattedMessage = ChatPresenter::formatMessage($message);

        $sessionMeta = [
            'id' => $session->id,
            'status' => 'active',
            'mode' => 'admin',
            'lastTime' => $formattedMessage['time'],
            'lastPreview' => $formattedMessage['text'],
            'lastSentByAdmin' => true,
        ];

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedMessage,
                sessionMeta: $sessionMeta,
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient
        }

        return response()->json([
            'message' => $formattedMessage,
            'session_meta' => $sessionMeta,
        ], 201);
    }

    public function sendQuote(Request $request, ChatSession $session): JsonResponse
    {
        if ($session->status === 'closed') {
            return response()->json(['message' => 'Sesi chat sudah selesai.'], 422);
        }

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'mode' => ['nullable', 'in:catalog,custom'],
            'paper_size' => ['required', 'in:A4,B5,A5'],
            'cover_type' => ['required', 'in:Softcover,Hardcover'],
            'paper_type' => ['required', 'string', 'max:80'],
            'color_mode' => ['required', 'in:Hitam Putih,Full Color'],
            'binding_type' => ['required', 'in:Spiral,Blok Lem'],
            'page_count' => ['required', 'integer', 'min:1', 'max:5000'],
            'quantity' => ['required', 'integer', 'min:1', 'max:100000'],
            'unit_price' => ['required', 'numeric', 'min:100'],
            'estimated_days' => ['nullable', 'string', 'max:80'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'business_name' => ['nullable', 'string', 'max:150'],
            'pic_name' => ['nullable', 'string', 'max:120'],
            'phone' => ['nullable', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:500'],
            'city' => ['nullable', 'string', 'max:100'],
            'province' => ['nullable', 'string', 'max:100'],
            'book_id' => ['nullable', 'string', 'max:64'],
            'book_sku' => ['nullable', 'string', 'max:64'],
            'attachment_url' => ['nullable', 'string', 'max:1000'],
            'attachment_name' => ['nullable', 'string', 'max:255'],
        ]);

        $user = $request->user();
        $qty = (int) $validated['quantity'];
        $unitPrice = (float) $validated['unit_price'];
        $totalAmount = $qty * $unitPrice;
        $quoteId = 'qt-'.strtolower(Str::ulid()->toBase32());

        $session->update([
            'handled_by' => 'human',
            'status' => 'open',
            'assigned_agent_id' => $user->id,
        ]);

        $quoteCard = [
            'type' => 'order_quote',
            'quote_id' => $quoteId,
            'status' => 'pending',
            'mode' => $validated['mode'] ?? 'custom',
            'title' => $validated['title'],
            'paper_size' => $validated['paper_size'],
            'cover_type' => $validated['cover_type'],
            'paper_type' => $validated['paper_type'],
            'color_mode' => $validated['color_mode'],
            'binding_type' => $validated['binding_type'],
            'page_count' => (int) $validated['page_count'],
            'quantity' => $qty,
            'unit_price' => $unitPrice,
            'total_amount' => $totalAmount,
            'estimated_days' => $validated['estimated_days'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'business_name' => $validated['business_name'] ?? null,
            'pic_name' => $validated['pic_name'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'address' => $validated['address'] ?? null,
            'city' => $validated['city'] ?? null,
            'province' => $validated['province'] ?? null,
            'book_id' => $validated['book_id'] ?? null,
            'book_sku' => $validated['book_sku'] ?? null,
            'attachment_url' => $validated['attachment_url'] ?? null,
            'attachment_name' => $validated['attachment_name'] ?? null,
            'sent_by_role' => $this->portalBase() === 'warehouse' ? 'Warehouse' : 'Admin',
            'order_number' => null,
        ];

        $formattedTotal = 'Rp '.number_format($totalAmount, 0, ',', '.');
        $formattedUnit = 'Rp '.number_format($unitPrice, 0, ',', '.');

        $message = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'agent',
            'sender_id' => $user->id,
            'message_text' => "Penawaran harga untuk \"{$validated['title']}\" ({$qty} eks × {$formattedUnit} = {$formattedTotal}). Silakan cek rinciannya dan klik Setujui Penawaran jika sudah sesuai.",
            'metadata' => ['cards' => [$quoteCard]],
            'is_read' => false,
        ]);

        $message->load('sender');
        $formattedMessage = ChatPresenter::formatMessage($message);

        $sessionMeta = [
            'id' => $session->id,
            'status' => 'active',
            'mode' => 'admin',
            'lastTime' => $formattedMessage['time'],
            'lastPreview' => $formattedMessage['text'],
            'lastSentByAdmin' => true,
        ];

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedMessage,
                sessionMeta: $sessionMeta,
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient
        }

        return response()->json([
            'message' => $formattedMessage,
            'session_meta' => $sessionMeta,
        ], 201);
    }

    public function createOrderFromChat(Request $request, ChatSession $session): JsonResponse
    {
        if ($session->status === 'closed') {
            return response()->json(['message' => 'Sesi chat sudah selesai.'], 422);
        }

        $validated = $request->validate([
            'quote_id' => ['nullable', 'string', 'max:80'],
            'title' => ['required', 'string', 'max:200'],
            'mode' => ['nullable', 'in:catalog,custom'],
            'paper_size' => ['required', 'in:A4,B5,A5'],
            'cover_type' => ['required', 'in:Softcover,Hardcover'],
            'paper_type' => ['required', 'string', 'max:80'],
            'color_mode' => ['required', 'in:Hitam Putih,Full Color'],
            'binding_type' => ['required', 'in:Spiral,Blok Lem'],
            'page_count' => ['required', 'integer', 'min:1', 'max:5000'],
            'quantity' => ['required', 'integer', 'min:1', 'max:100000'],
            'unit_price' => ['required', 'numeric', 'min:100'],
            'payment_method_id' => ['required', 'integer', 'exists:payment_methods,id'],
            'fulfillment_method' => ['required', 'in:delivery,pickup'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'business_name' => ['nullable', 'string', 'max:150'],
            'pic_name' => ['nullable', 'string', 'max:120'],
            'phone' => ['nullable', 'string', 'max:30'],
            'address' => ['nullable', 'string', 'max:500'],
            'city' => ['nullable', 'string', 'max:100'],
            'province' => ['nullable', 'string', 'max:100'],
            'book_id' => ['nullable', 'uuid', 'exists:books,id'],
            'attachment_url' => ['nullable', 'string', 'max:1000'],
            'attachment_name' => ['nullable', 'string', 'max:255'],
        ]);

        $partner = $session->partner_id
            ? Partner::find($session->partner_id)
            : Partner::where('user_id', $session->user_id)->first();

        if (! $partner) {
            return response()->json(['message' => 'Profil partner tidak ditemukan.'], 422);
        }

        $user = $request->user();
        $qty = (int) $validated['quantity'];
        $unitPrice = (float) $validated['unit_price'];
        $subtotal = $qty * $unitPrice;

        $specSnapshot = sprintf(
            '%s · %s · %s · %s · %s · %d hal',
            $validated['paper_size'],
            $validated['cover_type'],
            $validated['paper_type'],
            $validated['color_mode'],
            $validated['binding_type'],
            (int) $validated['page_count'],
        );

        $orderNotesParts = ["Spesifikasi: {$specSnapshot}"];
        if (! empty($validated['attachment_url'])) {
            $fileLabel = $validated['attachment_name'] ?: 'File Naskah';
            $orderNotesParts[] = "File Naskah ({$fileLabel}): {$validated['attachment_url']}";
        }
        if (! empty($validated['notes'])) {
            $orderNotesParts[] = 'Catatan: '.$validated['notes'];
        }
        $orderNotes = implode("\n", $orderNotesParts);

        [$order, $invoice] = DB::transaction(function () use ($validated, $user, $partner, $qty, $unitPrice, $subtotal, $specSnapshot, $orderNotes): array {
            $dateCode = now()->format('Ymd');
            $seq = str_pad((string) (Order::count() + 1), 4, '0', STR_PAD_LEFT);
            $orderNumber = "ORD-{$dateCode}-{$seq}";
            $invoiceNumber = "INV-{$dateCode}-{$seq}";

            $order = Order::create([
                'order_number' => $orderNumber,
                'partner_id' => $partner->id,
                'created_by' => $user->id,
                'payment_method_id' => $validated['payment_method_id'],
                'fulfillment_method' => $validated['fulfillment_method'],
                'status' => 'pending',
                'total_items' => $qty,
                'total_titles' => 1,
                'subtotal' => $subtotal,
                'total_amount' => $subtotal,
                'notes' => $orderNotes,
                'cancel_deadline' => now()->addHours(24),
            ]);

            OrderItem::create([
                'order_id' => $order->id,
                'book_id' => $validated['book_id'] ?? null,
                'variant_id' => null,
                'title_snapshot' => $validated['title'],
                'variant_snapshot' => mb_substr($specSnapshot, 0, 150),
                'qty' => $qty,
                'unit_price' => $unitPrice,
                'subtotal' => $subtotal,
            ]);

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

            $credit = PartnerCredit::firstOrCreate(
                ['partner_id' => $partner->id],
                ['credit_limit' => 0, 'used_amount' => 0, 'reserved_amount' => 0, 'status' => 'active'],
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
                'description' => "Invoice {$invoiceNumber} diterbitkan dari chat.",
                'occurred_at' => now(),
            ]);

            if ($validated['fulfillment_method'] === 'delivery') {
                $recipientAddress = trim(implode(', ', array_filter([
                    $validated['address'] ?? $partner->address,
                    $validated['city'] ?? $partner->city,
                    $validated['province'] ?? $partner->province,
                ])));

                Shipment::create([
                    'order_id' => $order->id,
                    'source' => 'partner_address',
                    'recipient_name' => $validated['pic_name'] ?: ($partner->pic_name ?: $partner->business_name),
                    'recipient_phone' => $validated['phone'] ?: ($partner->pic_phone ?: $partner->business_phone),
                    'recipient_address' => $recipientAddress !== '' ? $recipientAddress : '-',
                    'sender_name' => 'AMC Toko Buku',
                    'sender_store' => 'AMC Publishing',
                    'is_printed' => false,
                    'created_at' => now(),
                ]);
            }

            return [$order, $invoice];
        });

        // Mark matching quote card (if any) as converted to order
        if (! empty($validated['quote_id'])) {
            $agentMessages = ChatMessage::where('session_id', $session->id)
                ->where('sender_type', 'agent')
                ->latest('created_at')
                ->limit(15)
                ->get();

            foreach ($agentMessages as $agentMsg) {
                $cards = $agentMsg->metadata['cards'] ?? null;
                if (! is_array($cards)) {
                    continue;
                }
                $changed = false;
                foreach ($cards as $idx => $card) {
                    if (($card['type'] ?? null) === 'order_quote' && ($card['quote_id'] ?? null) === $validated['quote_id']) {
                        $cards[$idx]['status'] = 'ordered';
                        $cards[$idx]['order_number'] = $order->order_number;
                        $changed = true;
                    }
                }
                if ($changed) {
                    $meta = $agentMsg->metadata ?? [];
                    $meta['cards'] = $cards;
                    $agentMsg->update(['metadata' => $meta]);
                    break;
                }
            }
        }

        $session->update([
            'related_order_id' => $order->id,
            'handled_by' => 'human',
            'status' => 'open',
            'assigned_agent_id' => $user->id,
        ]);

        $orderCard = [
            'type' => 'orders',
            'items' => [
                [
                    'id' => $order->id,
                    'order_number' => $order->order_number,
                    'status' => ChatPresenter::orderStatusLabel($order->status),
                    'raw_status' => $order->status,
                    'created_at' => $order->created_at?->translatedFormat('d M Y, H.i') ?? '-',
                    'total_amount' => (float) $order->total_amount,
                    'tracking_number' => null,
                    'href' => "/partner/pesanan/{$order->id}",
                ],
            ],
        ];

        $invoiceCard = [
            'type' => 'invoices',
            'items' => [
                [
                    'id' => $invoice->id,
                    'invoice_number' => $invoice->invoice_number,
                    'status' => $invoice->status,
                    'status_label' => 'Belum Lunas',
                    'total_amount' => (float) $invoice->total_amount,
                    'outstanding_amount' => (float) $invoice->outstanding_amount,
                    'due_date' => $invoice->due_date?->translatedFormat('d M Y') ?? '-',
                    'href' => "/partner/invoice/{$invoice->id}",
                ],
            ],
        ];

        $message = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'agent',
            'sender_id' => $user->id,
            'message_text' => "Pesanan {$order->order_number} & Invoice {$invoice->invoice_number} untuk \"{$validated['title']}\" ({$qty} eks) sudah diterbitkan! Silakan klik kartu di bawah untuk melihat detail pesanan dan menyelesaikan pembayaran.",
            'metadata' => ['cards' => [$orderCard, $invoiceCard]],
            'is_read' => false,
        ]);

        $message->load('sender');
        $formattedMessage = ChatPresenter::formatMessage($message);

        AuditLogger::log('ORDER', 'order.create_from_chat', Order::class, $order->id, [
            'order_number' => $order->order_number,
            'invoice_number' => $invoice->invoice_number,
            'portal' => $this->portalBase(),
            'title' => $validated['title'],
            'qty' => $qty,
            'total_amount' => $subtotal,
        ], $request);
        PortalCache::bump('admin', 'warehouse', 'partner');

        $sessionMeta = [
            'id' => $session->id,
            'status' => 'active',
            'mode' => 'admin',
            'lastTime' => $formattedMessage['time'],
            'lastPreview' => $formattedMessage['text'],
            'lastSentByAdmin' => true,
            'relatedOrder' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => ChatPresenter::orderStatusLabel($order->status),
                'created_at' => $order->created_at?->translatedFormat('d M Y, H.i') ?? '-',
                'total_amount' => (float) $order->total_amount,
                'href' => $this->portalBase() === 'warehouse'
                    ? '/warehouse/cetak-resi'
                    : "/admin/partner-orders/{$order->id}",
            ],
        ];

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedMessage,
                sessionMeta: $sessionMeta,
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient
        }

        return response()->json([
            'message' => $formattedMessage,
            'session_meta' => $sessionMeta,
            'order_number' => $order->order_number,
            'invoice_number' => $invoice->invoice_number,
            'quote_id' => $validated['quote_id'] ?? null,
        ], 201);
    }

    public function close(Request $request, ChatSession $session): JsonResponse
    {
        $now = now();
        $session->update([
            'status' => 'closed',
            'ended_at' => $now,
        ]);

        $sysMsg = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'seller',
            'sender_id' => $request->user()->id,
            'message_text' => 'Sesi ditandai selesai oleh Admin · '.$now->format('H.i'),
            'is_read' => true,
        ]);

        $formattedSys = ChatPresenter::formatMessage($sysMsg);

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedSys,
                sessionMeta: ['status' => 'closed'],
            ));
            broadcast(new ChatSessionUpdated(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                payload: ['status' => 'closed'],
            ));
        } catch (\Throwable) {
            // Ignore broadcast error
        }

        return response()->json([
            'status' => 'closed',
            'system_message' => $formattedSys,
        ]);
    }

    public function markRead(ChatSession $session): JsonResponse
    {
        $updated = ChatMessage::where('session_id', $session->id)
            ->where('sender_type', 'user')
            ->where('is_read', false)
            ->update(['is_read' => true]);

        if ($updated > 0) {
            try {
                broadcast(new ChatSessionUpdated(
                    sessionId: $session->id,
                    partnerUserId: $session->user_id,
                    payload: ['read_by' => 'admin'],
                ));
            } catch (\Throwable) {
                // Ignore broadcast error
            }
        }

        return response()->json(['updated' => $updated]);
    }

    public function markAllRead(): JsonResponse
    {
        $updated = ChatMessage::where('sender_type', 'user')
            ->where('is_read', false)
            ->update(['is_read' => true]);

        return response()->json(['updated' => $updated]);
    }
}
