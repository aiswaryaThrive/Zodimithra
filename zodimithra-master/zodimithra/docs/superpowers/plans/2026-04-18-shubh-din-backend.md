# Shubh Din Backend Integration — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wire the Shubh Din Finder to real Prokerala Panchang data — backend loops 30 days, scores auspiciousness by occasion, returns top 5 dates; frontend calls the API and displays real results.

**Architecture:** New `ProkeralaService` extracts token+HTTP logic from the existing controller so `ShubhDinController` can reuse it. `OccasionRules` encodes the nakshatra/tithi scoring map for all 14 occasions. Frontend replaces mock data with an RTK Query mutation.

**Tech Stack:** Laravel (PHP), Prokerala v2 API, Nominatim geocoding, RTK Query (React/TypeScript)

---

## File Map

**Backend — create:**
- `zodiminds-backend/app/Services/ProkeralaService.php` — token + panchang + auspicious-period calls with caching
- `zodiminds-backend/app/Services/OccasionRules.php` — static scoring map for 14 occasions
- `zodiminds-backend/app/Http/Controllers/Api/ShubhDinController.php` — geocode + loop + score + respond

**Backend — modify:**
- `zodiminds-backend/app/Http/Controllers/Api/ProkeralaController.php` — delegate to ProkeralaService
- `zodiminds-backend/routes/api.php` — add authenticated `POST /shubh-din/generate` route

**Frontend — create:**
- `zodimithra/src/types/tools/shubh-din-types.ts` — request/response types

**Frontend — modify:**
- `zodimithra/src/store/tools/api/tools-api.ts` — add `generateShubhDin` mutation
- `zodimithra/src/features/tools/pages/ShubhDinFinderPage.tsx` — call mutation, loading/error states
- `zodimithra/src/features/tools/pages/ShubhDinResultPage.tsx` — use real data, remove mocks

---

## Task 1: ProkeralaService

**Files:**
- Create: `zodiminds-backend/app/Services/ProkeralaService.php`
- Modify: `zodiminds-backend/app/Http/Controllers/Api/ProkeralaController.php`

- [ ] **Step 1: Create ProkeralaService**

Create `zodiminds-backend/app/Services/ProkeralaService.php`:

```php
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

    // ── Token ────────────────────────────────────────────────────────────

    public function resolveToken(): ?string
    {
        return Cache::remember(self::CACHE_KEY, now()->addMinutes(55), function () {
            return $this->fetchFreshToken();
        });
    }

    private function fetchFreshToken(): ?string
    {
        $isLocal = env('IS_LOCAL', true);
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

    // ── API calls ────────────────────────────────────────────────────────

    /**
     * Fetch Panchang for a given date/coords.
     *
     * @param string $datetime  ISO-8601 e.g. "2026-04-14T00:00:00+05:30"
     * @param string $coordinates  "lat,lon" e.g. "10.8505,76.2711"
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
     * Fetch auspicious periods for a given date/coords.
     *
     * @param string $datetime    ISO-8601 e.g. "2026-04-14T00:00:00+05:30"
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

    // ── Private helpers ──────────────────────────────────────────────────

    private function call(string $path, array $params): ?array
    {
        $cacheKey = 'prokerala_response:' . $path . '?' . http_build_query($params);

        if (Cache::has($cacheKey)) {
            return json_decode(Cache::get($cacheKey), true)['data'] ?? null;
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

        Cache::put($cacheKey, $response->body(), self::CACHE_DAYS);
        return $response->json()['data'] ?? null;
    }
}
```

- [ ] **Step 2: Update ProkeralaController to delegate to ProkeralaService**

Replace the private token methods in `zodiminds-backend/app/Http/Controllers/Api/ProkeralaController.php` so it uses the service. The `proxy()` method stays identical except it calls the service for the token:

```php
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
            Cache::forget('prokerala_access_token');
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
```

- [ ] **Step 3: Verify existing Prokerala routes still work**

Hit an existing proxied endpoint (e.g. panchang) and confirm you get a valid response. No behavior change expected — only internal delegation changed.

- [ ] **Step 4: Commit**

```bash
cd "zodiminds-backend"
git add app/Services/ProkeralaService.php app/Http/Controllers/Api/ProkeralaController.php
git commit -m "refactor: extract ProkeralaService from ProkeralaController"
```

---

## Task 2: OccasionRules

**Files:**
- Create: `zodiminds-backend/app/Services/OccasionRules.php`

- [ ] **Step 1: Create OccasionRules**

Create `zodiminds-backend/app/Services/OccasionRules.php`:

```php
<?php

namespace App\Services;

class OccasionRules
{
    // Nakshatras considered auspicious per occasion
    private const PREFERRED_NAKSHATRAS = [
        'Griha Pravesh'          => ['Rohini', 'Mrigashira', 'Uttara Phalguni', 'Uttara Ashadha', 'Uttara Bhadrapada'],
        'Bhoomi Pujan'           => ['Rohini', 'Hasta', 'Uttara Phalguni', 'Uttara Ashadha'],
        'Property Purchase'      => ['Rohini', 'Mrigashira', 'Uttara Phalguni'],
        'Renovation Start'       => ['Rohini', 'Hasta', 'Pushya', 'Uttara Phalguni'],
        'Vehicle Purchase'       => ['Ashwini', 'Rohini', 'Hasta', 'Chitra'],
        'Gold & Jewelry'         => ['Rohini', 'Mrigashira', 'Pushya', 'Hasta'],
        'Investment & Trading'   => ['Pushya', 'Rohini', 'Hasta', 'Uttara Phalguni'],
        'Shop/Office Inauguration' => ['Rohini', 'Mrigashira', 'Pushya', 'Uttara Phalguni'],
        'New Venture Start'      => ['Ashwini', 'Rohini', 'Pushya', 'Uttara Phalguni', 'Uttara Ashadha'],
        'First Salary/Dealing'   => ['Pushya', 'Rohini', 'Hasta'],
        'Vivah (Wedding)'        => ['Rohini', 'Mrigashira', 'Uttara Phalguni', 'Uttara Ashadha', 'Uttara Bhadrapada'],
        'Engagement'             => ['Rohini', 'Mrigashira', 'Uttara Phalguni', 'Revati'],
        'Namkaran'               => ['Rohini', 'Pushya', 'Hasta', 'Uttara Phalguni'],
        'Vidyarambh'             => ['Ashwini', 'Rohini', 'Pushya', 'Hasta', 'Shravana'],
    ];

    // Inauspicious tithis for most occasions
    private const INAUSPICIOUS_TITHIS = ['Amavasya', 'Chaturdashi', 'Ashtami'];

    // Yogas that add a bonus point
    private const AUSPICIOUS_YOGAS = ['Amrita', 'Siddha', 'Shubha', 'Mahadanda'];

    /**
     * Score a day for a given occasion.
     *
     * @param string $occasion  One of the 14 occasion labels
     * @param array  $panchang  Decoded 'data' node from Prokerala panchang response
     * @return int  0–5
     */
    public static function score(string $occasion, array $panchang): int
    {
        $score = 0;

        $nakshatra = data_get($panchang, 'nakshatra.details.nak_name', '');
        $tithi     = data_get($panchang, 'tithi.details.tithi_name', '');
        $paksha    = data_get($panchang, 'tithi.details.paksha', '');
        $yoga      = data_get($panchang, 'yoga.details.yoga_name', '');

        // +2 for preferred nakshatra
        $preferred = self::PREFERRED_NAKSHATRAS[$occasion] ?? [];
        if (in_array($nakshatra, $preferred)) {
            $score += 2;
        }

        // +2 for Shukla Paksha (waxing moon)
        if (str_contains(strtolower($paksha), 'shukla')) {
            $score += 2;
        }

        // +1 for auspicious yoga
        if (in_array($yoga, self::AUSPICIOUS_YOGAS)) {
            $score += 1;
        }

        // -2 for inauspicious tithi
        foreach (self::INAUSPICIOUS_TITHIS as $bad) {
            if (str_contains($tithi, $bad)) {
                $score -= 2;
                break;
            }
        }

        return max(0, min(5, $score));
    }

    public static function isValidOccasion(string $occasion): bool
    {
        return array_key_exists($occasion, self::PREFERRED_NAKSHATRAS);
    }
}
```

- [ ] **Step 2: Verify scoring logic manually**

Open `php artisan tinker` and run:

```php
use App\Services\OccasionRules;

// Should return 4 (preferred nakshatra +2, Shukla +2)
echo OccasionRules::score('Griha Pravesh', [
    'nakshatra' => ['details' => ['nak_name' => 'Rohini']],
    'tithi'     => ['details' => ['tithi_name' => 'Tritiya', 'paksha' => 'Shukla-Paksha']],
    'yoga'      => ['details' => ['yoga_name' => 'Vishkambha']],
]);
// Expected: 4

// Should return 0 (bad nakshatra, bad tithi, Krishna Paksha)
echo OccasionRules::score('Griha Pravesh', [
    'nakshatra' => ['details' => ['nak_name' => 'Jyeshtha']],
    'tithi'     => ['details' => ['tithi_name' => 'Amavasya', 'paksha' => 'Krishna-Paksha']],
    'yoga'      => ['details' => ['yoga_name' => 'Vishkambha']],
]);
// Expected: 0
```

- [ ] **Step 3: Commit**

```bash
git add app/Services/OccasionRules.php
git commit -m "feat: add OccasionRules scoring for Shubh Din"
```

---

## Task 3: ShubhDinController

**Files:**
- Create: `zodiminds-backend/app/Http/Controllers/Api/ShubhDinController.php`

- [ ] **Step 1: Create ShubhDinController**

Create `zodiminds-backend/app/Http/Controllers/Api/ShubhDinController.php`:

```php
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

        $customer   = $request->user()->customer;
        $birthPlace = $customer->birth_place ?? null;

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

            $panchang        = $this->prokerala->panchang($datetime, $coordinates);
            $auspiciousPeriod = $this->prokerala->auspiciousPeriod($datetime, $coordinates);

            if (!$panchang) continue;

            $score = OccasionRules::score($occasion, $panchang);
            if ($score < 1) continue;

            $muhurat = $this->extractMuhurat($auspiciousPeriod, $date);
            if (!$muhurat) continue;

            $results[] = [
                'date'     => $date->format('Y-m-d'),
                'weekday'  => $date->format('l'),
                'tithi'    => data_get($panchang, 'tithi.details.tithi_name', ''),
                'nakshatra' => data_get($panchang, 'nakshatra.details.nak_name', ''),
                'muhurat'  => $muhurat,
                'stars'    => $score,
            ];
        }

        // Sort by score desc, take top 5
        usort($results, fn($a, $b) => $b['stars'] <=> $a['stars']);
        $results = array_slice($results, 0, self::MAX_RESULTS);

        return response()->json(['dates' => $results]);
    }

    // ── Helpers ──────────────────────────────────────────────────────────

    private function geocode(string $place): ?array
    {
        try {
            $response = Http::withHeaders(['User-Agent' => 'zodimithra-app'])
                ->get(self::NOMINATIM_URL, [
                    'q'      => $place,
                    'format' => 'json',
                    'limit'  => 1,
                ]);

            $data = $response->json();
            if (!empty($data[0])) {
                return ['lat' => $data[0]['lat'], 'lon' => $data[0]['lon']];
            }

            return null;
        } catch (\Exception $e) {
            Log::error('Shubh Din geocode failed', ['place' => $place, 'error' => $e->getMessage()]);
            return null;
        }
    }

    /**
     * Pick the first auspicious period window and format it as "9:15 AM – 11:30 AM".
     */
    private function extractMuhurat(?array $auspiciousPeriod, Carbon $date): ?string
    {
        if (!$auspiciousPeriod) return null;

        $periods = data_get($auspiciousPeriod, 'auspicious_period', []);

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
```

- [ ] **Step 2: Verify structure in tinker**

```bash
php artisan tinker
# Confirm the class loads without errors
app(App\Http\Controllers\Api\ShubhDinController::class);
# Expected: no exception
```

- [ ] **Step 3: Commit**

```bash
git add app/Http/Controllers/Api/ShubhDinController.php
git commit -m "feat: add ShubhDinController with Prokerala panchang scoring"
```

---

## Task 4: Backend Route

**Files:**
- Modify: `zodiminds-backend/routes/api.php`

- [ ] **Step 1: Add import and route**

At the top of `routes/api.php`, add to the imports block:
```php
use App\Http\Controllers\Api\ShubhDinController;
```

Inside the authenticated `Route::middleware('auth:sanctum')->group(...)` block (same group as the love-calculator route), add:
```php
// Shubh Din Finder
Route::post('/shubh-din/generate', [ShubhDinController::class, 'generate']);
```

- [ ] **Step 2: Smoke test the route**

```bash
php artisan route:list | grep shubh-din
# Expected output:
# POST  api/shubh-din/generate  ShubhDinController@generate
```

- [ ] **Step 3: End-to-end manual test**

Using a REST client (Postman / curl) with a valid Sanctum token:

```bash
curl -X POST https://zodimithra.howincloud.com/api/shubh-din/generate \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"occasion": "Griha Pravesh"}'
```

Expected: `200 { "dates": [ ... ] }` with up to 5 entries, each having `date`, `weekday`, `tithi`, `nakshatra`, `muhurat`, `stars`.

If the user has no `birth_place`: expected `422 { "message": "Please complete your profile..." }`.

- [ ] **Step 4: Commit**

```bash
git add routes/api.php
git commit -m "feat: add POST /shubh-din/generate route"
```

---

## Task 5: Frontend Types + API Mutation

**Files:**
- Create: `zodimithra/src/types/tools/shubh-din-types.ts`
- Modify: `zodimithra/src/store/tools/api/tools-api.ts`

- [ ] **Step 1: Create types file**

Create `zodimithra/src/types/tools/shubh-din-types.ts`:

```ts
export interface ShubhDinRequest {
    occasion: string;
}

export interface ShubhDinDate {
    date: string;
    weekday: string;
    tithi: string;
    nakshatra: string;
    muhurat: string;
    stars: number;
}

export interface ShubhDinResponse {
    dates: ShubhDinDate[];
}
```

- [ ] **Step 2: Add mutation to tools-api.ts**

In `zodimithra/src/store/tools/api/tools-api.ts`, add the import at the top:

```ts
import type { BabyNamesRequest, BabyNamesResponse } from '@/types/tools/baby-names-types';
import type { ShubhDinRequest, ShubhDinResponse } from '@/types/tools/shubh-din-types';
```

Add inside `injectEndpoints` after `generateBabyNames`:

```ts
generateShubhDin: builder.mutation<ShubhDinResponse, ShubhDinRequest>({
    query: (body) => ({
        url: '/shubh-din/generate',
        method: 'POST',
        data: body,
    }),
}),
```

Add to the exports at the bottom:

```ts
export const {
    useLazyGetKundliMatchQuery,
    useLoveCalculatorMutation,
    useGetVedikaKundliMatchMutation,
    useGetMangalDoshMutation,
    useGenerateBabyNamesMutation,
    useGenerateShubhDinMutation,
} = toolsApi;
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
cd zodimithra
npx tsc --noEmit
# Expected: no errors relating to shubh-din-types or tools-api
```

- [ ] **Step 4: Commit**

```bash
git add src/types/tools/shubh-din-types.ts src/store/tools/api/tools-api.ts
git commit -m "feat: add ShubhDin types and RTK Query mutation"
```

---

## Task 6: ShubhDinFinderPage — Wire API Call

**Files:**
- Modify: `zodimithra/src/features/tools/pages/ShubhDinFinderPage.tsx`

- [ ] **Step 1: Replace the component**

Replace the full contents of `zodimithra/src/features/tools/pages/ShubhDinFinderPage.tsx`:

```tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CalendarDays } from 'lucide-react';
import { useGenerateShubhDinMutation } from '@/store/tools/api/tools-api';

const OCCASIONS = [
    { emoji: '🏠', label: 'Griha Pravesh' },
    { emoji: '🙏', label: 'Bhoomi Pujan' },
    { emoji: '🏢', label: 'Property Purchase' },
    { emoji: '🔨', label: 'Renovation Start' },
    { emoji: '🚗', label: 'Vehicle Purchase' },
    { emoji: '💍', label: 'Gold & Jewelry' },
    { emoji: '📈', label: 'Investment & Trading' },
    { emoji: '🏪', label: 'Shop/Office Inauguration' },
    { emoji: '🚀', label: 'New Venture Start' },
    { emoji: '💰', label: 'First Salary/Dealing' },
    { emoji: '💒', label: 'Vivah (Wedding)' },
    { emoji: '💞', label: 'Engagement' },
    { emoji: '👶', label: 'Namkaran' },
    { emoji: '📚', label: 'Vidyarambh' },
];

export default function ShubhDinFinderPage() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState('');
    const [error, setError] = useState('');
    const [generateShubhDin, { isLoading }] = useGenerateShubhDinMutation();

    const handleFind = async () => {
        setError('');
        try {
            const result = await generateShubhDin({ occasion: selected }).unwrap();
            navigate('/tools/shubh-din/results', {
                state: { dates: result.dates, occasion: selected },
            });
        } catch (err: any) {
            const msg =
                err?.data?.message ??
                'Something went wrong. Please try again.';
            setError(msg);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10">
            {/* Gradient header */}
            <div
                className="px-4 pt-10 pb-6 flex flex-col gap-3 sticky top-0 z-20"
                style={{ background: 'linear-gradient(159.59deg, #683F27 0%, rgba(104,63,39,0.8) 100%)' }}
            >
                <button onClick={() => navigate(-1)} className="flex items-center gap-1 opacity-80 w-fit">
                    <ChevronLeft size={20} className="text-[#F8F5F1]" />
                    <span className="text-[#F8F5F1] text-[14px]">Back</span>
                </button>
                <div className="flex items-center gap-3">
                    <CalendarDays size={26} className="text-[#F8F5F1]" />
                    <h1 className="text-[#F8F5F1] text-[24px] font-extrabold font-serif leading-8">
                        Shubh Din Finder
                    </h1>
                </div>
                <p className="text-[#F8F5F1] opacity-80 text-[14px] leading-5">
                    Select an occasion to find auspicious dates
                </p>
            </div>

            {/* Occasions list */}
            <div className="flex-1 px-5 pt-6 flex flex-col gap-4">
                <div className="bg-white rounded-[16px] border border-[rgba(224,217,209,0.6)] overflow-hidden">
                    {OCCASIONS.map((item, i) => (
                        <button
                            key={item.label}
                            onClick={() => setSelected(item.label)}
                            className={`w-full flex items-center gap-3 px-4 h-[54px] transition-colors ${
                                selected === item.label ? 'bg-[rgba(104,63,39,0.05)]' : ''
                            } ${i < OCCASIONS.length - 1 ? 'border-b border-[#EFE5D5]' : ''}`}
                        >
                            <div className="w-4 h-4 rounded-full border border-[#683F27] flex items-center justify-center shrink-0">
                                {selected === item.label && (
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#683F27]" />
                                )}
                            </div>
                            <span className="text-[18px] leading-none">{item.emoji}</span>
                            <span className="text-[14px] font-medium text-[#2C1911]">{item.label}</span>
                        </button>
                    ))}
                </div>

                {error ? (
                    <p className="text-red-500 text-[13px] text-center px-2">{error}</p>
                ) : null}

                <button
                    disabled={!selected || isLoading}
                    onClick={handleFind}
                    className="w-full h-[48px] rounded-[14px] bg-[#683F27] text-[#F8F5F1] text-[15px] font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] transition-all"
                >
                    {isLoading ? 'Finding dates…' : 'Find Shubh Din'}
                </button>
            </div>
        </div>
    );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
# Expected: no errors
```

- [ ] **Step 3: Commit**

```bash
git add src/features/tools/pages/ShubhDinFinderPage.tsx
git commit -m "feat: wire ShubhDinFinderPage to real API"
```

---

## Task 7: ShubhDinResultPage — Use Real Data

**Files:**
- Modify: `zodimithra/src/features/tools/pages/ShubhDinResultPage.tsx`

- [ ] **Step 1: Replace the component**

Replace the full contents of `zodimithra/src/features/tools/pages/ShubhDinResultPage.tsx`:

```tsx
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, CalendarDays, Moon, Sparkles, Sun, Info } from 'lucide-react';
import type { ShubhDinDate } from '@/types/tools/shubh-din-types';

function StarRating({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={`text-[14px] ${i < count ? 'text-[#DDAB2C]' : 'text-[#E0D5C9]'}`}>
                    ★
                </span>
            ))}
        </div>
    );
}

function DateCard({ entry }: { entry: ShubhDinDate }) {
    const [year, month, day] = entry.date.split('-');
    const monthName = new Date(`${year}-${month}-01`).toLocaleString('en-US', { month: 'long' });

    return (
        <div className="bg-white rounded-[16px] border border-[rgba(224,217,209,0.6)] overflow-hidden flex">
            <div className="w-[90px] shrink-0 bg-[rgba(104,63,39,0.1)] flex flex-col items-center justify-center py-4 gap-0.5">
                <span className="text-[#683F27] text-[24px] font-extrabold font-serif leading-8">{day}</span>
                <span className="text-[#956D50] text-[12px] leading-4">{monthName}</span>
                <span className="text-[#956D50] text-[12px] leading-4">{year}</span>
            </div>
            <div className="flex-1 px-4 py-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <span className="text-[#2C1911] text-[16px] font-bold leading-6">{entry.weekday}</span>
                    <StarRating count={entry.stars} />
                </div>
                <div className="flex gap-4 flex-wrap">
                    <div className="flex items-center gap-1.5">
                        <Moon size={12} className="text-[#956D50] shrink-0" />
                        <span className="text-[#956D50] text-[12px] leading-4">{entry.tithi}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Sparkles size={12} className="text-[#956D50] shrink-0" />
                        <span className="text-[#956D50] text-[12px] leading-4">{entry.nakshatra}</span>
                    </div>
                </div>
                <div className="flex items-center gap-1.5">
                    <Sun size={12} className="text-[rgba(44,25,17,0.8)] shrink-0" />
                    <span className="text-[rgba(44,25,17,0.8)] text-[12px] font-medium leading-4">
                        {entry.muhurat}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default function ShubhDinResultPage() {
    const navigate = useNavigate();
    const { state } = useLocation();
    const occasion: string = state?.occasion ?? '';
    const dates: ShubhDinDate[] = state?.dates ?? [];

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10">
            {/* Gradient header */}
            <div
                className="px-4 pt-10 pb-6 flex flex-col gap-3 sticky top-0 z-20"
                style={{ background: 'linear-gradient(159.59deg, #683F27 0%, rgba(104,63,39,0.8) 100%)' }}
            >
                <button onClick={() => navigate(-1)} className="flex items-center gap-1 opacity-80 w-fit">
                    <ChevronLeft size={20} className="text-[#F8F5F1]" />
                    <span className="text-[#F8F5F1] text-[14px]">Back</span>
                </button>
                <div className="flex items-center gap-3">
                    <CalendarDays size={26} className="text-[#F8F5F1]" />
                    <h1 className="text-[#F8F5F1] text-[24px] font-extrabold font-serif leading-8">
                        Shubh Din Finder
                    </h1>
                </div>
                <p className="text-[#F8F5F1] opacity-80 text-[14px] leading-5">
                    {occasion ? `Auspicious dates for ${occasion}` : 'Auspicious dates'}
                </p>
            </div>

            {/* Results */}
            <div className="px-5 pt-5 flex flex-col gap-3">
                {dates.length === 0 ? (
                    <p className="text-center text-[#956D50] text-[14px] mt-10 px-6">
                        No auspicious dates found in the next 30 days. Try a different occasion.
                    </p>
                ) : (
                    dates.map((entry, i) => <DateCard key={i} entry={entry} />)
                )}

                {dates.length > 0 && (
                    <div className="bg-[rgba(230,222,214,0.4)] border border-[#E6DED6] rounded-[16px] p-4 flex gap-3 items-start mt-1">
                        <Info size={20} className="text-[#956D50] shrink-0 mt-0.5" />
                        <p className="text-[#956D50] text-[14px] leading-5">
                            These dates are calculated based on Panchang, Tithi, Nakshatra, and Yoga. For
                            personalized muhurat based on your kundli, consult an astrologer.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
# Expected: no errors
```

- [ ] **Step 3: End-to-end smoke test in browser**

1. Navigate to `/tools/shubh-din`
2. Select "Griha Pravesh"
3. Tap "Find Shubh Din" — button should show "Finding dates…" while loading
4. On success: result page shows real dates with tithi, nakshatra, muhurat, star rating
5. On profile without birth place: red error message appears below the button

- [ ] **Step 4: Commit**

```bash
git add src/features/tools/pages/ShubhDinResultPage.tsx src/features/tools/pages/ShubhDinFinderPage.tsx
git commit -m "feat: Shubh Din Finder wired to real Prokerala data"
```
