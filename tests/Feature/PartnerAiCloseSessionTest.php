<?php

use App\Models\ChatSession;
use App\Models\Partner;
use App\Models\User;
use Database\Seeders\DummyDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->seed(DummyDataSeeder::class);
});

it('allows the ai assistant to close a partner chat session when requested via gemini json', function () {
    Http::preventStrayRequests();
    Config::set('services.gemini.api_key', 'test-gemini-key');
    Config::set('services.gemini.model', 'gemini-3.5-flash-lite');

    Http::fake([
        'https://generativelanguage.googleapis.com/*' => Http::response([
            'candidates' => [
                [
                    'content' => [
                        'parts' => [
                            [
                                'text' => json_encode([
                                    'reply' => 'Baik, sesi chat ini sudah saya tutup. Terima kasih!',
                                    'suggest_admin_handoff' => false,
                                    'close_session' => true,
                                    'widgets' => [],
                                    'order_numbers' => [],
                                    'book_skus' => [],
                                    'action_keys' => [],
                                ]),
                            ],
                        ],
                    ],
                ],
            ],
        ], 200),
    ]);

    $user = User::where('email', 'riafaturrohmann@gmail.com')->firstOrFail();
    $partner = Partner::where('user_id', $user->id)->first();

    $session = ChatSession::create([
        'user_id' => $user->id,
        'partner_id' => $partner?->id,
        'title' => 'Tanya Pesanan',
        'handled_by' => 'bot',
        'status' => 'open',
        'started_at' => now(),
    ]);

    $response = $this->actingAs($user)->postJson("/partner/chat/sessions/{$session->id}/messages", [
        'message_text' => 'Oke terima kasih, tolong selesaikan chat ini ya.',
    ]);

    $response->assertCreated()
        ->assertJsonPath('session_meta.status', 'closed')
        ->assertJsonPath('ai_message.text', 'Baik, sesi chat ini sudah saya tutup. Terima kasih!')
        ->assertJsonPath('system_message.sender', 'system');

    $session->refresh();
    expect($session->status)->toBe('closed');
    expect($session->ended_at)->not->toBeNull();

    // Subsequent message should be rejected because session is closed
    $this->actingAs($user)
        ->postJson("/partner/chat/sessions/{$session->id}/messages", [
            'message_text' => 'Halo lagi',
        ])
        ->assertStatus(422);
});

it('keeps the chat session open when the ai assistant replies normally', function () {
    Http::preventStrayRequests();
    Config::set('services.gemini.api_key', 'test-gemini-key');

    Http::fake([
        'https://generativelanguage.googleapis.com/*' => Http::response([
            'candidates' => [
                [
                    'content' => [
                        'parts' => [
                            [
                                'text' => json_encode([
                                    'reply' => 'Berikut status pesanan Anda terbaru.',
                                    'suggest_admin_handoff' => false,
                                    'close_session' => false,
                                    'widgets' => ['orders'],
                                    'order_numbers' => [],
                                    'book_skus' => [],
                                    'action_keys' => [],
                                ]),
                            ],
                        ],
                    ],
                ],
            ],
        ], 200),
    ]);

    $user = User::where('email', 'riafaturrohmann@gmail.com')->firstOrFail();
    $partner = Partner::where('user_id', $user->id)->first();

    $session = ChatSession::create([
        'user_id' => $user->id,
        'partner_id' => $partner?->id,
        'title' => 'Cek Pesanan',
        'handled_by' => 'bot',
        'status' => 'open',
        'started_at' => now(),
    ]);

    $this->actingAs($user)
        ->postJson("/partner/chat/sessions/{$session->id}/messages", [
            'message_text' => 'Cek status pesanan saya dong',
        ])
        ->assertCreated()
        ->assertJsonPath('session_meta.status', 'active')
        ->assertJsonPath('system_message', null);

    expect($session->fresh()->status)->toBe('open');
});

it('closes the chat session in fallback mode when partner asks to end chat without gemini key', function () {
    Config::set('services.gemini.api_key', '');

    $user = User::where('email', 'riafaturrohmann@gmail.com')->firstOrFail();
    $partner = Partner::where('user_id', $user->id)->first();

    $session = ChatSession::create([
        'user_id' => $user->id,
        'partner_id' => $partner?->id,
        'title' => 'Fallback Close',
        'handled_by' => 'bot',
        'status' => 'open',
        'started_at' => now(),
    ]);

    $this->actingAs($user)
        ->postJson("/partner/chat/sessions/{$session->id}/messages", [
            'message_text' => 'Tolong hentikan sesi ini sekarang',
        ])
        ->assertCreated()
        ->assertJsonPath('session_meta.status', 'closed');

    expect($session->fresh()->status)->toBe('closed');
});
