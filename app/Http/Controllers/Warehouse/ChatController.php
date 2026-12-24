<?php

namespace App\Http\Controllers\Warehouse;

use App\Http\Controllers\Concerns\HandlesStaffChat;
use App\Http\Controllers\Controller;

class ChatController extends Controller
{
    use HandlesStaffChat;

    protected function portalBase(): string
    {
        return 'warehouse';
    }

    protected function inertiaComponent(): string
    {
        return 'warehouse/chat';
    }
}
