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

        if ($file) {
            $attachmentUrl = MediaStorage::store($file, 'chat-attachments', maxDimension: 1600, quality: 78);
            $attachmentName = $file->getClientOriginalName();
            $kb = max(1, (int) round($file->getSize() / 1024));
            $attachmentSize = "{$kb} KB";
        }

        if ($session->title === 'Percakapan Baru' && $text !== '') {
            $session->title = mb_substr($text, 0, 50);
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
