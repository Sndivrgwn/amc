<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Partner;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ChatController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $partner = Partner::where('user_id', $user->id)->first();

        $latestOrder = $partner
            ? Order::where('partner_id', $partner->id)->latest('created_at')->first()
            : null;

        return Inertia::render('partner/chat', [
            'partnerProfile' => [
                'business_name' => $partner?->business_name ?? ($user->full_name ?: $user->name),
                'username' => $user->username ?: $user->name,
            ],
            'relatedOrder' => $latestOrder ? [
                'id' => $latestOrder->id,
                'order_number' => $latestOrder->order_number,
                'status' => $this->statusLabel($latestOrder->status),
                'created_at' => $latestOrder->created_at?->translatedFormat('d M Y, H.i') ?? '16 Des 2026, 18.53',
                'total_amount' => (float) $latestOrder->total_amount,
                'href' => "/partner/pesanan/{$latestOrder->id}",
            ] : null,
        ]);
    }

    private function statusLabel(?string $status): string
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
}
