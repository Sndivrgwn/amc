<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use App\Support\AuditLogger;
use App\Support\PortalCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    private const ADMIN_ROLE_CODES = [
        'super_admin',
        'owner',
        'finance_admin',
        'product_admin',
        'sales',
        'warehouse_admin',
    ];

    public function editPassword(): Response
    {
        return Inertia::render('admin/password');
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

        AuditLogger::log('AUTH', 'password.change', User::class, $request->user()->id, [], $request);
        AuditLogger::securityEvent('password_changed', 'Password akun admin berhasil diperbarui.', 'info', $request->user(), $request);

        return back()->with('success', 'Password akun berhasil diperbarui.');
    }

    public function users(Request $request): Response
    {
        $view = (string) $request->query('view', 'admins');
        $search = trim((string) $request->query('search', ''));
        $status = (string) $request->query('status', 'Semua');

        $adminRoles = Role::whereIn('code', self::ADMIN_ROLE_CODES)->orderBy('name')->get(['id', 'code', 'name']);
        $adminRoleIds = $adminRoles->pluck('id')->all();

        $query = User::with('role')->latest();

        if ($view === 'customers') {
            $query->where(function ($q) use ($adminRoleIds): void {
                $q->whereNotIn('role_id', $adminRoleIds)->orWhereNull('role_id');
            });
        } else {
            $query->whereIn('role_id', $adminRoleIds);
        }

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(name) LIKE ?', [$needle])
                    ->orWhereRaw('LOWER(COALESCE(full_name, \'\')) LIKE ?', [$needle])
                    ->orWhereRaw('LOWER(email) LIKE ?', [$needle]);
            });
        }

        if ($status !== '' && $status !== 'Semua') {
            $query->where('status', strtolower($status));
        }

        $users = $query->paginate(15)->withQueryString()->through(fn (User $u) => [
            'id' => $u->id,
            'name' => $u->full_name ?: $u->name,
            'email' => $u->email,
            'phone' => $u->phone ?? '',
            'role_id' => $u->role_id,
            'role_code' => $u->role?->code ?? 'partner',
            'role_name' => $u->role?->name ?? 'Partner',
            'status' => ucfirst($u->status),
            'raw_status' => $u->status,
            'last_login_at' => $u->last_login_at?->translatedFormat('d F Y \p\u\k\u\l H.i') ?? '-',
            'created_at' => $u->created_at?->translatedFormat('d F Y \p\u\k\u\l H.i') ?? '-',
            'is_self' => $u->id === $request->user()->id,
        ]);

        return Inertia::render('admin/users', [
            'users' => $users,
            'admin_roles' => $adminRoles,
            'filters' => [
                'view' => $view,
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function storeUser(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:150', 'unique:users,email'],
            'phone' => ['nullable', 'string', 'max:20', 'unique:users,phone'],
            'status' => ['required', 'in:active,inactive'],
            'password' => ['required', 'confirmed', 'min:8'],
            'role_id' => ['required', 'exists:roles,id'],
        ]);

        $user = User::create([
            'role_id' => $validated['role_id'],
            'name' => $validated['name'],
            'full_name' => $validated['name'],
            'username' => strtolower(preg_replace('/[^a-zA-Z0-9]/', '', $validated['name']) ?: 'admin').substr((string) time(), -4),
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?: null,
            'status' => $validated['status'],
            'password' => Hash::make($validated['password']),
            'approved_by' => $request->user()->id,
            'approved_at' => now(),
            'email_verified_at' => now(),
        ]);

        AuditLogger::log('USERS', 'user.create', User::class, $user->id, ['email' => $user->email, 'role_id' => $user->role_id], $request);

        return back()->with('success', "Admin {$user->name} berhasil ditambahkan.");
    }

    public function updateUser(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:150', 'unique:users,email,'.$user->id.',id'],
            'phone' => ['nullable', 'string', 'max:20', 'unique:users,phone,'.$user->id.',id'],
            'status' => ['required', 'in:active,inactive,pending_approval,rejected'],
            'role_id' => ['required', 'exists:roles,id'],
            'password' => ['nullable', 'string', 'min:8'],
        ]);

        $updates = [
            'name' => $validated['name'],
            'full_name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?: null,
            'status' => $validated['status'],
            'role_id' => $validated['role_id'],
        ];

        if (! empty($validated['password'])) {
            $updates['password'] = Hash::make($validated['password']);
        }

        $user->update($updates);
        PortalCache::forgetUser($user->id);

        AuditLogger::log('USERS', 'user.update', User::class, $user->id, ['role_id' => $user->role_id, 'status' => $user->status], $request);

        return back()->with('success', "Data akun {$user->name} berhasil diperbarui.");
    }

    public function promoteUser(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'role_id' => ['required', 'exists:roles,id'],
        ]);

        $role = Role::findOrFail($validated['role_id']);
        $user->update([
            'role_id' => $role->id,
            'status' => 'active',
        ]);
        PortalCache::forgetUser($user->id);

        AuditLogger::log('USERS', 'user.promote', User::class, $user->id, ['new_role' => $role->code], $request);
        AuditLogger::securityEvent('role_changed', "Akun {$user->email} diangkat menjadi {$role->name}.", 'warning', $request->user(), $request);

        return back()->with('success', "{$user->name} sekarang memiliki role {$role->name}.");
    }

    public function destroyUser(Request $request, User $user): RedirectResponse
    {
        if ($user->id === $request->user()->id) {
            return back()->with('error', 'Anda tidak dapat menghapus akun yang sedang digunakan.');
        }

        $email = $user->email;
        $id = $user->id;
        $user->delete();
        PortalCache::forgetUser($id);

        AuditLogger::log('USERS', 'user.delete', User::class, $id, ['email' => $email], $request);

        return back()->with('success', "Akun {$email} berhasil dihapus.");
    }

    public function roles(): Response
    {
        $roles = Role::with('permissions')->withCount('users')->orderBy('id')->get()->map(fn (Role $r) => [
            'id' => $r->id,
            'code' => $r->code,
            'name' => $r->name,
            'users_count' => $r->users_count,
            'permission_ids' => $r->permissions->pluck('id')->all(),
        ])->all();

        $permissions = Permission::orderBy('code')->get(['id', 'code', 'name']);

        return Inertia::render('admin/roles', [
            'roles' => $roles,
            'permissions' => $permissions,
        ]);
    }

    public function syncRolePermissions(Request $request, Role $role): RedirectResponse
    {
        $validated = $request->validate([
            'permission_ids' => ['array'],
            'permission_ids.*' => ['integer', 'exists:permissions,id'],
        ]);

        $role->permissions()->sync($validated['permission_ids'] ?? []);

        AuditLogger::log('USERS', 'role.permissions_update', Role::class, (string) $role->id, ['permission_ids' => $validated['permission_ids'] ?? []], $request);

        return back()->with('success', "Hak akses role {$role->name} berhasil diperbarui.");
    }
}
