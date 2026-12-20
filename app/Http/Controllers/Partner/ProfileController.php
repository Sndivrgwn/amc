<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function show(Request $request): Response
    {
        $user = $request->user();
        $partner = Partner::firstOrCreate(
            ['user_id' => $user->id],
            ['business_name' => $user->name, 'status' => 'active']
        );

        return Inertia::render('partner/profil', [
            'account' => [
                'full_name' => $user->full_name ?: $user->name,
                'phone' => $user->phone ?? '',
                'email' => $user->email,
            ],
            'business' => [
                'business_name' => $partner->business_name,
                'business_phone' => $partner->business_phone ?? '',
                'pic_name' => $partner->pic_name ?? '',
                'pic_phone' => $partner->pic_phone ?? '',
                'city' => $partner->city ?? '',
                'province' => $partner->province ?? '',
                'address' => $partner->address ?? '',
                'notes' => $partner->notes ?? '',
                'status' => $partner->status === 'active' ? 'Partner Aktif' : ucfirst($partner->status),
            ],
        ]);
    }

    public function updateAccount(Request $request): RedirectResponse
    {
        $user = $request->user();
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:150'],
            'phone' => ['nullable', 'string', 'max:20', 'unique:users,phone,'.$user->id.',id'],
        ]);

        $user->update([
            'name' => $validated['full_name'],
            'full_name' => $validated['full_name'],
            'phone' => $validated['phone'] ?: null,
        ]);

        PortalCache::forgetUser($user->id);
        PortalCache::bump("partner:{$user->id}");

        return back()->with('success', 'Profil akun berhasil diperbarui.');
    }

    public function updateBusiness(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'business_name' => ['required', 'string', 'max:150'],
            'business_phone' => ['nullable', 'string', 'max:20'],
            'pic_name' => ['nullable', 'string', 'max:150'],
            'pic_phone' => ['nullable', 'string', 'max:20'],
            'city' => ['nullable', 'string', 'max:100'],
            'province' => ['nullable', 'string', 'max:100'],
            'address' => ['nullable', 'string', 'max:1000'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $partner = Partner::firstOrCreate(
            ['user_id' => $request->user()->id],
            ['business_name' => $validated['business_name'], 'status' => 'active']
        );

        $partner->update($validated);
        PortalCache::forgetUser($request->user()->id);
        PortalCache::bump("partner:{$request->user()->id}");

        return back()->with('success', 'Data usaha berhasil diperbarui.');
    }

    public function updatePassword(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'confirmed', Password::min(8)->mixedCase()->numbers()],
        ]);

        $request->user()->update([
            'password' => Hash::make($validated['password']),
            'password_changed_at' => now(),
        ]);

        return back()->with('success', 'Password akun berhasil diperbarui.');
    }
}
