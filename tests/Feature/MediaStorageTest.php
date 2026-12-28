<?php

use App\Support\MediaStorage;
use Illuminate\Http\Client\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;

it('uploads optimized webp images to supabase storage and deletes them by public url', function () {
    Http::preventStrayRequests();

    Config::set('services.supabase.url', 'https://demo-project.supabase.co');
    Config::set('services.supabase.service_role_key', 'sb_secret_valid_test_key_1234567890');
    Config::set('services.supabase.storage_bucket', 'amc-uploads');

    Http::fake([
        'https://demo-project.supabase.co/storage/v1/object/amc-uploads/book-covers/*' => Http::response(['Key' => 'amc-uploads/book-covers/test.webp'], 200),
        'https://demo-project.supabase.co/storage/v1/object/amc-uploads' => Http::response([['name' => 'deleted']], 200),
    ]);

    $file = UploadedFile::fake()->image('cover.png', 2000, 1500);
    $url = MediaStorage::store($file, 'book-covers', maxDimension: 1200, quality: 80);

    expect($url)->toStartWith('https://demo-project.supabase.co/storage/v1/object/public/amc-uploads/book-covers/');
    expect($url)->toEndWith('.webp');

    Http::assertSent(function (Request $request): bool {
        return $request->method() === 'POST'
            && str_starts_with($request->url(), 'https://demo-project.supabase.co/storage/v1/object/amc-uploads/book-covers/')
            && $request->hasHeader('apikey', 'sb_secret_valid_test_key_1234567890')
            && ! $request->hasHeader('Authorization')
            && $request->hasHeader('cache-control', '31536000')
            && str_contains((string) $request->header('Content-Type')[0], 'image/webp');
    });

    MediaStorage::delete($url);

    $expectedObjectPath = ltrim(
        substr($url, strlen('https://demo-project.supabase.co/storage/v1/object/public/amc-uploads/')),
        '/'
    );

    Http::assertSent(function (Request $request) use ($expectedObjectPath): bool {
        return $request->method() === 'DELETE'
            && $request->url() === 'https://demo-project.supabase.co/storage/v1/object/amc-uploads'
            && ($request['prefixes'] ?? null) === [$expectedObjectPath];
    });
});

it('keeps pdf files intact when uploading to supabase storage', function () {
    Http::preventStrayRequests();

    Config::set('services.supabase.url', 'https://demo-project.supabase.co');
    Config::set('services.supabase.service_role_key', 'sb_secret_valid_test_key_1234567890');
    Config::set('services.supabase.storage_bucket', 'amc-uploads');

    Http::fake([
        'https://demo-project.supabase.co/storage/v1/object/amc-uploads/payment-proofs/*' => Http::response(['Key' => 'ok'], 200),
    ]);

    $file = UploadedFile::fake()->create('bukti.pdf', 120, 'application/pdf');
    $url = MediaStorage::store($file, 'payment-proofs');

    expect($url)->toEndWith('.pdf');
});

it('falls back to local public disk when supabase key is a placeholder and deletes local files', function () {
    Storage::fake('public');

    Config::set('services.supabase.url', 'https://demo-project.supabase.co');
    Config::set('services.supabase.service_role_key', 'YOUR_SUPABASE_SERVICE_ROLE_KEY');
    Config::set('services.supabase.storage_bucket', 'amc-uploads');

    expect(MediaStorage::usesSupabase())->toBeFalse();

    $file = UploadedFile::fake()->image('qris.jpg', 600, 600);
    $url = MediaStorage::store($file, 'qris', maxDimension: 900, quality: 85);

    expect($url)->toStartWith('/storage/qris/');

    $relativePath = ltrim(substr($url, strlen('/storage/')), '/');
    Storage::disk('public')->assertExists($relativePath);

    MediaStorage::delete($url);
    Storage::disk('public')->assertMissing($relativePath);
});

it('throws a runtime exception when supabase storage rejects the upload', function () {
    Http::preventStrayRequests();

    Config::set('services.supabase.url', 'https://demo-project.supabase.co');
    Config::set('services.supabase.service_role_key', 'sb_secret_valid_test_key_1234567890');
    Config::set('services.supabase.storage_bucket', 'amc-uploads');

    Http::fake([
        'https://demo-project.supabase.co/storage/v1/object/amc-uploads/*' => Http::response(['error' => 'Unauthorized'], 403),
    ]);

    $file = UploadedFile::fake()->create('doc.pdf', 50, 'application/pdf');

    expect(fn () => MediaStorage::store($file, 'chat-attachments'))
        ->toThrow(RuntimeException::class);
});

it('sends bearer authorization header when using a legacy jwt service_role key', function () {
    Http::preventStrayRequests();

    Config::set('services.supabase.url', 'https://demo-project.supabase.co');
    Config::set('services.supabase.service_role_key', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test.sig');
    Config::set('services.supabase.storage_bucket', 'amc-uploads');

    Http::fake([
        'https://demo-project.supabase.co/storage/v1/object/amc-uploads/chat-attachments/*' => Http::response(['Key' => 'ok'], 200),
    ]);

    $file = UploadedFile::fake()->create('doc.pdf', 50, 'application/pdf');
    MediaStorage::store($file, 'chat-attachments');

    Http::assertSent(function (Request $request): bool {
        return $request->method() === 'POST'
            && $request->hasHeader('apikey', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test.sig')
            && $request->hasHeader('Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test.sig');
    });
});
