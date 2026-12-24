<?php

namespace App\Services;

use App\Events\ChatMessageSent;
use App\Events\ChatSessionUpdated;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Support\ChatPresenter;

class ChatLifecycleService
{
    /**
     * Reconcile active chat sessions:
     * 1. If no reply from partner for >= 24 hours -> auto-close session.
     * 2. If handled by human admin and no reply from partner for >= 10 minutes
     *    -> move to pending (`waiting_agent`) and hand back to AI (`bot`).
     */
    public function reconcile(?string $onlyUserId = null): void
    {
        $query = ChatSession::with('messages')
            ->where('status', '!=', 'closed');

        if ($onlyUserId !== null) {
            $query->where('user_id', $onlyUserId);
        }

        $sessions = $query->get();
        $now = now();

        foreach ($sessions as $session) {
            $lastPartnerMsg = $session->messages
                ->where('sender_type', 'user')
                ->last();

            $lastAnyMsg = $session->messages->last();

            // Determine the reference timestamp for partner inactivity
            $lastPartnerAt = $lastPartnerMsg?->created_at ?? $session->started_at ?? $now;
            $lastActivityAt = $lastAnyMsg?->created_at ?? $session->started_at ?? $now;

            // Only apply inactivity timers once partner has at least sent a message,
            // or if a session has been completely idle for 24h.
            if ($lastPartnerMsg === null) {
                if ($lastActivityAt->diffInHours($now) >= 24) {
                    $this->autoClose($session, $now);
                }

                continue;
            }

            // Rule 1: >= 24 hours without partner reply -> close automatically
            if ($lastPartnerAt->diffInHours($now) >= 24) {
                $this->autoClose($session, $now);

                continue;
            }

            // Rule 2: Handled by Admin (human) & >= 10 minutes without partner reply
            // -> move to pending (waiting_agent) & hand back to AI (bot)
            if ($session->handled_by === 'human') {
                $refTime = $session->handoff_at && $session->handoff_at->greaterThan($lastPartnerAt)
                    ? $session->handoff_at
                    : $lastPartnerAt;

                if ($refTime->diffInMinutes($now) >= 10) {
                    $this->moveToPendingAi($session, $now);
                }
            }
        }
    }

    private function moveToPendingAi(ChatSession $session, \Carbon\CarbonInterface $now): void
    {
        $session->update([
            'handled_by' => 'bot',
            'status' => 'waiting_agent',
        ]);

        $sysMsg = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'seller',
            'message_text' => 'Tidak ada balasan partner selama 10 menit · Status Pending, kembali ditangani Asisten AI · '.$now->format('H.i'),
            'is_read' => true,
        ]);

        $formattedSys = ChatPresenter::formatMessage($sysMsg);

        try {
            broadcast(new ChatMessageSent(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                message: $formattedSys,
                sessionMeta: [
                    'status' => 'pending',
                    'mode' => 'ai',
                ],
            ));
            broadcast(new ChatSessionUpdated(
                sessionId: $session->id,
                partnerUserId: $session->user_id,
                payload: [
                    'status' => 'pending',
                    'mode' => 'ai',
                ],
            ));
        } catch (\Throwable) {
            // Keep lifecycle resilient even if broadcaster fails
        }
    }

    private function autoClose(ChatSession $session, \Carbon\CarbonInterface $now): void
    {
        $session->update([
            'status' => 'closed',
            'ended_at' => $now,
        ]);

        $sysMsg = ChatMessage::create([
            'session_id' => $session->id,
            'sender_type' => 'seller',
            'message_text' => 'Sesi ditutup otomatis karena tidak ada balasan selama 24 jam · '.$now->format('H.i'),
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
            // Keep lifecycle resilient
        }
    }
}
