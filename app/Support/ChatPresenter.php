<?php

namespace App\Support;

use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Order;
use Carbon\CarbonInterface;

class ChatPresenter
{
    /**
     * @return array<string, mixed>
     */
    public static function formatMessage(ChatMessage $message): array
    {
        $sender = match ($message->sender_type) {
            'user' => 'partner',
            'bot' => 'ai',
            'agent' => 'admin',
            default => 'system',
        };

        $senderLabel = match ($sender) {
            'ai' => 'Asisten AI',
            'admin' => $message->sender?->full_name ?: ($message->sender?->name ?: 'Admin Toko Buku'),
            default => null,
        };

        $attachment = null;
        if ($message->attachment_url) {
            $name = $message->attachment_name ?: basename(parse_url($message->attachment_url, PHP_URL_PATH) ?: 'Lampiran');
            $ext = strtoupper(pathinfo($name, PATHINFO_EXTENSION) ?: 'FILE');
            $attachment = [
                'id' => 'att-'.$message->id,
                'name' => $name,
                'type' => substr($ext, 0, 4),
                'size' => $message->attachment_size ?: 'FILE',
                'url' => $message->attachment_url,
            ];
        }

        $createdAt = $message->created_at ?? now();

        return [
            'id' => $message->id,
            'session_id' => $message->session_id,
            'sender' => $sender,
            'senderLabel' => $senderLabel,
            'text' => (string) ($message->message_text ?? ''),
            'time' => $createdAt->format('H.i'),
            'read' => (bool) $message->is_read,
            'created_at' => $createdAt->toIso8601String(),
            'attachment' => $attachment,
            'cards' => is_array($message->metadata['cards'] ?? null) ? $message->metadata['cards'] : [],
            'suggestHandoff' => (bool) ($message->metadata['suggest_handoff'] ?? false),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function formatSession(ChatSession $session, string $portalBase = 'partner'): array
    {
        $messages = $session->messages->map(fn (ChatMessage $m) => self::formatMessage($m))->values();
        $lastMessage = $session->messages->last();
        $lastTimeObj = $lastMessage?->created_at ?? $session->started_at ?? now();

        $partnerName = $session->partner?->business_name
            ?: ($session->user?->full_name ?: ($session->user?->name ?: 'Partner'));
        $partnerUsername = $session->user?->username
            ?: strtolower(preg_replace('/\s+/', '', $partnerName) ?? 'partner');

        $order = $session->relatedOrder;
        $orderHref = $order
            ? match ($portalBase) {
                'admin' => "/admin/partner-orders/{$order->id}",
                'warehouse' => '/warehouse/cetak-resi',
                default => "/partner/pesanan/{$order->id}",
            }
            : null;

        $unreadForAdmin = $session->messages
            ->where('sender_type', 'user')
            ->where('is_read', false)
            ->count();

        $unreadForPartner = $session->messages
            ->whereIn('sender_type', ['agent', 'bot'])
            ->where('is_read', false)
            ->count();

        $uiStatus = match (true) {
            $session->status === 'closed' => 'closed',
            $session->status === 'waiting_agent' && $session->handled_by === 'bot' => 'pending',
            default => 'active',
        };

        return [
            'id' => $session->id,
            'user_id' => $session->user_id,
            'partner_id' => $session->partner_id,
            'title' => $session->title ?: ($order ? "Status pesanan {$order->order_number}" : "Percakapan {$partnerName}"),
            'group' => self::historyGroup($lastTimeObj),
            'status' => $uiStatus,
            'mode' => $session->handled_by === 'human' ? 'admin' : 'ai',
            'lastTime' => self::shortTimeLabel($lastTimeObj),
            'activeSince' => ($session->started_at ?? now())->format('H.i'),
            'dateLabel' => ($session->started_at ?? now())->translatedFormat('d M Y'),
            'partnerName' => $partnerName,
            'partnerUsername' => $partnerUsername,
            'unreadCount' => $portalBase === 'partner' ? $unreadForPartner : $unreadForAdmin,
            'fromAi' => $session->handoff_at !== null || $session->messages->contains(fn (ChatMessage $m) => $m->sender_type === 'bot'),
            'lastPreview' => $lastMessage?->message_text ?: 'Belum ada pesan',
            'lastSentByAdmin' => $lastMessage?->sender_type === 'agent',
            'handoffNotice' => $session->handoff_at
                ? 'Dialihkan dari Asisten AI · '.$session->handoff_at->format('H.i')
                : null,
            'aiSummary' => $session->ai_summary,
            'relatedOrder' => $order ? [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => self::orderStatusLabel($order->status),
                'created_at' => $order->created_at?->translatedFormat('d M Y, H.i') ?? '-',
                'total_amount' => (float) $order->total_amount,
                'href' => $orderHref,
                'partner_name' => $partnerName,
                'partner_username' => $partnerUsername,
            ] : null,
            'messages' => $messages->all(),
        ];
    }

    public static function historyGroup(CarbonInterface $date): string
    {
        if ($date->isToday()) {
            return 'HARI INI';
        }
        if ($date->isYesterday()) {
            return 'KEMARIN';
        }
        if ($date->greaterThanOrEqualTo(now()->subDays(7))) {
            return '7 HARI TERAKHIR';
        }

        return 'LEBIH LAMA';
    }

    public static function shortTimeLabel(CarbonInterface $date): string
    {
        if ($date->isToday()) {
            return $date->format('H.i');
        }
        if ($date->isYesterday()) {
            return 'Kemarin';
        }

        return $date->translatedFormat('d M');
    }

    public static function orderStatusLabel(?string $status): string
    {
        return match ($status) {
            'pending', 'pending_verification' => 'Menunggu',
            'confirmed', 'approved', 'accepted' => 'Diterima',
            'processing', 'packed' => 'Diproses',
            'shipped' => 'Dikirim',
            'delivered', 'completed' => 'Selesai',
            'cancelled' => 'Dibatalkan',
            default => 'Diterima',
        };
    }

    public static function generateAiReply(string $text, ?Order $order): string
    {
        $lower = strtolower($text);

        if (str_contains($lower, 'invoice') || str_contains($lower, 'faktur')) {
            $num = $order?->order_number ?? 'terbaru Anda';

            return "Invoice untuk pesanan {$num} dapat dilihat langsung di menu Invoice & Pembayaran. Jika Anda butuh salinan PDF khusus, klik \"Hubungkan ke Admin\".";
        }

        if (str_contains($lower, 'alamat') || str_contains($lower, 'kirim')) {
            return 'Perubahan alamat pengiriman dapat diproses selama resi belum dicetak. Silakan klik "Hubungkan ke Admin" agar tim operasional kami segera membantu.';
        }

        if (str_contains($lower, 'status') || str_contains($lower, 'pesanan')) {
            if ($order) {
                $status = self::orderStatusLabel($order->status);
                $total = 'Rp '.number_format((float) $order->total_amount, 0, ',', '.');

                return "Pesanan {$order->order_number} saat ini berstatus {$status} dengan total {$total}. Ada hal lain yang ingin ditanyakan?";
            }

            return 'Anda dapat memantau status semua pesanan secara langsung di menu Pesanan Saya. Jika butuh pengecekan lebih detail, klik "Hubungkan ke Admin".';
        }

        if (str_contains($lower, 'stok') || str_contains($lower, 'buku')) {
            return 'Ketersediaan stok buku dapat dilihat secara real-time di menu Daftar Buku. Untuk pemesanan jumlah besar atau reservasi stok, silakan klik "Hubungkan ke Admin".';
        }

        return 'Terima kasih atas pesan Anda. Saya telah mencatat pertanyaan ini — jika membutuhkan bantuan langsung dari Admin Toko Buku, silakan klik tombol "Hubungkan ke Admin".';
    }
}
