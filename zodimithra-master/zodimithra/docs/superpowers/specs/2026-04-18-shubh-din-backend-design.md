# Shubh Din Finder — Backend Integration Design

**Date:** 2026-04-18
**Status:** Approved

---

## Overview

Wire the Shubh Din Finder feature to real Panchang data. The user selects an occasion on the frontend; the backend reads their saved birth place, geocodes it, queries Prokerala for Panchang + muhurat data over the next 30 days, scores each day using occasion-specific auspiciousness rules, and returns the top 5 auspicious dates.

---

## Architecture

```
[ShubhDinFinderPage]
  → user selects occasion
  → POST /api/shubh-din/generate { occasion }
        ↓
[ShubhDinController]
  → reads user->customer->birth_place
  → geocodes via Nominatim → { lat, lon, timezone }
  → loops days 0–29 from today:
      → ProkeralaService::panchang()      → tithi, nakshatra, yoga, paksha
      → ProkeralaService::auspiciousPeriod() → muhurat windows
  → scores each day with OccasionRules::score()
  → returns top 5 sorted by score desc
        ↓
[ShubhDinResultPage]
  → renders real date cards from navigation state
```

---

## Backend

### ProkeralaService (new)

Extract token resolution and HTTP logic from `ProkeralaController` into a shared service. Both `ProkeralaController` and `ShubhDinController` use it. `ProkeralaController` becomes a thin wrapper — no behavior change.

```php
class ProkeralaService {
    public function getToken(): string;
    public function panchang(string $date, float $lat, float $lon, string $tz): array;
    public function auspiciousPeriod(string $date, float $lat, float $lon, string $tz): array;
}
```

Both methods use the same cache keys as the existing `ProkeralaController::proxy()`, so nothing is re-fetched — historical/future dates cached 30 days, today cached 30 minutes.

### ShubhDinController::generate()

**Route:** `POST /api/shubh-din/generate` (authenticated)

**Steps:**
1. Validate `occasion` is one of the 14 known values (enum check)
2. Load `$user->customer->birth_place` — return 422 if null/empty
3. Geocode `birth_place` via Nominatim API → `{ lat, lon }`
4. Derive timezone string from lat/lon using Nominatim's reverse geocode response (`address.timezone`) or the `timezonedb.com` API — needed to build the `datetime+offset` format Prokerala expects
5. Loop days 0–29 from today:
   - Call `ProkeralaService::panchang()` → extract tithi, nakshatra, yoga, paksha
   - Call `ProkeralaService::auspiciousPeriod()` → extract muhurat windows
6. Score each day via `OccasionRules::score($occasion, $panchangData)` → int 0–5
7. Filter: score ≥ 1 AND at least one muhurat window exists
8. Sort by score descending, return top 5

**Error responses:**
- `422` — birth_place missing: `{ message: "Please complete your profile with your birth place." }`
- `422` — unknown occasion
- `500` — Prokerala unreachable
- `200` with `dates: []` — no auspicious days found in window

### OccasionRules (new static class)

Returns a score 0–5 per day based on:

| Condition | Points |
|---|---|
| Nakshatra in occasion's preferred list | +2 |
| Shukla Paksha (waxing moon) | +2 |
| Auspicious yoga present (Amrita, Siddha, Shubha) | +1 |
| Tithi is Amavasya, Chaturdashi, or Ashtami | −2 |

**Preferred nakshatras per occasion (subset):**

| Occasion | Preferred Nakshatras |
|---|---|
| Griha Pravesh | Rohini, Mrigashira, Uttara Phalguni, Uttara Ashadha, Uttara Bhadrapada |
| Bhoomi Pujan | Rohini, Hasta, Uttara Phalguni, Uttara Ashadha |
| Property Purchase | Rohini, Mrigashira, Uttara Phalguni |
| Renovation Start | Rohini, Hasta, Pushya, Uttara Phalguni |
| Vehicle Purchase | Ashwini, Rohini, Hasta, Chitra |
| Gold & Jewelry | Rohini, Mrigashira, Pushya, Hasta |
| Investment & Trading | Pushya, Rohini, Hasta, Uttara Phalguni |
| Shop/Office Inauguration | Rohini, Mrigashira, Pushya, Uttara Phalguni |
| New Venture Start | Ashwini, Rohini, Pushya, Uttara Phalguni, Uttara Ashadha |
| First Salary/Dealing | Pushya, Rohini, Hasta |
| Vivah (Wedding) | Rohini, Mrigashira, Uttara Phalguni, Uttara Ashadha, Uttara Bhadrapada |
| Engagement | Rohini, Mrigashira, Uttara Phalguni, Revati |
| Namkaran | Rohini, Pushya, Hasta, Uttara Phalguni |
| Vidyarambh | Ashwini, Rohini, Pushya, Hasta, Shravana |

### API Response Shape

```json
{
  "dates": [
    {
      "date": "2026-04-14",
      "weekday": "Tuesday",
      "tithi": "Shukla Tritiya",
      "nakshatra": "Rohini",
      "muhurat": "9:15 AM – 11:30 AM",
      "stars": 5
    }
  ]
}
```

---

## Frontend

### New file: `src/types/tools/shubh-din-types.ts`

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

### `src/store/tools/api/tools-api.ts`

Add one mutation:
```ts
generateShubhDin: builder.mutation<ShubhDinResponse, ShubhDinRequest>({
  query: (body) => ({ url: '/shubh-din/generate', method: 'POST', data: body }),
})
```
Export `useGenerateShubhDinMutation`.

### `ShubhDinFinderPage`

- Import `useGenerateShubhDinMutation`
- On button click: call mutation with `{ occasion }`, disable button + show "Finding dates…" during load
- On success: `navigate('/tools/shubh-din/results', { state: { dates, occasion } })`
- On 422 (missing birth place): inline message — "Please complete your profile with your birth place to use this feature"
- On other errors: inline message — "Something went wrong. Please try again."

### `ShubhDinResultPage`

- Read `dates: ShubhDinDate[]` from `useLocation().state`
- Remove `MOCK_RESULTS` constant
- If `dates` is empty: show "No auspicious dates found in the next 30 days. Try a different occasion."
- Type `entry` prop with `ShubhDinDate`

---

## Caching

Prokerala responses are cached by the existing `ProkeralaService` cache keys (same as `ProkeralaController::proxy`):
- Future/past dates: 30 days
- Today: 30 minutes

The ShubhDin endpoint itself does not add an additional cache layer — the per-day Prokerala calls handle it.

---

## Out of Scope

- Personalized muhurat based on user's kundli (requires astrologer consultation, not automated)
- Scanning beyond 30 days
- Pagination / "load more dates"
- Push notifications for upcoming shubh din
