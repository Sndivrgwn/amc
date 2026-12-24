<?php

use App\Models\ChatSession;
use App\Models\User;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('chat.session.{sessionId}', function (User $user, string $sessionId): bool {
    if ($user->isSuperAdmin() || $user->isWarehouseStaff()) {
        return true;
    }

    return ChatSession::where('id', $sessionId)
        ->where('user_id', $user->id)
        ->exists();
});

Broadcast::channel('admin.chat.inbox', function (User $user): bool {
    return $user->isSuperAdmin() || $user->isWarehouseStaff();
});

Broadcast::channel('partner.chat.{userId}', function (User $user, string $userId): bool {
    return (string) $user->id === $userId;
});
