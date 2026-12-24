<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentMethod;
use App\Support\AuditLogger;
use App\Support\MediaStorage;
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
            'qr_image' => ['required', 'image', 'mimes:png,jpg,jpeg,webp', 'max:4096'],
        ], [
            'qr_image.required' => 'Pilih file gambar QRIS terlebih dahulu.',
            'qr_image.mimes' => 'Format gambar QRIS harus PNG, JPG, atau WebP.',
            'qr_image.max' => 'Ukuran gambar QRIS maksimal 4 MB.',
        ]);

        $previousUrl = PaymentMethod::where('code', 'qris')->value('qr_image_url');
        $url = MediaStorage::store($request->file('qr_image'), 'qris', maxDimension: 900, quality: 85);

        $qris = PaymentMethod::updateOrCreate(
            ['code' => 'qris'],
            [
                'name' => 'QRIS Toko Buku',
                'qr_image_url' => $url,
                'is_active' => true,
            ]
        );

        if (is_string($previousUrl) && $previousUrl !== '' && $previousUrl !== $url) {
            MediaStorage::delete($previousUrl);
        }

        AuditLogger::log('FINANCE', 'qris.update', PaymentMethod::class, (string) $qris->id, ['qr_image_url' => $url], $request);

        return back()->with('success', 'Gambar QRIS toko berhasil disimpan.');
    }
}
