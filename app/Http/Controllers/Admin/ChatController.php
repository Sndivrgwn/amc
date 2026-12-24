<?php

namespace App\Http\Controllers\Admin;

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
        $latestOrder = Order::with('partner.user')->latest('created_at')->first();
        $partners = Partner::with('user')->orderBy('business_name')->limit(12)->get()->map(fn (Partner $p) => [
            'id' => $p->id,
            'business_name' => $p->business_name,
            'username' => $p->user?->username ?: strtolower(preg_replace('/\s+/', '', $p->business_name) ?? 'partner'),
        ])->values();

        return Inertia::render('admin/chat', [
            'portalBase' => 'admin',
            'partners' => $partners,
            'relatedOrder' => $latestOrder ? [
                'id' => $latestOrder->id,
                'order_number' => $latestOrder->order_number,
                'status' => $this->statusLabel($latestOrder->status),
                'created_at' => $latestOrder->created_at?->translatedFormat('d M Y, H.i') ?? '16 Des 2026, 18.53',
                'total_amount' => (float) $latestOrder->total_amount,
                'href' => "/admin/partner-orders/{$latestOrder->id}",
                'partner_name' => $latestOrder->partner?->business_name,
                'partner_username' => $latestOrder->partner?->user?->username,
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
