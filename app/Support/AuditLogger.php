<?php

namespace App\Support;

use App\Models\AuditLog;
use App\Models\SecurityEvent;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AuditLogger
{
    /**
     * @param  array<string, mixed>  $payload
     */
    public static function log(
        string $module,
        string $action,
        ?string $entityType = null,
        ?string $entityId = null,
        array $payload = [],
        ?Request $request = null,
        ?User $actor = null
    ): void {
        try {
            $req = $request ?? request();
            $user = $actor ?? $req?->user();

            AuditLog::create([
                'user_id' => $user?->id,
                'module' => strtoupper($module),
                'action' => $action,
                'entity_type' => $entityType,
                'entity_id' => $entityId,
                'ip_address' => $req?->ip(),
                'user_agent' => $req?->userAgent(),
                'payload' => $payload !== [] ? $payload : null,
                'created_at' => now(),
            ]);
        } catch (\Throwable) {
            // Never break business flow if audit logging fails
        }
    }

    public static function securityEvent(
        string $eventType,
        string $description,
        string $severity = 'info',
        ?User $user = null,
        ?Request $request = null
    ): void {
        try {
            $req = $request ?? request();
            $actor = $user ?? $req?->user();
            $correlationId = (string) Str::uuid();
            $endpoint = $req ? strtoupper($req->method()).' /'.ltrim($req->path(), '/') : 'SYSTEM';
            $hash = self::computeHash($eventType, $description, $severity, $actor?->id, $correlationId, $endpoint);

            SecurityEvent::create([
                'event_type' => $eventType,
                'description' => $description,
                'severity' => $severity,
                'user_id' => $actor?->id,
                'correlation_id' => $correlationId,
                'endpoint' => $endpoint,
                'ip_address' => $req?->ip(),
                'user_agent' => $req?->userAgent(),
                'integrity_hash' => $hash,
                'created_at' => now(),
            ]);
        } catch (\Throwable) {
            // Never break business flow if security event logging fails
        }
    }

    public static function computeHash(
        string $eventType,
        string $description,
        string $severity,
        ?string $userId,
        string $correlationId,
        ?string $endpoint
    ): string {
        return hash(
            'sha256',
            implode('|', [
                $eventType,
                $description,
                $severity,
                $userId ?? 'guest',
                $correlationId,
                $endpoint ?? '',
                config('app.key', 'amc-key'),
            ])
        );
    }

    public static function verifyEvent(SecurityEvent $event): bool
    {
        $expected = self::computeHash(
            $event->event_type,
            $event->description,
            $event->severity,
            $event->user_id,
            $event->correlation_id,
            $event->endpoint
        );

        return hash_equals($expected, $event->integrity_hash);
    }
}
