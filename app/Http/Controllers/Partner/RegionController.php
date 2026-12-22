<?php

namespace App\Http\Controllers\Partner;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class RegionController extends Controller
{
    private const BASE_URL = 'https://wilayah.id/api';

    public function provinces(): JsonResponse
    {
        return response()->json([
            'data' => $this->fetchCached('wilayah:provinces', self::BASE_URL.'/provinces.json'),
        ]);
    }

    public function regencies(string $provinceCode): JsonResponse
    {
        abort_unless(preg_match('/^\d{2}$/', $provinceCode) === 1, 422, 'Kode provinsi tidak valid.');

        return response()->json([
            'data' => $this->fetchCached("wilayah:regencies:{$provinceCode}", self::BASE_URL."/regencies/{$provinceCode}.json"),
        ]);
    }

    public function districts(string $regencyCode): JsonResponse
    {
        abort_unless(preg_match('/^\d{2}\.\d{2}$/', $regencyCode) === 1, 422, 'Kode kota/kabupaten tidak valid.');

        return response()->json([
            'data' => $this->fetchCached("wilayah:districts:{$regencyCode}", self::BASE_URL."/districts/{$regencyCode}.json"),
        ]);
    }

    public function villages(string $districtCode): JsonResponse
    {
        abort_unless(preg_match('/^\d{2}\.\d{2}\.\d{2}$/', $districtCode) === 1, 422, 'Kode kecamatan tidak valid.');

        return response()->json([
            'data' => $this->fetchCached("wilayah:villages:{$districtCode}", self::BASE_URL."/villages/{$districtCode}.json"),
        ]);
    }

    /**
     * @return array<int, array{code: string, name: string}>
     */
    private function fetchCached(string $cacheKey, string $url): array
    {
        return Cache::remember($cacheKey, now()->addDay(), function () use ($url): array {
            try {
                $response = Http::timeout(6)->acceptJson()->get($url);
                if (! $response->successful()) {
                    return [];
                }

                $items = $response->json('data', []);
                if (! is_array($items)) {
                    return [];
                }

                return array_values(array_filter(array_map(
                    static fn (mixed $item): ?array => is_array($item) && isset($item['code'], $item['name'])
                        ? ['code' => (string) $item['code'], 'name' => (string) $item['name']]
                        : null,
                    $items
                )));
            } catch (\Throwable) {
                return [];
            }
        });
    }
}
