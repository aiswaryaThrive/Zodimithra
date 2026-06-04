<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ProkeralaService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class ProkeralaController extends Controller
{
    public function __construct(private ProkeralaService $prokerala) {}

    public function getToken(Request $request)
    {
        $token = $this->prokerala->resolveToken();

        if (!$token) {
            return response()->json(['error' => 'Failed to fetch Prokerala token'], 500);
        }

        return response()->json(['access_token' => $token]);
    }

    public function proxy(Request $request, string $path)
    {
        $token = $this->prokerala->resolveToken();

        if (!$token) {
            return response()->json(['error' => 'Failed to fetch Prokerala token'], 500);
        }

        $responseCacheKey = 'prokerala_response:' . $path . '?' . http_build_query($request->query());

        if (Cache::has($responseCacheKey)) {
            return response(Cache::get($responseCacheKey), 200)
                ->header('Content-Type', 'application/json');
        }

        $url      = 'https://api.prokerala.com/v2/astrology/' . $path;
        $response = Http::withToken($token)
            ->accept('application/json')
            ->get($url, $request->query());

        if ($response->status() === 401) {
            $this->prokerala->forgetToken();
            $token = $this->prokerala->resolveToken();

            if (!$token) {
                return response()->json(['error' => 'Failed to refresh Prokerala token'], 500);
            }

            $response = Http::withToken($token)
                ->accept('application/json')
                ->get($url, $request->query());
        }

        if ($response->successful()) {
            $ttlSeconds = $this->resolveCacheTtl($path, $request);
            Cache::put($responseCacheKey, $response->body(), $ttlSeconds);
        }

        return response($response->body(), $response->status())
            ->header('Content-Type', $response->header('Content-Type') ?? 'application/json');
    }

    private function resolveCacheTtl(string $path, Request $request): int
    {
        $path     = strtolower($path);
        $datetime = $request->query('datetime');

        if ($datetime) {
            $date = \Carbon\Carbon::parse($datetime);

            if ($date->isToday()) {
                if (str_contains($path, 'panchang') ||
                    str_contains($path, 'auspicious-period') ||
                    str_contains($path, 'inauspicious-period') ||
                    str_contains($path, 'planet-position')) {
                    return 1800;
                }
            }

            return 30 * 24 * 3600;
        }

        if (str_contains($path, 'chart')) {
            return 365 * 24 * 3600;
        }

        return 1800;
    }
}
