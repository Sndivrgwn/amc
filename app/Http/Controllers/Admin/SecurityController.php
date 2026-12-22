<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\SecurityEvent;
use App\Support\AuditLogger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SecurityController extends Controller
{
    public function auditLogs(Request $request): Response
    {
        $module = (string) $request->query('module', 'Semua');
        $search = trim((string) $request->query('search', ''));

        $query = AuditLog::with('user')->latest('created_at');

        if ($module !== '' && $module !== 'Semua') {
            $query->where('module', strtoupper($module));
        }

        if ($search !== '') {
            $needle = '%'.strtolower($search).'%';
            $query->where(function ($q) use ($needle): void {
                $q->whereRaw('LOWER(action) LIKE ?', [$needle])
                    ->orWhereRaw('LOWER(COALESCE(entity_type, \'\')) LIKE ?', [$needle])
                    ->orWhereHas('user', fn ($uq) => $uq->whereRaw('LOWER(name) LIKE ?', [$needle])->orWhereRaw('LOWER(email) LIKE ?', [$needle]));
            });
        }

        $totalCount = (clone $query)->count();
        $logs = $query->paginate(20)->withQueryString()->through(fn (AuditLog $log) => [
            'id' => $log->id,
            'created_at' => $log->created_at?->translatedFormat('d F Y \p\u\k\u\l H.i') ?? '-',
            'admin_name' => $log->user?->full_name ?: ($log->user?->name ?? 'System'),
            'admin_email' => $log->user?->email ?? '-',
            'module' => $log->module,
            'action' => $log->action,
            'entity_type' => $log->entity_type ?? '-',
            'entity_id' => $log->entity_id ?? '-',
            'ip_address' => $log->ip_address ?? '-',
            'user_agent' => $log->user_agent ?? '-',
            'payload' => $log->payload,
        ]);

        return Inertia::render('admin/audit-logs', [
            'total_count' => $totalCount,
            'logs' => $logs,
            'filters' => [
                'module' => $module,
                'search' => $search,
            ],
        ]);
    }

    public function security(Request $request): Response
    {
        $tab = (string) $request->query('tab', 'events');
        $severity = (string) $request->query('severity', 'Semua');

        $query = SecurityEvent::with('user')->latest('created_at');

        if ($tab === 'login') {
            $query->whereIn('event_type', ['login_succeeded', 'login_failed', 'logout']);
        } elseif ($tab === 'reconciliation') {
            $query->where('event_type', 'like', 'reconciliation%');
        }

        if ($severity !== '' && $severity !== 'Semua') {
            $query->where('severity', strtolower($severity));
        }

        $events = $query->paginate(20)->withQueryString()->through(fn (SecurityEvent $e) => [
            'id' => $e->id,
            'created_at' => $e->created_at?->translatedFormat('d F Y \p\u\k\u\l H.i') ?? '-',
            'event_type' => $e->event_type,
            'description' => $e->description,
            'severity' => $e->severity,
            'user_name' => $e->user?->full_name ?: ($e->user?->name ?? 'Guest'),
            'correlation_id' => $e->correlation_id,
            'endpoint' => $e->endpoint ?? '-',
            'ip_address' => $e->ip_address ?? '-',
            'verified' => AuditLogger::verifyEvent($e),
        ]);

        return Inertia::render('admin/security', [
            'events' => $events,
            'filters' => [
                'tab' => $tab,
                'severity' => $severity,
            ],
        ]);
    }

    public function verifyEvent(SecurityEvent $securityEvent): RedirectResponse
    {
        $valid = AuditLogger::verifyEvent($securityEvent);

        return back()->with(
            $valid ? 'success' : 'error',
            $valid
                ? "Integritas event {$securityEvent->correlation_id} TERVERIFIKASI (hash valid)."
                : "Peringatan: Hash integritas event {$securityEvent->correlation_id} tidak cocok!"
        );
    }
}
