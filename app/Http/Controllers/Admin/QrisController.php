<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentMethod;
use App\Support\AuditLogger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QrisController extends Controller
{
    public function show(): Response
    {
        $qris = PaymentMethod::where('code', 'qris')->first();

        return Inertia::render('admin/qris', [
            'qris' => [
                'id' => $qris?->id,
                'name' => $qris?->name ?? 'QRIS Toko Buku',
                'qr_image_url' => $qris?->qr_image_url,
                'updated_at' => $qris?->updated_at?->translatedFormat('d F Y H.i'),
            ],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'qr_image' => ['required', 'image', 'mimes:png,jpg,jpeg', 'max:5120'],
        ], [
            'qr_image.required' => 'Pilih file gambar QRIS terlebih dahulu.',
            'qr_image.mimes' => 'Format gambar QRIS harus PNG atau JPG.',
            'qr_image.max' => 'Ukuran gambar QRIS maksimal 5 MB.',
        ]);

        $url = '/storage/'.$request->file('qr_image')->store('qris', 'public');

        $qris = PaymentMethod::updateOrCreate(
            ['code' => 'qris'],
            [
                'name' => 'QRIS Toko Buku',
                'qr_image_url' => $url,
                'is_active' => true,
            ]
        );

        AuditLogger::log('FINANCE', 'qris.update', PaymentMethod::class, (string) $qris->id, ['qr_image_url' => $url], $request);

        return back()->with('success', 'Gambar QRIS toko berhasil disimpan.');
    }
}
