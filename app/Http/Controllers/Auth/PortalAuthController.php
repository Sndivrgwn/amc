<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use App\Models\PartnerCredit;
use App\Models\Role;
use App\Models\User;
use App\Support\AuditLogger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PortalAuthController extends Controller
{
    public function showLogin(Request $request): Response|RedirectResponse
    {
        if (Auth::check()) {
            return redirect($this->homeFor(Auth::user()));
        }

        return Inertia::render('auth/login', [
            'status' => $request->session()->get('status'),
        ]);
    }

    public function login(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'identifier' => ['required', 'string'],
            'password' => ['required', 'string'],
        ], [
            'identifier.required' => 'Email, username, atau nomor HP wajib diisi.',
            'password.required' => 'Password wajib diisi.',
        ]);

        $identifier = trim($validated['identifier']);

        $user = User::with('role')
            ->where('email', $identifier)
            ->orWhere('phone', $identifier)
            ->orWhere('username', $identifier)
            ->first();

        if (! $user || ! Hash::check($validated['password'], $user->password)) {
            throw ValidationException::withMessages([
                'identifier' => 'Email / nomor HP atau password tidak sesuai.',
            ]);
        }

        if ($user->status === 'pending_approval') {
            throw ValidationException::withMessages([
                'identifier' => 'Akun Anda masih menunggu persetujuan Admin.',
            ]);
        }

        if ($user->status !== 'active') {
            throw ValidationException::withMessages([
                'identifier' => 'Akun Anda tidak aktif. Silakan hubungi Admin.',
            ]);
        }

        Auth::login($user, true);
        $request->session()->regenerate();
        $user->forceFill(['last_login_at' => now()])->save();

        AuditLogger::log('AUTH', 'auth.login', User::class, $user->id, ['identifier' => $identifier], $request, $user);
        AuditLogger::securityEvent('login_succeeded', 'Login pengguna berhasil.', 'info', $user, $request);

        return redirect()->intended($this->homeFor($user));
    }

    public function showRegister(): Response|RedirectResponse
    {
        if (Auth::check()) {
            return redirect($this->homeFor(Auth::user()));
        }

        return Inertia::render('auth/register');
    }

    public function register(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:150'],
            'username' => ['required', 'string', 'max:50', 'alpha_dash', 'unique:users,username'],
            'email' => ['required', 'email', 'max:150', 'unique:users,email'],
            'business_name' => ['nullable', 'string', 'max:150'],
            'password' => ['required', 'confirmed', Password::min(8)->mixedCase()->numbers()],
        ]);

        DB::transaction(function () use ($validated): void {
            $partnerRole = Role::firstOrCreate(['code' => 'partner'], ['name' => 'Pengguna']);

            $user = User::create([
                'role_id' => $partnerRole->id,
                'name' => $validated['full_name'],
                'full_name' => $validated['full_name'],
                'username' => $validated['username'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'status' => 'pending_approval',
            ]);

            $partner = Partner::create([
                'user_id' => $user->id,
                'business_name' => $validated['business_name'] ?: $validated['full_name'],
                'pic_name' => $validated['full_name'],
                'status' => 'active',
            ]);

            PartnerCredit::create([
                'partner_id' => $partner->id,
                'credit_limit' => 0,
                'used_amount' => 0,
                'reserved_amount' => 0,
                'status' => 'active',
            ]);
        });

        return redirect()
            ->route('login')
            ->with('status', 'Pendaftaran berhasil! Akun Partner Anda menunggu persetujuan Admin sebelum dapat digunakan untuk masuk.');
    }

    public function quickDemoLogin(Request $request, string $portal): RedirectResponse
    {
        $email = match ($portal) {
            'admin' => 'admin@amcbook.store',
            'warehouse' => 'admin@amc.test',
            default => 'riafaturrohmann@gmail.com',
        };
        $user = User::with('role')->where('email', $email)->firstOrFail();

        Auth::login($user, true);
        $request->session()->regenerate();
        $user->forceFill(['last_login_at' => now()])->save();

        AuditLogger::log('AUTH', 'auth.login', User::class, $user->id, ['demo_portal' => $portal], $request, $user);
        AuditLogger::securityEvent('login_succeeded', 'Login pengguna berhasil.', 'info', $user, $request);

        return redirect($this->homeFor($user));
    }

    public function logout(Request $request): RedirectResponse
    {
        $user = $request->user();
        if ($user) {
            AuditLogger::log('AUTH', 'auth.logout', User::class, $user->id, [], $request, $user);
            AuditLogger::securityEvent('logout', 'Pengguna logout dan token aktif dicabut.', 'info', $user, $request);
        }

        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    private function homeFor(User $user): string
    {
        return $user->homePath();
    }
}
