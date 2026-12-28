<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;
use Throwable;

class MediaStorage
{
    /**
     * Store an uploaded file to Supabase Storage (when configured) or the local public disk.
     * Raster images (JPEG, PNG, WebP) are automatically resized and compressed to WebP via GD
     * to minimize storage usage and bandwidth.
     */
    public static function store(
        UploadedFile $file,
        string $directory,
        int $maxDimension = 1600,
        int $quality = 80,
    ): string {
        [$contents, $mimeType, $extension] = self::preparePayload($file, $maxDimension, $quality);

        $dir = trim($directory, '/');
        $filename = strtolower(Str::ulid()->toBase32()).'.'.$extension;
        $objectPath = $dir !== '' ? "{$dir}/{$filename}" : $filename;

        if (self::usesSupabase()) {
            return self::uploadToSupabase($objectPath, $contents, $mimeType);
        }

        $stored = Storage::disk('public')->put($objectPath, $contents);
        if (! $stored) {
            throw new RuntimeException('Gagal menyimpan file ke storage lokal.');
        }

        return '/storage/'.$objectPath;
    }

    /**
     * Delete a previously stored file URL from Supabase Storage or the local public disk.
     * Silently ignores null, empty, or external URLs.
     */
    public static function delete(?string $url): void
    {
        if (! is_string($url) || trim($url) === '') {
            return;
        }

        $url = trim($url);

        if (self::usesSupabase()) {
            $prefix = self::supabasePublicPrefix();
            if ($prefix !== '' && str_starts_with($url, $prefix)) {
                $objectPath = ltrim(substr($url, strlen($prefix)), '/');
                if ($objectPath !== '') {
                    self::deleteFromSupabase($objectPath);
                }

                return;
            }
        }

        $relativePath = self::extractLocalPublicPath($url);
        if ($relativePath !== null) {
            try {
                Storage::disk('public')->delete($relativePath);
            } catch (Throwable $e) {
                Log::warning('Failed to delete local media file.', [
                    'path' => $relativePath,
                    'error' => $e->getMessage(),
                ]);
            }
        }
    }

    public static function usesSupabase(): bool
    {
        $url = self::supabaseUrl();
        $key = self::supabaseServiceRoleKey();
        $bucket = self::supabaseBucket();

        if ($url === '' || $key === '' || $bucket === '') {
            return false;
        }

        if (str_starts_with($key, 'YOUR_') || str_contains($url, 'YOUR_SUPABASE')) {
            return false;
        }

        return true;
    }

    /**
     * Prepare binary payload, MIME type, and file extension.
     * Optimizes raster images to resized WebP when PHP GD is available.
     *
     * @return array{0: string, 1: string, 2: string}
     */
    private static function preparePayload(UploadedFile $file, int $maxDimension, int $quality): array
    {
        $rawContents = file_get_contents($file->getRealPath());
        if ($rawContents === false) {
            throw new RuntimeException('Gagal membaca file yang diunggah.');
        }

        $mimeType = (string) ($file->getMimeType() ?: $file->getClientMimeType() ?: 'application/octet-stream');
        $originalExt = strtolower($file->getClientOriginalExtension() ?: $file->extension() ?: 'bin');

        if (! self::shouldOptimizeImage($mimeType)) {
            return [$rawContents, $mimeType, $originalExt];
        }

        $optimized = self::optimizeToWebp($rawContents, $mimeType, $maxDimension, $quality);
        if ($optimized !== null) {
            return [$optimized, 'image/webp', 'webp'];
        }

        return [$rawContents, $mimeType, $originalExt];
    }

    private static function shouldOptimizeImage(string $mimeType): bool
    {
        if (! extension_loaded('gd') || ! function_exists('imagewebp')) {
            return false;
        }

        return in_array($mimeType, ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'], true);
    }

    private static function optimizeToWebp(
        string $rawContents,
        string $mimeType,
        int $maxDimension,
        int $quality,
    ): ?string {
        $source = @imagecreatefromstring($rawContents);
        if ($source === false) {
            return null;
        }

        try {
            $width = imagesx($source);
            $height = imagesy($source);

            $resized = false;
            $targetWidth = $width;
            $targetHeight = $height;

            if ($maxDimension > 0 && ($width > $maxDimension || $height > $maxDimension)) {
                $ratio = min($maxDimension / $width, $maxDimension / $height);
                $targetWidth = max(1, (int) round($width * $ratio));
                $targetHeight = max(1, (int) round($height * $ratio));
                $resized = true;
            }

            if ($resized) {
                $canvas = imagecreatetruecolor($targetWidth, $targetHeight);
                if ($canvas === false) {
                    return null;
                }

                imagealphablending($canvas, false);
                imagesavealpha($canvas, true);
                $transparent = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
                if ($transparent !== false) {
                    imagefilledrectangle($canvas, 0, 0, $targetWidth, $targetHeight, $transparent);
                }

                imagecopyresampled($canvas, $source, 0, 0, 0, 0, $targetWidth, $targetHeight, $width, $height);
                imagedestroy($source);
                $source = $canvas;
            } else {
                if (function_exists('imagepalettetotruecolor')) {
                    imagepalettetotruecolor($source);
                }
                imagealphablending($source, true);
                imagesavealpha($source, true);
            }

            ob_start();
            $encoded = imagewebp($source, null, max(40, min(95, $quality)));
            $webpContents = ob_get_clean();

            if (! $encoded || ! is_string($webpContents) || $webpContents === '') {
                return null;
            }

            // Keep original if image wasn't resized, was already WebP, and re-encoding grew the file
            if (! $resized && $mimeType === 'image/webp' && strlen($webpContents) >= strlen($rawContents)) {
                return null;
            }

            return $webpContents;
        } finally {
            imagedestroy($source);
        }
    }

    private static function uploadToSupabase(string $objectPath, string $contents, string $mimeType): string
    {
        $baseUrl = self::supabaseUrl();
        $key = self::supabaseServiceRoleKey();
        $bucket = self::supabaseBucket();

        $endpoint = "{$baseUrl}/storage/v1/object/{$bucket}/{$objectPath}";

        $response = Http::connectTimeout(5)
            ->timeout(20)
            ->withHeaders([
                ...self::supabaseAuthHeaders($key),
                'x-upsert' => 'true',
                'cache-control' => '31536000',
            ])
            ->withBody($contents, $mimeType)
            ->post($endpoint);

        if (! $response->successful()) {
            Log::error('Supabase Storage upload failed.', [
                'status' => $response->status(),
                'path' => $objectPath,
                'body' => $response->body(),
            ]);

            throw new RuntimeException('Gagal mengunggah file ke storage. Silakan coba lagi.');
        }

        return self::supabasePublicPrefix().$objectPath;
    }

    private static function deleteFromSupabase(string $objectPath): void
    {
        $baseUrl = self::supabaseUrl();
        $key = self::supabaseServiceRoleKey();
        $bucket = self::supabaseBucket();

        try {
            $response = Http::connectTimeout(5)
                ->timeout(10)
                ->withHeaders(self::supabaseAuthHeaders($key))
                ->delete("{$baseUrl}/storage/v1/object/{$bucket}", [
                    'prefixes' => [$objectPath],
                ]);

            if (! $response->successful()) {
                Log::warning('Supabase Storage delete returned non-2xx.', [
                    'status' => $response->status(),
                    'path' => $objectPath,
                    'body' => $response->body(),
                ]);
            }
        } catch (Throwable $e) {
            Log::warning('Supabase Storage delete request failed.', [
                'path' => $objectPath,
                'error' => $e->getMessage(),
            ]);
        }
    }

    private static function extractLocalPublicPath(string $url): ?string
    {
        if (str_starts_with($url, '/storage/')) {
            return ltrim(substr($url, strlen('/storage/')), '/');
        }

        $publicDiskUrl = rtrim((string) config('filesystems.disks.public.url', ''), '/').'/';
        if ($publicDiskUrl !== '/' && str_starts_with($url, $publicDiskUrl)) {
            return ltrim(substr($url, strlen($publicDiskUrl)), '/');
        }

        return null;
    }

    /**
     * Build authentication headers for Supabase Storage requests.
     * New opaque `sb_secret_*` keys are not JWTs and must only be sent in `apikey`,
     * whereas legacy JWT `service_role` keys also require `Authorization: Bearer`.
     *
     * @return array<string, string>
     */
    private static function supabaseAuthHeaders(string $key): array
    {
        $headers = [
            'apikey' => $key,
        ];

        if (! str_starts_with($key, 'sb_secret_')) {
            $headers['Authorization'] = 'Bearer '.$key;
        }

        return $headers;
    }

    private static function supabaseUrl(): string
    {
        return rtrim((string) config('services.supabase.url', ''), '/');
    }

    private static function supabaseServiceRoleKey(): string
    {
        return trim((string) config('services.supabase.service_role_key', ''));
    }

    private static function supabaseBucket(): string
    {
        return trim((string) config('services.supabase.storage_bucket', 'amc-uploads'));
    }

    private static function supabasePublicPrefix(): string
    {
        $baseUrl = self::supabaseUrl();
        $bucket = self::supabaseBucket();

        if ($baseUrl === '' || $bucket === '') {
            return '';
        }

        return "{$baseUrl}/storage/v1/object/public/{$bucket}/";
    }
}
