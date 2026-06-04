<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class VedicAstroTarotController extends Controller
{
    private const BASE_URL = 'https://api.vedicastroapi.com/v3-json/tarot';

    // Converts "The Fool" → "the_fool"
    private function toCardSlug(string $name): string
    {
        return strtolower(str_replace(' ', '_', $name));
    }

    /**
     * GET /tarot/card-of-day?card_name=The+Fool&lang=en
     */
    public function dailyCard(Request $request)
    {
        $request->validate(['card_name' => 'required|string']);

        $slug = $this->toCardSlug($request->query('card_name'));
        $lang = $request->query('lang', 'en');

        $cacheKey = "vedicastro_tarot_daily:{$slug}:{$lang}";

        if (Cache::has($cacheKey)) {
            return response()->json(Cache::get($cacheKey));
        }

        try {
            $response = Http::get(self::BASE_URL . '/daily', [
                'api_key'   => env('VEDICASTRO_API_KEY'),
                'card_name' => $slug,
                'lang'      => $lang,
            ]);

            if ($response->failed()) {
                Log::error('VedicAstro daily tarot error', [
                    'card'   => $slug,
                    'status' => $response->status(),
                    'body'   => $response->body(),
                ]);
                return response()->json(['error' => 'Failed to fetch daily tarot'], $response->status() ?: 502);
            }

            $data = $response->json();
            // Cache until end of day — same card meaning won't change within a day
            $ttl = (int) now()->endOfDay()->diffInSeconds(now());
            Cache::put($cacheKey, $data, $ttl);

            return response()->json($data);
        } catch (\Exception $e) {
            Log::error('VedicAstro daily tarot exception', ['error' => $e->getMessage()]);
            return response()->json(['error' => 'Failed to fetch daily tarot'], 502);
        }
    }

    /**
     * GET /tarot/yes-no?card_name=The+Fool&direction=upright&lang=en
     */
    public function yesNo(Request $request)
    {
        $request->validate([
            'card_name' => 'required|string',
            'direction' => 'in:upright,reversed',
        ]);

        $slug      = $this->toCardSlug($request->query('card_name'));
        $direction = $request->query('direction', 'upright');
        $lang      = $request->query('lang', 'en');

        $cacheKey = "vedicastro_tarot_yesno:{$slug}:{$direction}:{$lang}";

        if (Cache::has($cacheKey)) {
            return response()->json(Cache::get($cacheKey));
        }

        try {
            $response = Http::get(self::BASE_URL . '/yes-no', [
                'api_key'   => env('VEDICASTRO_API_KEY'),
                'card_name' => $slug,
                'direction' => $direction,
                'lang'      => $lang,
            ]);

            if ($response->failed()) {
                Log::error('VedicAstro yes-no tarot error', [
                    'card'      => $slug,
                    'direction' => $direction,
                    'status'    => $response->status(),
                    'body'      => $response->body(),
                ]);
                return response()->json(['error' => 'Failed to fetch yes-no tarot'], $response->status() ?: 502);
            }

            $data = $response->json();
            // Cache for 24 hours — yes/no meaning per card+direction is stable
            Cache::put($cacheKey, $data, 86400);

            return response()->json($data);
        } catch (\Exception $e) {
            Log::error('VedicAstro yes-no tarot exception', ['error' => $e->getMessage()]);
            return response()->json(['error' => 'Failed to fetch yes-no tarot'], 502);
        }
    }
}
