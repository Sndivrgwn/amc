<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Support\AuditLogger;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PartnerOrderController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $status = (string) $request->query('status', 'Semua');
        $payment = (string) $request->query('payment', 'Semua');

        $query = Order::with(['partner', 'paymentMethod'])
            ->latest();

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(order_number) LIKE ?', [$needle])
                    ->orWhereHas('partner', fn ($pq) => $pq->whereRaw('LOWER(business_name) LIKE ?', [$needle]));
            });
        }

        if ($status !== '' && $status !== 'Semua') {
            $query->where('status', $status);
        }

        if ($payment !== '' && $payment !== 'Semua') {
            $query->whereHas('paymentMethod', fn ($mq) => $mq->where('code', $payment));
        }

        $orders = $query->paginate(15)->withQueryString()->through(fn (Order $o) => [
            'id' => $o->id,
            'order_number' => $o->order_number,
            'partner_name' => $o->partner?->business_name ?? '-',
            'status' => $o->status,
            'status_label' => $this->statusLabel($o->status),
            'payment_label' => $this->paymentLabel($o->paymentMethod?->code, $o->paymentMethod?->name),
            'total_amount' => (float) $o->total_amount,
            'created_at' => $o->created_at?->translatedFormat('d F Y \p\u\k\u\l H.i') ?? '-',
        ]);

        return Inertia::render('admin/partner-orders', [
            'orders' => $orders,
            'filters' => [
                'search' => $search,
                'status' => $status,
                'payment' => $payment,
            ],
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load(['partner.credit', 'paymentMethod', 'items', 'shipment', 'invoice']);

        return Inertia::render('admin/partner-order-detail', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'partner_name' => $order->partner?->business_name ?? '-',
                'status' => $order->status,
                'status_label' => $this->statusLabel($order->status),
                'payment_label' => $this->paymentLabel($order->paymentMethod?->code, $order->paymentMethod?->name),
                'total_amount' => (float) $order->total_amount,
                'stock_status' => in_array($order->status, ['processing', 'ready_for_pickup', 'shipped', 'completed'], true) ? 'Disiapkan' : 'Belum Disiapkan',
                'credit_status' => $order->status === 'cancelled' ? 'Dikembalikan' : 'Terpakai',
                'credit_reserved' => (float) ($order->partner?->credit?->reserved_amount ?? 0),
                'payment_term_days' => 30,
                'notes' => $order->notes,
                'created_at' => $order->created_at?->translatedFormat('d F Y \p\u\k\u\l H.i') ?? '-',
                'items' => $order->items->map(fn ($item) => [
                    'id' => $item->id,
                    'title' => $item->title_snapshot,
                    'variant' => $item->variant_snapshot ?: '-',
                    'unit' => 'unit',
                    'qty' => $item->qty,
                    'unit_price' => (float) $item->unit_price,
                    'subtotal' => (float) $item->subtotal,
                ])->all(),
                'shipment' => $order->shipment ? [
                    'id' => $order->shipment->id,
                    'recipient_name' => $order->shipment->recipient_name,
                    'recipient_phone' => $order->shipment->recipient_phone ?: '-',
                    'recipient_address' => $order->shipment->recipient_address,
                    'sender_name' => $order->shipment->sender_name,
                    'sender_store' => $order->shipment->sender_store ?: '-',
                    'source' => $order->shipment->source,
                    'is_printed' => $order->shipment->is_printed,
                ] : null,
            ],
        ]);
    }

    public function updateStatus(Request $request, Order $order): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:pending,accepted,processing,ready_for_pickup,shipped,completed,cancelled'],
        ]);

        $order->update(['status' => $validated['status']]);

        AuditLogger::log('ORDER', 'order.status_update', Order::class, $order->id, ['status' => $validated['status']], $request);
        PortalCache::bump('warehouse');

        return back()->with('success', 'Status pesanan berhasil diperbarui.');
    }

    private function statusLabel(string $status): string
    {
        return match ($status) {
            'pending' => 'Menunggu',
            'accepted' => 'Diterima',
            'processing' => 'Diproses',
            'ready_for_pickup' => 'Siap Diambil',
            'shipped' => 'Dikirim',
            'completed' => 'Selesai',
            'cancelled' => 'Dibatalkan',
            default => ucfirst($status),
        };
    }

    private function paymentLabel(?string $code, ?string $name): string
    {
        return match ($code) {
            'credit' => 'Bayar Tempo',
            'qris' => 'QRIS',
            'transfer' => 'Transfer Bank',
            default => $name ?? 'Bayar Tempo',
        };
    }
}
