<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\OccasionRules;
use App\Services\ProkeralaService;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ShubhDinController extends Controller
{
    private const TIMEZONE      = 'Asia/Kolkata';
    private const TZ_OFFSET     = '+05:30';
    private const SCAN_DAYS     = 30;
    private const MAX_RESULTS   = 5;
    private const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';

    public function __construct(private ProkeralaService $prokerala) {}

    public function generate(Request $request): JsonResponse
    {
        $request->validate([
            'occasion' => 'required|string',
        ]);

        $occasion = $request->input('occasion');

        if (!OccasionRules::isValidOccasion($occasion)) {
            return response()->json(['message' => 'Invalid occasion.'], 422);
        }

        $birthPlace = $request->user()->customer?->birth_place ?? null;

        if (!$birthPlace) {
            return response()->json([
                'message' => 'Please complete your profile with your birth place to use this feature.',
            ], 422);
        }

        $coords = $this->geocode($birthPlace);

        if (!$coords) {
            return response()->json([
                'message' => 'Could not resolve your birth place to coordinates. Please update your profile.',
            ], 422);
        }

        $coordinates = "{$coords['lat']},{$coords['lon']}";
        $results     = [];

        for ($i = 0; $i < self::SCAN_DAYS; $i++) {
            $date     = Carbon::now(self::TIMEZONE)->addDays($i);
            $datetime = $date->format('Y-m-d\T00:00:00') . self::TZ_OFFSET;

            $panchang = $this->prokerala->panchang($datetime, $coordinates);
            if (!$panchang) continue;

            $score = OccasionRules::score($occasion, $panchang);
            if ($score < 1) continue;

            $auspiciousPeriod = $this->prokerala->auspiciousPeriod($datetime, $coordinates);
            $muhurat = $this->extractMuhurat($auspiciousPeriod);
            if (!$muhurat) continue;

            $results[] = [
                'date'      => $date->format('Y-m-d'),
                'weekday'   => $date->format('l'),
                'tithi'     => data_get($panchang, 'tithi.0.name', ''),
                'nakshatra' => data_get($panchang, 'nakshatra.0.name', ''),
                'muhurat'   => $muhurat,
                'stars'     => $score,
            ];
        }

        usort($results, fn($a, $b) => $b['stars'] <=> $a['stars']);
        $results = array_slice($results, 0, self::MAX_RESULTS);

        return response()->json(['dates' => $results]);
    }

    private function geocode(string $place): ?array
    {
        try {
            $response = Http::withHeaders(['User-Agent' => 'zodimithra-app'])
                ->timeout(5)
                ->get(self::NOMINATIM_URL, [
                    'q'      => $place,
                    'format' => 'json',
                    'limit'  => 1,
                ]);

            $data = $response->json();
            $lat = $data[0]['lat'] ?? null;
            $lon = $data[0]['lon'] ?? null;
            if ($lat && $lon) {
                return ['lat' => $lat, 'lon' => $lon];
            }

            return null;
        } catch (\Exception $e) {
            Log::error('Shubh Din geocode failed', ['place' => $place, 'error' => $e->getMessage()]);
            return null;
        }
    }

    private function extractMuhurat(?array $auspiciousPeriod): ?string
    {
        if (!$auspiciousPeriod) return null;

        $periods = data_get($auspiciousPeriod, 'muhurat', []);

        foreach ($periods as $entry) {
            $windows = data_get($entry, 'period', []);
            foreach ($windows as $window) {
                $start = data_get($window, 'start');
                $end   = data_get($window, 'end');
                if ($start && $end) {
                    $startFmt = Carbon::parse($start)->setTimezone(self::TIMEZONE)->format('g:i A');
                    $endFmt   = Carbon::parse($end)->setTimezone(self::TIMEZONE)->format('g:i A');
                    return "{$startFmt} – {$endFmt}";
                }
            }
        }

        return null;
    }
}
