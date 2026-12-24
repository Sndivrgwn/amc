<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Concerns\HandlesStaffChat;
use App\Http\Controllers\Controller;

class ChatController extends Controller
{
    use HandlesStaffChat;

    protected function portalBase(): string
    {
        return 'admin';
    }

    protected function inertiaComponent(): string
    {
        return 'admin/chat';
    }
}
