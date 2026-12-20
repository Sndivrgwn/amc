<?php

namespace App\Support;

use App\Models\User;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class PortalCache
{
    private const TTL = 120;

    /**
     * @return array{
     *     role_code: string,
     *     role_name: string,
     *     partner_id: string|null,
     *     business_name: string|null,
     *     partner_status: string|null,
     *     cart_count: int
     * }
     */
    public static function userContext(User $user): array
    {
        return Cache::remember("portal:user_ctx:{$user->id}", self::TTL, function () use ($user): array {
            $row = DB::selectOne(
                "SELECT
                    COALESCE(r.code, 'partner') AS role_code,
                    COALESCE(r.name, 'Pengguna') AS role_name,
                    p.id AS partner_id,
                    p.business_name,
                    p.status AS partner_status,
                    COALESCE((
                        SELECT SUM(ci.qty)
                        FROM carts c
                        JOIN cart_items ci ON ci.cart_id = c.id
                        WHERE c.partner_id = p.id
                    ), 0) AS cart_count
                FROM users u
                LEFT JOIN roles r ON r.id = u.role_id
                LEFT JOIN partners p ON p.user_id = u.id
                WHERE u.id = ?
                LIMIT 1",
                [$user->id]
            );

            return [
                'role_code' => $row?->role_code ?? 'partner',
                'role_name' => $row?->role_name ?? 'Pengguna',
                'partner_id' => $row?->partner_id,
                'business_name' => $row?->business_name,
                'partner_status' => $row?->partner_status,
                'cart_count' => (int) ($row?->cart_count ?? 0),
            ];
        });
    }

    public static function forgetUser(string $userId): void
    {
        Cache::forget("portal:user_ctx:{$userId}");
    }

    public static function version(string $scope): int
    {
        return (int) Cache::get("portal:ver:{$scope}", 1);
    }

    public static function bump(string ...$scopes): void
    {
        foreach ($scopes as $scope) {
            Cache::put("portal:ver:{$scope}", self::version($scope) + 1, 86400);
        }
    }

    /**
     * @template T
     *
     * @param  callable(): T  $callback
     * @return T
     */
    public static function rememberScoped(string $scope, string $key, callable $callback, int $ttl = 60): mixed
    {
        $ver = self::version($scope);

        return Cache::remember("portal:{$scope}:v{$ver}:{$key}", $ttl, $callback);
    }
}
