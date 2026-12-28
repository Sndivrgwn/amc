<?php

namespace App\Http\Controllers\Partner;

use App\Events\ChatMessageSent;
use App\Events\ChatSessionUpdated;
use App\Http\Controllers\Controller;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Order;
use App\Models\Partner;
use App\Services\ChatLifecycleService;
use App\Services\PartnerAiAssistant;
use App\Support\ChatPresenter;
use App\Support\DocumentMetadataExtractor;
use App\Support\MediaStorage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ChatController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        app(ChatLifecycleService::class)->reconcile($user->id);

        $partner = Partner::where('user_id', $user->id)->first();
        $latestOrder = $partner
            ? Order::where('partner_id', $partner->id)->latest('created_at')->first()
            : null;

        $sessions = ChatSession::with(['user', 'partner', 'relatedOrder', 'messages.sender'])
            ->where('user_id', $user->id)
            ->orderByDesc('started_at')
            ->limit(40)
            ->get();

        // Auto-create an initial welcome session if partner has no sessions yet
        if ($sessions->isEmpty()) {
            $initial = ChatSession::create([
                'user_id' => $user->id,
                'partner_id' => $partner?->id,
                'title' => $latestOrder
                    ? "Status pesanan {$latestOrder->order_number}"
                    : 'Bantuan Asisten AI',
                'related_order_id' => $latestOrder?->id,
                'handled_by' => 'bot',
                'status' => 'open',
                'started_at' => now(),
            ]);

            ChatMessage::create([
                'session_id' => $initial->id,
                'sender_type' => 'bot',
                'message_text' => $latestOrder
                    ? "Halo! Pesanan terbaru Anda ({$latestOrder->order_number}) berstatus ".ChatPresenter::orderStatusLabel($latestOrder->status).'. Ada yang bisa saya bantu?'
                    : 'Halo! Saya Asisten AI Toko Buku. Ada yang bisa saya bantu terkait pesanan, invoice, atau stok buku hari ini?',
                'is_read' => true,
            ]);

            $initial->load(['user', 'partner', 'relatedOrder', 'messages.sender']);
            $sessions = collect([$initial]);
        }

        $formattedSessions = $sessions
            ->sortByDesc(fn (ChatSession $s) => $s->messages->last()?->created_at?->timestamp ?? $s->started_at?->timestamp ?? 0)
            ->values()
            ->map(fn (ChatSession $s) => ChatPresenter::formatSession($s, 'partner'))
            ->all();

        return Inertia::render('partner/chat', [
            'initialSessions' => $formattedSessions,
            'partnerProfile' => [
                'business_name' => $partner?->business_name ?? ($user->full_name ?: $user->name),
                'username' => $user->username ?: $user->name,
            ],
            'relatedOrder' => $latestOrder ? [
                'id' => $latestOrder->id,
                'order_number' => $latestOrder->order_number,
                'status' => ChatPresenter::orderStatusLabel($latestOrder->status),
                'created_at' => $latestOrder->created_at?->translatedFormat('d M Y, H.i') ?? '-',
                'total_amount' => (float) $latestOrder->total_amount,
                'href' => "/partner/pesanan/{$latestOrder->id}",
            ] : null,
        ]);
    }

    public function storeSession(Request $request): JsonResponse
    {
        $user = $request->user();
        app(ChatLifecycleService::class)->reconcile($user->id);

        // Enforce 1 active chat session per partner
        $existingActive = ChatSession::with(['user', 'partner', 'relatedOrder', 'messages.sender'])
            ->where('user_id', $user->id)
            ->where('status', '!=', 'closed')
            ->latest('started_at')
            ->first();

        if ($existingActive) {
            return response()->json([
                'session' => ChatPresenter::formatSession($existingActive, 'partner'),
                'already_active' => true,
                'message' => 'Anda masih memiliki sesi chat yang aktif.',
            ]);
        }

        $partner = Partner::where('user_id', $user->id)->first();
        $latestOrder = $partner
            ? Order::where('partner_id', $partner->id)->latest('created_at')->first()
            : null;

        $session = ChatSession::create([
            'user_id' => $user->id,
            'partner_id' => $partner?->id,
            'title' => 'Percakapan Baru',
            'related_order_id' => $latestOrder?->id,
            'handled_by' => 'bot',
            'status' => 'open',
            'started_at' => now(),
        ]);

        ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'bot',
            'message_text' => 'Halo! Ada yang bisa saya bantu terkait pesanan, invoice, atau stok buku hari ini?',
            'is_read' => true,
        ]);

        $session->load(['user', 'partner', 'relatedOrder', 'messages.sender']);
        $formattedForPartner = ChatPresenter::formatSession($session, 'partner');
        $formattedForAdmin = ChatPresenter::formatSession($session, 'admin');

        try {
            broadcast(new ChatSessionUpdated(
                sessionId: $session->id,
                partnerUserId: $user->id,
                payload: [
                    'action' => 'created',
                    'session' => $formattedForAdmin,
                ],
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient
        }

        return response()->json(['session' => $formattedForPartner], 201);
    }

    public function storeMessage(Request $request, ChatSession $session): JsonResponse
    {
        abort_unless((string) $session->user_id === (string) $request->user()->id, 403);

        if ($session->status === 'closed') {
            return response()->json([
                'message' => 'Sesi chat ini sudah selesai dan tidak dapat menerima pesan baru. Silakan buat chat baru.',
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
        $uploadedFileContext = null;

        if ($file) {
            $fileMeta = DocumentMetadataExtractor::extract($file);
            $attachmentUrl = MediaStorage::store($file, 'chat-attachments', maxDimension: 1600, quality: 78);
            $attachmentName = $file->getClientOriginalName();
            $kb = max(1, (int) round($file->getSize() / 1024));
            $attachmentSize = "{$kb} KB";
            $uploadedFileContext = [
                ...$fileMeta,
                'url' => $attachmentUrl,
                'size' => $attachmentSize,
            ];
        }

        if ($session->title === 'Percakapan Baru' && $text !== '') {
            $session->title = mb_substr($text, 0, 50);
        } elseif ($session->title === 'Percakapan Baru' && $uploadedFileContext !== null && ! empty($uploadedFileContext['title'])) {
            $session->title = mb_substr('Cetak: '.$uploadedFileContext['title'], 0, 50);
        }

        // If session was pending (returned to AI after 10 min inactivity), reactivate as open
        if ($session->status === 'waiting_agent' && $session->handled_by === 'bot') {
            $session->status = 'open';
        }
        $session->save();

        $partnerMessage = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'user',
            'sender_id' => $request->user()->id,
            'message_text' => $text !== '' ? $text : "Mengirim lampiran {$attachmentName}",
            'attachment_url' => $attachmentUrl,
            'attachment_name' => $attachmentName,
            'attachment_size' => $attachmentSize,
            'metadata' => $uploadedFileContext !== null ? ['file_analysis' => $uploadedFileContext] : null,
            'is_read' => false,
        ]);

        $formattedPartnerMsg = ChatPresenter::formatMessage($partnerMessage);

        $sessionMeta = [
            'id' => $session->id,
            'title' => $session->title,
            'status' => 'active',
            'mode' => $session->handled_by === 'human' ? 'admin' : 'ai',
            'lastTime' => $formattedPartnerMsg['time'],
            'lastPreview' => $formattedPartnerMsg['text'],
            'lastSentByAdmin' => false,
        ];

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedPartnerMsg,
                sessionMeta: $sessionMeta,
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient
        }

        $formattedAiMsg = null;
        $formattedSystemMsg = null;

        if ($session->handled_by === 'bot') {
            $session->loadMissing('relatedOrder');
            $aiResult = app(PartnerAiAssistant::class)->replyWithCards(
                $session,
                $text !== '' ? $text : "Mengirim lampiran {$attachmentName}",
                $uploadedFileContext,
            );

            $aiMeta = [];
            if (! empty($aiResult['cards'])) {
                $aiMeta['cards'] = $aiResult['cards'];
            }
            if ($aiResult['suggest_handoff']) {
                $aiMeta['suggest_handoff'] = true;
            }

            $aiMessage = ChatMessage::create([
                'session_id' => $session->id,
                'sender_type' => 'bot',
                'message_text' => $aiResult['text'],
                'metadata' => ! empty($aiMeta) ? $aiMeta : null,
                'is_read' => true,
            ]);

            $formattedAiMsg = ChatPresenter::formatMessage($aiMessage);

            $sessionMeta = [
                ...$sessionMeta,
                'lastTime' => $formattedAiMsg['time'],
                'lastPreview' => $formattedAiMsg['text'],
            ];

            if ($aiResult['close_session']) {
                $now = now();
                $session->update([
                    'status' => 'closed',
                    'ended_at' => $now,
                ]);
                $sessionMeta['status'] = 'closed';

                $sysMsg = ChatMessage::create([
                    'session_id' => $session->id,
                    'sender_type' => 'seller',
                    'message_text' => 'Sesi chat diselesaikan oleh Asisten AI atas permintaan Partner · '.$now->format('H.i'),
                    'is_read' => true,
                ]);

                $formattedSystemMsg = ChatPresenter::formatMessage($sysMsg);
            }

            try {
                broadcast(new ChatMessageSent(
                    sessionId: $session->id,
                    partnerUserId: $session->user_id,
                    message: $formattedAiMsg,
                    sessionMeta: $sessionMeta,
                ));

                if ($formattedSystemMsg !== null) {
                    broadcast(new ChatMessageSent(
                        sessionId: $session->id,
                        partnerUserId: $session->user_id,
                        message: $formattedSystemMsg,
                        sessionMeta: ['status' => 'closed'],
                    ));
                    broadcast(new ChatSessionUpdated(
                        sessionId: $session->id,
                        partnerUserId: $session->user_id,
                        payload: [
                            'action' => 'closed',
                            'status' => 'closed',
                        ],
                    ));
                }
            } catch (\Throwable) {
                // Keep HTTP response resilient
            }
        }

        return response()->json([
            'message' => $formattedPartnerMsg,
            'ai_message' => $formattedAiMsg,
            'system_message' => $formattedSystemMsg,
            'session_meta' => $sessionMeta,
        ], 201);
    }

    public function submitOrderRequest(Request $request, ChatSession $session): JsonResponse
    {
        abort_unless((string) $session->user_id === (string) $request->user()->id, 403);

        if ($session->status === 'closed') {
            return response()->json(['message' => 'Sesi chat sudah selesai.'], 422);
        }

        $validated = $request->validate([
            'form_id' => ['nullable', 'string', 'max:80'],
            'mode' => ['nullable', 'in:catalog,custom'],
            'business_name' => ['required', 'string', 'max:150'],
            'pic_name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:150'],
            'address' => ['required', 'string', 'max:500'],
            'city' => ['required', 'string', 'max:100'],
            'province' => ['required', 'string', 'max:100'],
            'book_id' => ['nullable', 'string', 'max:64'],
            'book_sku' => ['nullable', 'string', 'max:64'],
            'title' => ['required', 'string', 'max:200'],
            'paper_size' => ['required', 'in:A4,B5,A5'],
            'cover_type' => ['required', 'in:Softcover,Hardcover'],
            'paper_type' => ['required', 'string', 'max:80'],
            'color_mode' => ['required', 'in:Hitam Putih,Full Color'],
            'binding_type' => ['required', 'in:Spiral,Blok Lem'],
            'page_count' => ['required', 'integer', 'min:1', 'max:5000'],
            'quantity' => ['required', 'integer', 'min:1', 'max:100000'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'attachment_url' => ['nullable', 'string', 'max:1000'],
            'attachment_name' => ['nullable', 'string', 'max:255'],
            'attachment_file' => ['nullable', 'file', 'max:4096'],
        ]);

        $mode = $validated['mode'] ?? 'custom';
        $attachmentUrl = $validated['attachment_url'] ?? null;
        $attachmentName = $validated['attachment_name'] ?? null;
        $attachmentSize = null;

        if ($mode === 'custom' && ! $request->hasFile('attachment_file') && empty($attachmentUrl)) {
            return response()->json([
                'message' => 'Untuk pesanan cetak custom, file naskah wajib diunggah.',
                'errors' => [
                    'attachment_file' => ['File naskah wajib diunggah untuk pesanan cetak custom.'],
                ],
            ], 422);
        }

        if ($request->hasFile('attachment_file')) {
            $uploaded = $request->file('attachment_file');
            $attachmentUrl = MediaStorage::store($uploaded, 'chat-attachments', maxDimension: 1600, quality: 78);
            $attachmentName = $uploaded->getClientOriginalName();
            $kb = max(1, (int) round($uploaded->getSize() / 1024));
            $attachmentSize = "{$kb} KB";
        }

        // Mark original AI order_form card as submitted so it stays collapsed on reload
        if (! empty($validated['form_id'])) {
            $botMessages = ChatMessage::where('session_id', $session->id)
                ->where('sender_type', 'bot')
                ->latest('created_at')
                ->limit(10)
                ->get();

            foreach ($botMessages as $botMsg) {
                $cards = $botMsg->metadata['cards'] ?? null;
                if (! is_array($cards)) {
                    continue;
                }
                $changed = false;
                foreach ($cards as $idx => $card) {
                    if (($card['type'] ?? null) === 'order_form' && ($card['form_id'] ?? null) === $validated['form_id']) {
                        $cards[$idx]['submitted'] = true;
                        $changed = true;
                    }
                }
                if ($changed) {
                    $meta = $botMsg->metadata ?? [];
                    $meta['cards'] = $cards;
                    $botMsg->update(['metadata' => $meta]);
                    break;
                }
            }
        }

        $orderSummaryCard = [
            'type' => 'order_summary',
            'mode' => $validated['mode'] ?? 'custom',
            'business_name' => $validated['business_name'],
            'pic_name' => $validated['pic_name'],
            'phone' => $validated['phone'],
            'email' => $validated['email'] ?? null,
            'address' => $validated['address'],
            'city' => $validated['city'],
            'province' => $validated['province'],
            'book_sku' => $validated['book_sku'] ?? null,
            'title' => $validated['title'],
            'paper_size' => $validated['paper_size'],
            'cover_type' => $validated['cover_type'],
            'paper_type' => $validated['paper_type'],
            'color_mode' => $validated['color_mode'],
            'binding_type' => $validated['binding_type'],
            'page_count' => (int) $validated['page_count'],
            'quantity' => (int) $validated['quantity'],
            'notes' => $validated['notes'] ?? null,
            'attachment_url' => $attachmentUrl,
            'attachment_name' => $attachmentName,
        ];

        $partnerMessage = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'user',
            'sender_id' => $request->user()->id,
            'message_text' => sprintf(
                'Pengajuan Pesanan: %s (%s, %s, %s, %s, %s, %d hal, %d eks)',
                $validated['title'],
                $validated['paper_size'],
                $validated['cover_type'],
                $validated['paper_type'],
                $validated['color_mode'],
                $validated['binding_type'],
                (int) $validated['page_count'],
                (int) $validated['quantity'],
            ),
            'attachment_url' => $attachmentUrl,
            'attachment_name' => $attachmentName,
            'attachment_size' => $attachmentSize,
            'metadata' => ['cards' => [$orderSummaryCard]],
            'is_read' => false,
        ]);

        $now = now();
        $aiSummary = sprintf(
            'Pengajuan pesanan %s oleh %s (%s): %s · %s · %s · %s · %s · %d halaman · %d eks.',
            ($validated['mode'] ?? 'custom') === 'catalog' ? 'katalog' : 'cetak custom',
            $validated['business_name'],
            $validated['pic_name'],
            $validated['title'],
            $validated['paper_size'],
            $validated['cover_type'],
            $validated['color_mode'],
            $validated['binding_type'],
            (int) $validated['page_count'],
            (int) $validated['quantity'],
        );

        $sessionUpdates = [
            'ai_summary' => $aiSummary,
        ];
        if ($session->title === 'Percakapan Baru') {
            $sessionUpdates['title'] = mb_substr('Pesanan: '.$validated['title'], 0, 50);
        }

        $handoffNotice = $session->handoff_at
            ? 'Dialihkan dari Asisten AI · '.$session->handoff_at->format('H.i')
            : null;

        if ($session->handled_by === 'bot') {
            $sessionUpdates['handled_by'] = 'human';
            $sessionUpdates['status'] = 'waiting_agent';
            $sessionUpdates['handoff_at'] = $now;
            $handoffNotice = 'Dialihkan dari Asisten AI · '.$now->format('H.i');
        }

        $session->update($sessionUpdates);

        $aiConfirmMsg = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'bot',
            'message_text' => "Terima kasih! Detail pesanan \"{$validated['title']}\" ({$validated['quantity']} eks) sudah tercatat dan langsung diteruskan ke Admin Toko Buku untuk pengecekan harga serta konfirmasi produksi. Admin akan segera membalas di chat ini.",
            'is_read' => true,
        ]);

        $formattedPartnerMsg = ChatPresenter::formatMessage($partnerMessage);
        $formattedAiMsg = ChatPresenter::formatMessage($aiConfirmMsg);

        $sessionMeta = [
            'id' => $session->id,
            'title' => $session->title,
            'status' => 'active',
            'mode' => 'admin',
            'handoffNotice' => $handoffNotice,
            'aiSummary' => $aiSummary,
            'lastTime' => $formattedAiMsg['time'],
            'lastPreview' => $formattedPartnerMsg['text'],
            'lastSentByAdmin' => false,
        ];

        $session->load(['user', 'partner', 'relatedOrder', 'messages.sender']);
        $formattedAdminSession = ChatPresenter::formatSession($session, 'admin');

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedPartnerMsg,
                sessionMeta: $sessionMeta,
            ));
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedAiMsg,
                sessionMeta: $sessionMeta,
            ));
            broadcast(new ChatSessionUpdated(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                payload: [
                    'action' => 'handoff',
                    'mode' => 'admin',
                    'status' => 'active',
                    'handoffNotice' => $handoffNotice,
                    'aiSummary' => $aiSummary,
                    'session' => $formattedAdminSession,
                ],
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient
        }

        return response()->json([
            'message' => $formattedPartnerMsg,
            'ai_message' => $formattedAiMsg,
            'session_meta' => $sessionMeta,
        ], 201);
    }

    public function approveQuote(Request $request, ChatSession $session, string $quoteId): JsonResponse
    {
        abort_unless((string) $session->user_id === (string) $request->user()->id, 403);

        if ($session->status === 'closed') {
            return response()->json(['message' => 'Sesi chat sudah selesai.'], 422);
        }

        $quoteTitle = null;
        $quoteTotal = null;

        $agentMessages = ChatMessage::where('session_id', $session->id)
            ->where('sender_type', 'agent')
            ->latest('created_at')
            ->limit(20)
            ->get();

        foreach ($agentMessages as $agentMsg) {
            $cards = $agentMsg->metadata['cards'] ?? null;
            if (! is_array($cards)) {
                continue;
            }
            $changed = false;
            foreach ($cards as $idx => $card) {
                if (($card['type'] ?? null) === 'order_quote' && ($card['quote_id'] ?? null) === $quoteId) {
                    if (($card['status'] ?? 'pending') === 'ordered') {
                        return response()->json(['message' => 'Pesanan untuk penawaran ini sudah diterbitkan.'], 422);
                    }
                    $cards[$idx]['status'] = 'approved';
                    $quoteTitle = (string) ($card['title'] ?? 'Pesanan');
                    $quoteTotal = isset($card['total_amount']) ? (float) $card['total_amount'] : null;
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

        if ($quoteTitle === null) {
            return response()->json(['message' => 'Penawaran tidak ditemukan.'], 404);
        }

        $totalStr = $quoteTotal !== null ? ' (Rp '.number_format($quoteTotal, 0, ',', '.').')' : '';

        $partnerMessage = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'user',
            'sender_id' => $request->user()->id,
            'message_text' => "Saya menyetujui penawaran untuk \"{$quoteTitle}\"{$totalStr}. Mohon diproses penerbitan pesanan dan invoicenya.",
            'is_read' => false,
        ]);

        $formattedPartnerMsg = ChatPresenter::formatMessage($partnerMessage);

        $sessionMeta = [
            'id' => $session->id,
            'status' => 'active',
            'mode' => 'admin',
            'lastTime' => $formattedPartnerMsg['time'],
            'lastPreview' => $formattedPartnerMsg['text'],
            'lastSentByAdmin' => false,
        ];

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedPartnerMsg,
                sessionMeta: $sessionMeta,
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient
        }

        return response()->json([
            'quote_id' => $quoteId,
            'status' => 'approved',
            'message' => $formattedPartnerMsg,
            'session_meta' => $sessionMeta,
        ]);
    }

    public function handoff(Request $request, ChatSession $session): JsonResponse
    {
        abort_unless((string) $session->user_id === (string) $request->user()->id, 403);

        $now = now();
        $session->load(['messages', 'relatedOrder']);

        $summary = app(PartnerAiAssistant::class)->summarizeForHandoff($session);

        $session->update([
            'handled_by' => 'human',
            'status' => 'waiting_agent',
            'handoff_at' => $now,
            'ai_summary' => $summary,
        ]);

        $sysMsg = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'seller',
            'message_text' => 'Terhubung ke Admin Toko Buku · '.$now->format('H.i'),
            'is_read' => true,
        ]);

        $formattedSys = ChatPresenter::formatMessage($sysMsg);
        $handoffNotice = 'Dialihkan dari Asisten AI · '.$now->format('H.i');

        $session->load(['user', 'partner', 'relatedOrder', 'messages.sender']);
        $formattedAdminSession = ChatPresenter::formatSession($session, 'admin');

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedSys,
                sessionMeta: [
                    'mode' => 'admin',
                    'status' => 'active',
                    'handoffNotice' => $handoffNotice,
                    'aiSummary' => $summary,
                ],
            ));
            broadcast(new ChatSessionUpdated(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                payload: [
                    'action' => 'handoff',
                    'mode' => 'admin',
                    'status' => 'active',
                    'handoffNotice' => $handoffNotice,
                    'aiSummary' => $summary,
                    'session' => $formattedAdminSession,
                ],
            ));
        } catch (\Throwable) {
            // Keep HTTP response resilient
        }

        return response()->json([
            'mode' => 'admin',
            'handoffNotice' => $handoffNotice,
            'aiSummary' => $summary,
            'system_message' => $formattedSys,
        ]);
    }

    public function close(Request $request, ChatSession $session): JsonResponse
    {
        return response()->json([
            'message' => 'Hanya admin yang dapat menandai sesi chat selesai.',
        ], 403);
    }

    public function markRead(Request $request, ChatSession $session): JsonResponse
    {
        abort_unless((string) $session->user_id === (string) $request->user()->id, 403);

        $updated = ChatMessage::where('session_id', $session->id)
            ->whereIn('sender_type', ['agent', 'bot'])
            ->where('is_read', false)
            ->update(['is_read' => true]);

        if ($updated > 0) {
            try {
                broadcast(new ChatSessionUpdated(
                    sessionId: $session->id,
                    partnerUserId: $session->user_id,
                    payload: ['read_by' => 'partner'],
                ));
            } catch (\Throwable) {
                // Keep HTTP response resilient
            }
        }

        return response()->json(['updated' => $updated]);
    }
}
