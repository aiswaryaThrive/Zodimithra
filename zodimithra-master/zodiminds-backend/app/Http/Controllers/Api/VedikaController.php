<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use App\Services\VedikaLocalizationService;

class VedikaController extends Controller
{
    public function __construct(
        private readonly VedikaLocalizationService $localization
    ) {
    }

    /**
     * Generic Vedika API proxy — forwards any path & HTTP method to the Vedika API.
     * Route pattern: /api/vedika/{path}
     *
     * Supports GET (query params forwarded) and POST (JSON body forwarded).
     * The API key is read from the VEDIKA_API_KEY env variable.
     *
     * Cache TTL: 30 days for all paths — birth dates and astrology inputs are immutable,
     * so the same inputs always produce the same result.
     *
     * Known paths:
     *   kundali-matching  – Kundali compatibility analysis for two persons
     */
    public function proxy(Request $request, string $path)
    {
        $locale = $this->localization->applyLocale($request);

        $apiKey = env('VEDIKA_API_KEY');
        $baseUrl = env('VEDIKA_API_URL', 'https://api.vedika.io/v2/astrology');
        $url = rtrim($baseUrl, '/') . '/' . $path;

        // Build a unique cache key: method + path + all input params/body.
        // ksort ensures the same params in any order always produce the same hash.
        $input = $this->localization->decoratePayload($request, $locale);
        $cacheKey = $this->localization->cacheKey('vedika_response', $request->method(), $path, $input, $locale);

        $cached = Cache::get($cacheKey);
        if ($cached !== null) {
            info("cache hit: {$cacheKey}");
            $cachedBody = is_array($cached) ? ($cached['body'] ?? $cached) : $cached;
            $responseOut = response($cachedBody, 200)
                ->header('Content-Type', 'application/json');

            if (($cached['fallback'] ?? false) === true && $locale !== 'en') {
                $responseOut->header('X-Vedika-Localization-Fallback', 'english');
            }

            return $responseOut;
        }

        info("cache miss: {$cacheKey}");

        $http = Http::withHeaders(array_merge(
            ['x-api-key' => $apiKey],
            $this->localization->decorateHeaders($locale)
        ));

        $response = $request->isMethod('GET')
            ? $http->get($url, $input)
            : $http->post($url, $input);

        if ($response->failed()) {
            Log::error('Vedika API error', [
                'path' => $path,
                'status' => $response->status(),
                'body' => $response->body(),
            ]);
        }

        $localized = $this->localization->localizeJsonBody($response->body(), $locale);

        $fallback = $this->localization->fallbackUsed() && $locale !== 'en';

        if ($response->successful()) {
            $cacheValue = [
                'body' => $localized['body'],
                'fallback' => $fallback,
            ];

            if (str_contains($path, 'kundli-matching') || str_contains($path, 'kundali-matching')) {
                Cache::forever($cacheKey, $cacheValue);
            } elseif (str_contains($path, 'daily')) {
                Cache::put($cacheKey, $cacheValue, now()->endOfDay());
            } elseif (str_contains($path, 'weekly')) {
                Cache::put($cacheKey, $cacheValue, now()->endOfWeek());
            } elseif (str_contains($path, 'yearly')) {
                Cache::put($cacheKey, $cacheValue, now()->endOfYear());
            } else {
                Cache::put($cacheKey, $cacheValue, 1800); // default 30 mins
            }
        }

        $responseOut = response($localized['body'], $response->status())
            ->header('Content-Type', 'application/json');

        if ($fallback) {
            $responseOut->header('X-Vedika-Localization-Fallback', 'english');
        }

        return $responseOut;
    }
}
