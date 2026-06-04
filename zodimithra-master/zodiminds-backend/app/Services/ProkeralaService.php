<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ProkeralaService
{
    private const CACHE_KEY  = 'prokerala_access_token';
    private const TOKEN_URL  = 'https://api.prokerala.com/token';
    private const BASE_URL   = 'https://api.prokerala.com/v2/astrology/';
    private const CACHE_DAYS = 30 * 24 * 3600;

    public function resolveToken(): ?string
    {
        return Cache::remember(self::CACHE_KEY, now()->addMinutes(55), function () {
            return $this->fetchFreshToken();
        });
    }

    public function forgetToken(): void
    {
        Cache::forget(self::CACHE_KEY);
    }

    private function fetchFreshToken(): ?string
    {
        $isLocal = config('services.prokerala.is_local', true);
        $creds   = $isLocal
            ? [
                'client_id'     => config('services.prokerala.sandbox_client_id'),
                'client_secret' => config('services.prokerala.sandbox_client_secret'),
            ]
            : [
                'client_id'     => config('services.prokerala.live_client_id'),
                'client_secret' => config('services.prokerala.live_client_secret'),
            ];

        try {
            $response = Http::asForm()->post(self::TOKEN_URL, array_merge($creds, [
                'grant_type' => 'client_credentials',
            ]));

            if ($response->successful()) {
                return $response->json()['access_token'] ?? null;
            }

            Log::error('Prokerala token fetch failed', [
                'status' => $response->status(),
                'body'   => $response->body(),
            ]);
            return null;
        } catch (\Exception $e) {
            Log::error('Prokerala token fetch exception', ['error' => $e->getMessage()]);
            return null;
        }
    }

    /**
     * @param string $datetime    ISO-8601 e.g. "2026-04-14T00:00:00+05:30"
     * @param string $coordinates "lat,lon" e.g. "10.8505,76.2711"
     * @return array|null  decoded JSON data node, or null on failure
     */
    public function panchang(string $datetime, string $coordinates): ?array
    {
        return $this->call('panchang', [
            'datetime'    => $datetime,
            'coordinates' => $coordinates,
            'ayanamsa'    => 1,
        ]);
    }

    /**
     * @param string $datetime    ISO-8601
     * @param string $coordinates "lat,lon"
     * @return array|null  decoded JSON data node, or null on failure
     */
    public function auspiciousPeriod(string $datetime, string $coordinates): ?array
    {
        return $this->call('auspicious-period', [
            'datetime'    => $datetime,
            'coordinates' => $coordinates,
            'ayanamsa'    => 1,
        ]);
    }

    private function call(string $path, array $params): ?array
    {
        $cacheKey = 'prokerala_response:' . $path . '?' . http_build_query($params);

        $cached = Cache::get($cacheKey);
        if ($cached !== null) {
            return json_decode($cached, true)['data'] ?? null;
        }

        $token = $this->resolveToken();
        if (!$token) return null;

        $response = Http::withToken($token)
            ->accept('application/json')
            ->get(self::BASE_URL . $path, $params);

        if ($response->status() === 401) {
            Cache::forget(self::CACHE_KEY);
            $token = $this->resolveToken();
            if (!$token) return null;
            $response = Http::withToken($token)
                ->accept('application/json')
                ->get(self::BASE_URL . $path, $params);
        }

        if (!$response->successful()) {
            Log::error('ProkeralaService call failed', [
                'path'   => $path,
                'status' => $response->status(),
            ]);
            return null;
        }

        Cache::put($cacheKey, $response->body(), $this->resolveTtl($path, $params));
        return $response->json()['data'] ?? null;
    }

    private function resolveTtl(string $path, array $params): int
    {
        $datetime = $params['datetime'] ?? null;
        if ($datetime) {
            $date = \Carbon\Carbon::parse($datetime);
            if ($date->isToday()) {
                return 1800; // 30 minutes for today's dynamic data
            }
            return self::CACHE_DAYS;
        }
        if (str_contains(strtolower($path), 'chart')) {
            return 365 * 24 * 3600;
        }
        return 1800;
    }
}
