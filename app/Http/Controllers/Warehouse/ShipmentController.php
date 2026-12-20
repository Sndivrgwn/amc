<?php

namespace App\Http\Controllers\Warehouse;

use App\Http\Controllers\Controller;
use App\Models\Shipment;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ShipmentController extends Controller
{
    public function index(Request $request): Response
    {
        $shipments = PortalCache::rememberScoped('warehouse', 'shipments', function (): array {
            return Shipment::with(['order.partner', 'order.items'])
                ->latest('created_at')
                ->get()
                ->map(fn (Shipment $s) => [
                    'id' => $s->id,
                    'order_number' => $s->order?->order_number ?? '-',
                    'partner' => $s->order?->partner?->pic_name ?: ($s->order?->partner?->business_name ?? '-'),
                    'sender_name' => $s->sender_name,
                    'sender_store' => $s->sender_store ?: '-',
                    'recipient_name' => $s->recipient_name,
                    'recipient_phone' => $s->recipient_phone ?: '-',
                    'recipient_address' => $s->recipient_address,
                    'order_date' => $s->order?->created_at?->translatedFormat('d M Y, H.i') ?? '-',
                    'order_date_short' => $s->order?->created_at?->format('d/m/Y H:i') ?? '-',
                    'source' => match ($s->source) {
                        'auto' => 'Resi otomatis',
                        'partner_upload' => 'Resi unggahan partner',
                        'partner_address' => 'Alamat usaha partner',
                        default => $s->source,
                    },
                    'is_printed' => $s->is_printed,
                    'items' => $s->order?->items->map(fn ($it) => [
                        'title' => $it->title_snapshot,
                        'qty' => $it->qty,
                    ])->all() ?? [],
                ])->all();
        });

        return Inertia::render('warehouse/cetak-resi', [
            'shipments' => $shipments,
        ]);
    }

    public function markPrinted(Request $request, Shipment $shipment): RedirectResponse
    {
        $shipment->update([
            'is_printed' => true,
            'printed_at' => now(),
            'printed_by' => $request->user()->id,
        ]);

        PortalCache::bump('warehouse');

        return back()->with('success', 'Resi ditandai sudah dicetak dan dipindahkan ke Histori.');
    }
}
