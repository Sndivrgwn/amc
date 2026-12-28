<?php

use App\Models\Book;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Partner;
use App\Models\Role;
use App\Models\Stock;
use App\Models\User;
use App\Support\DocumentMetadataExtractor;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Storage;

function createPartnerUserWithProfile(): array
{
    $role = Role::firstOrCreate(
        ['code' => 'partner'],
        ['name' => 'Partner']
    );

    $user = User::factory()->create([
        'full_name' => 'Sandi Partner',
        'email' => 'sandi@tokobuku.test',
        'phone' => '081234567890',
        'role_id' => $role->id,
        'status' => 'active',
    ]);

    $partner = Partner::create([
        'user_id' => $user->id,
        'business_name' => 'Toko Buku Cerdas',
        'business_phone' => '022-777888',
        'pic_name' => 'Sandi Virgiawan',
        'pic_phone' => '081234567890',
        'address' => 'Jl. Merdeka No. 10',
        'city' => 'Bandung',
        'province' => 'Jawa Barat',
        'status' => 'active',
    ]);

    $session = ChatSession::create([
        'user_id' => $user->id,
        'partner_id' => $partner->id,
        'title' => 'Percakapan Baru',
        'handled_by' => 'bot',
        'status' => 'open',
        'started_at' => now(),
    ]);

    return [$user, $partner, $session];
}

function makeFakePdfUploadedFile(string $filename, int $pages = 48, string $title = 'Panduan Cetak Buku', string $mediaBox = '0 0 420 595'): UploadedFile
{
    $pdfContent = "%PDF-1.4\n"
        ."1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n"
        ."2 0 obj << /Type /Pages /Count {$pages} /Kids [] >> endobj\n"
        ."3 0 obj << /Type /Page /MediaBox [{$mediaBox}] >> endobj\n"
        ."4 0 obj << /Title ({$title}) >> endobj\n"
        ."%%EOF\n";

    $tmp = tempnam(sys_get_temp_dir(), 'amcpdf');
    file_put_contents($tmp, $pdfContent);

    return new UploadedFile($tmp, $filename, 'application/pdf', null, true);
}

it('extracts title, page count, and paper size from pdf files', function () {
    $file = makeFakePdfUploadedFile('naskah_matematika.pdf', 124, 'Modul Matematika SMA', '0 0 595 842');

    $meta = DocumentMetadataExtractor::extract($file);

    expect($meta['title'])->toBe('Modul Matematika SMA');
    expect($meta['page_count'])->toBe(124);
    expect($meta['paper_size'])->toBe('A4');
    expect($meta['is_printable_document'])->toBeTrue();
});

it('checks database when partner asks to order a book and autofills order form if found', function () {
    Config::set('services.gemini.api_key', '');
    [$user, $partner, $session] = createPartnerUserWithProfile();

    $book = Book::create([
        'title' => 'Fisika Dasar Modern',
        'sku' => 'BK-FIS-01',
        'price' => 85000,
        'cover_type' => 'hardcover',
        'page_count' => 210,
        'status' => 'active',
    ]);
    Stock::create([
        'book_id' => $book->id,
        'total_qty' => 50,
        'available_qty' => 50,
        'reserved_qty' => 0,
    ]);

    $response = $this->actingAs($user)
        ->postJson("/partner/chat/sessions/{$session->id}/messages", [
            'message_text' => 'Halo kak, saya mau pesan buku Fisika Dasar Modern',
        ]);

    $response->assertCreated();
    $cards = $response->json('ai_message.cards');

    expect(collect($cards)->pluck('type')->all())->toContain('books', 'order_form');

    $formCard = collect($cards)->firstWhere('type', 'order_form');
    expect($formCard['mode'])->toBe('catalog');
    expect($formCard['defaults']['business_name'])->toBe('Toko Buku Cerdas');
    expect($formCard['defaults']['pic_name'])->toBe('Sandi Virgiawan');
    expect($formCard['defaults']['title'])->toBe('Fisika Dasar Modern');
    expect($formCard['defaults']['page_count'])->toBe(210);
    expect($formCard['defaults']['cover_type'])->toBe('Hardcover');
});

it('informs partner when requested book is not in database and offers custom file upload', function () {
    Config::set('services.gemini.api_key', '');
    [$user, $partner, $session] = createPartnerUserWithProfile();

    $response = $this->actingAs($user)
        ->postJson("/partner/chat/sessions/{$session->id}/messages", [
            'message_text' => 'Mau pesan buku Astronomi Quantum',
        ]);

    $response->assertCreated();
    $aiText = (string) $response->json('ai_message.text');
    $cards = $response->json('ai_message.cards');

    expect($aiText)->toContain('belum tersedia');
    expect($cards)->toBe([]);
});

it('autofills order form with pdf metadata and partner profile when partner uploads a file directly', function () {
    Config::set('services.gemini.api_key', '');
    Config::set('services.supabase.service_role_key', 'YOUR_SUPABASE_SERVICE_ROLE_KEY');
    Storage::fake('public');

    [$user, $partner, $session] = createPartnerUserWithProfile();
    $pdf = makeFakePdfUploadedFile('modul_biologi.pdf', 88, 'Modul Biologi Kelas X', '0 0 420 595');

    $response = $this->actingAs($user)
        ->post("/partner/chat/sessions/{$session->id}/messages", [
            'message_text' => 'Mau cetak custom file ini kak',
            'attachment' => $pdf,
        ], ['Accept' => 'application/json']);

    $response->assertCreated();
    $cards = $response->json('ai_message.cards');
    $formCard = collect($cards)->firstWhere('type', 'order_form');

    expect($formCard)->not->toBeNull();
    expect($formCard['mode'])->toBe('custom');
    expect($formCard['detected_from_file']['title'])->toBeTrue();
    expect($formCard['detected_from_file']['page_count'])->toBeTrue();
    expect($formCard['detected_from_file']['paper_size'])->toBeTrue();
    expect($formCard['defaults']['business_name'])->toBe('Toko Buku Cerdas');
    expect($formCard['defaults']['title'])->toBe('Modul Biologi Kelas X');
    expect($formCard['defaults']['page_count'])->toBe(88);
    expect($formCard['defaults']['paper_size'])->toBe('A5');
    expect($formCard['defaults']['attachment_name'])->toBe('modul_biologi.pdf');
});

it('submits paginated order form, marks original form submitted, creates summary card, and hands off to admin', function () {
    Config::set('services.gemini.api_key', '');
    [$user, $partner, $session] = createPartnerUserWithProfile();

    $botMessage = ChatMessage::create([
        'session_id' => $session->id,
        'sender_type' => 'bot',
        'message_text' => 'Silakan isi form berikut.',
        'metadata' => [
            'cards' => [
                [
                    'type' => 'order_form',
                    'form_id' => 'ordform-test123',
                    'mode' => 'custom',
                    'submitted' => false,
                ],
            ],
        ],
        'is_read' => true,
    ]);

    $response = $this->actingAs($user)
        ->postJson("/partner/chat/sessions/{$session->id}/order-request", [
            'form_id' => 'ordform-test123',
            'mode' => 'custom',
            'business_name' => 'Toko Buku Cerdas',
            'pic_name' => 'Sandi Virgiawan',
            'phone' => '081234567890',
            'email' => 'sandi@tokobuku.test',
            'address' => 'Jl. Merdeka No. 10',
            'city' => 'Bandung',
            'province' => 'Jawa Barat',
            'title' => 'Modul Biologi Kelas X',
            'paper_size' => 'B5',
            'cover_type' => 'Softcover',
            'paper_type' => 'Bookpaper 72 gsm',
            'color_mode' => 'Full Color',
            'binding_type' => 'Spiral',
            'page_count' => 88,
            'quantity' => 50,
            'notes' => 'Laminasi doff',
        ]);

    $response->assertCreated();
    expect($response->json('message.cards.0.type'))->toBe('order_summary');
    expect($response->json('message.cards.0.paper_size'))->toBe('B5');
    expect($response->json('message.cards.0.binding_type'))->toBe('Spiral');
    expect($response->json('session_meta.mode'))->toBe('admin');

    $botMessage->refresh();
    expect($botMessage->metadata['cards'][0]['submitted'])->toBeTrue();

    $session->refresh();
    expect($session->handled_by)->toBe('human');
    expect($session->ai_summary)->toContain('Modul Biologi Kelas X');
});
