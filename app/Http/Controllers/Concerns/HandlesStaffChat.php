<?php

namespace App\Http\Controllers\Concerns;

use App\Events\ChatMessageSent;
use App\Events\ChatSessionUpdated;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Order;
use App\Models\Partner;
use App\Services\ChatLifecycleService;
use App\Support\ChatPresenter;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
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

        return Inertia::render($this->inertiaComponent(), [
            'portalBase' => $portalBase,
            'initialSessions' => $sessions,
            'partners' => $partners,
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
            'attachment' => ['nullable', 'file', 'max:5120'],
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
            $path = $file->store('chat-attachments', 'public');
            $attachmentUrl = Storage::disk('public')->url($path);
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
