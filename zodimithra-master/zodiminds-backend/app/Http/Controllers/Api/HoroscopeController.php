<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use App\Services\VedikaLocalizationService;

class HoroscopeController extends Controller
{
    private const VEDIKA_BASE_URL = 'https://api.vedika.io/v2/astrology/prediction';

    public function __construct(
        private readonly VedikaLocalizationService $localization
    ) {
    }

    /**
     * Proxy daily horoscope from Vedika API
     * GET /horoscope/daily?sign=aries
     */
    public function daily(Request $request)
    {
        return $this->vedikaRequest('daily', $request);
    }

    /**
     * Proxy weekly horoscope from Vedika API
     * GET /horoscope/weekly?sign=aries
     */
    public function weekly(Request $request)
    {
        return $this->vedikaRequest('weekly', $request);
    }

    /**
     * Proxy yearly horoscope from Vedika API
     * GET /horoscope/yearly?sign=aries
     */
    public function yearly(Request $request)
    {
        return $this->vedikaRequest('yearly', $request);
    }

    /**
     * Proxy monthly horoscope from Vedika API (for backward compatibility)
     * GET /horoscope/monthly?sign=aries
     */
    public function monthly(Request $request)
    {
        return $this->vedikaRequest('yearly', $request); // yearly is the closest match
    }

    /**
     * Generic Vedika horoscope proxy method
     * Forwards request to Vedika prediction API
     */
    private function vedikaRequest(string $period, Request $request)
    {
        try {
            $sign = $request->query('sign');

            if (!$sign) {
                return response()->json([
                    'error' => 'Zodiac sign (sign parameter) is required',
                ], 400);
            }

            $locale = $this->localization->applyLocale($request);

            // Build cache key from period, sign, and optional birth details
            $cachePayload = $this->localization->decoratePayload($request, $locale);
            $cachePayload['sign'] = strtolower($sign);
            $cacheKey = $this->localization->cacheKey('vedika_horoscope', 'GET', $period . ':' . $sign, $cachePayload, $locale);

            if (Cache::has($cacheKey)) {
                $cached = Cache::get($cacheKey);
                $cachedBody = is_array($cached) ? ($cached['body'] ?? $cached) : $cached;
                $responseOut = response()->json($cachedBody, 200)
                    ->header('Content-Type', 'application/json');

                if (($cached['fallback'] ?? false) === true && $locale !== 'en') {
                    $responseOut->header('X-Vedika-Localization-Fallback', 'english');
                }

                return $responseOut;
            }

            $url = self::VEDIKA_BASE_URL . '/' . $period;
            $apiKey = env('VEDIKA_API_KEY');

            // Build request payload with rashi parameter and optional birth details
            $payload = ['rashi' => strtolower($sign)];

            // Optionally include birth details if provided
            if ($request->has(['date', 'time', 'latitude', 'longitude', 'timezone'])) {
                $payload = array_merge($payload, [
                    'date' => $request->query('date'),
                    'time' => $request->query('time'),
                    'latitude' => $request->query('latitude'),
                    'longitude' => $request->query('longitude'),
                    'timezone' => $request->query('timezone'),
                ]);
            }

            $payload = array_merge($payload, [
                'lang' => $locale,
                'language' => $locale,
            ]);

            $response = Http::withHeaders(array_merge(
                ['x-api-key' => $apiKey],
                $this->localization->decorateHeaders($locale)
            ))->post($url, $payload);

            if ($response->failed()) {
                Log::error('Vedika horoscope API error', [
                    'period' => $period,
                    'sign' => $sign,
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);

                return response()->json([
                    'error' => 'Failed to fetch horoscope from Vedika API',
                ], $response->status() ?: 502);
            }

            // Cache based on period
            $ttlSeconds = $this->resolveCacheTtl($period);
            $localized = $this->localization->localizeJsonBody($response->body(), $locale);
            $responseBody = $localized['parsed_json'] ? json_decode($localized['body'], true) : $response->json();
            $fallback = $this->localization->fallbackUsed() && $locale !== 'en';
            Cache::put($cacheKey, [
                'body' => $responseBody,
                'fallback' => $fallback,
            ], $ttlSeconds);

            $responseOut = response()->json($responseBody, 200)
                ->header('Content-Type', 'application/json');

            if ($fallback) {
                $responseOut->header('X-Vedika-Localization-Fallback', 'english');
            }

            return $responseOut;

        } catch (\Exception $e) {
            Log::error('Horoscope proxy error', [
                'period' => $period,
                'error' => $e->getMessage(),
            ]);

            return response()->json([
                'error' => 'Failed to fetch horoscope data',
            ], 502);
        }
    }

    /**
     * Resolve cache TTL based on horoscope period
     */
    private function resolveCacheTtl(string $period): int
    {
        $now = now();

        switch ($period) {
            case 'daily':
                // Cache until end of day
                return (int) $now->copy()->endOfDay()->diffInSeconds($now);
            case 'weekly':
                // Cache until end of week
                return (int) $now->copy()->endOfWeek()->diffInSeconds($now);
            case 'yearly':
                // Cache for 30 days
                return 30 * 24 * 3600;
            default:
                // Default to 1 hour
                return 3600;
        }
    }
}
