  # Shubh Din Finder — Feature Documentation

  **Date:** 2026-04-18  
  **Branch:** `61-baby-name`  
  **Status:** Complete

  ---

  ## What It Does

  The Shubh Din Finder helps users find the most auspicious dates for a specific life occasion (wedding, house warming, new business, etc.) over the next 30 days. The user selects one of 14 occasions, and the app returns up to 5 ranked dates based on Vedic astrology rules — each with the tithi, nakshatra, a muhurat window, and a star rating.

  ---

  ## User Flow

  ```
  CalendarPage
    └── TodayFavorable
          └── "Shubh Din Finder" button → /tools/shubh-din

  ShubhDinFinderPage
    ├── Select occasion from 14 options (radio list)
    └── Tap "Find Shubh Din"
          ├── Loading: "Finding dates…"
          ├── 422 (no birth_place): inline error
          └── Success → /tools/shubh-din/results

  ShubhDinResultPage
    ├── Up to 5 DateCards (date, weekday, tithi, nakshatra, muhurat, stars)
    └── Empty state if no auspicious days found
  ```

  ---

  ## Architecture

  ### Backend (`zodiminds-backend`)

  ```
  POST /api/shubh-din/generate   (auth:sanctum)
    │
    ├── Validate occasion string
    ├── Check OccasionRules::isValidOccasion()
    ├── Load user->customer->birth_place (422 if missing)
    ├── Geocode birth_place via Nominatim → lat, lon
    │
    └── Loop days 0–29 from today (Asia/Kolkata):
          ├── ProkeralaService::panchang()        → nakshatra, tithi, yoga, paksha
          ├── OccasionRules::score()              → int 0–5
          ├── filter: score ≥ 1
          ├── ProkeralaService::auspiciousPeriod() → muhurat windows
          ├── extractMuhurat()                    → "9:15 AM – 11:30 AM" or null
          └── filter: muhurat exists

    Sort by score desc → top 5 → return JSON
  ```

  ### Frontend (`zodimithra`)

  ```
  ShubhDinFinderPage
    └── useGenerateShubhDinMutation()  (RTK Query, POST /shubh-din/generate)
          └── navigate('/tools/shubh-din/results', { state: { dates, occasion } })

  ShubhDinResultPage
    └── useLocation().state.dates: ShubhDinDate[]
          └── DateCard per entry  (parses "2026-04-14" → day / month / year)
  ```

  ---

  ## Files Changed

  ### Backend — New Files

  | File | Purpose |
  |---|---|
  | `app/Services/ProkeralaService.php` | Shared token resolution, `panchang()`, `auspiciousPeriod()` API calls, TTL-aware caching |
  | `app/Services/OccasionRules.php` | Static scoring rules for 14 occasions |
  | `app/Http/Controllers/Api/ShubhDinController.php` | Request handler: geocode → loop → score → respond |

  ### Backend — Modified Files

  | File | Change |
  |---|---|
  | `app/Http/Controllers/Api/ProkeralaController.php` | Refactored to delegate token logic to `ProkeralaService` |
  | `routes/api.php` | Added `POST /shubh-din/generate` inside `auth:sanctum` group |

  ### Frontend — New Files

  | File | Purpose |
  |---|---|
  | `src/types/tools/shubh-din-types.ts` | `ShubhDinRequest`, `ShubhDinDate`, `ShubhDinResponse` interfaces |
  | `src/features/tools/pages/ShubhDinFinderPage.tsx` | Occasion selector UI + API call |
  | `src/features/tools/pages/ShubhDinResultPage.tsx` | Results display with DateCards |

  ### Frontend — Modified Files

  | File | Change |
  |---|---|
  | `src/store/tools/api/tools-api.ts` | Added `generateShubhDin` mutation + `useGenerateShubhDinMutation` |
  | `src/routes.tsx` | Added `/tools/shubh-din` and `/tools/shubh-din/results` routes |
  | `src/features/calendar/components/TodayFavorable.tsx` | Added "Shubh Din Finder" button below favorable/not-favorable columns |

  ---

  ## Scoring Logic (`OccasionRules`)

  Each day is scored 0–5 based on the Prokerala panchang response:

  | Condition | Points |
  |---|---|
  | Nakshatra is in the occasion's preferred list | +2 |
  | Shukla Paksha (waxing moon) | +2 |
  | Yoga is Amrita, Siddha, Shubha, or Mahadanda | +1 |
  | Tithi is Amavasya, Chaturdashi, or Ashtami | −2 |

  Score is clamped to 0–5. Days with score < 1 are excluded. Days with no muhurat window are also excluded.

  ### Preferred Nakshatras by Occasion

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

  ---

  ## API

  ### Request

  ```
  POST /api/shubh-din/generate
  Authorization: Bearer <sanctum-token>
  Content-Type: application/json

  { "occasion": "Griha Pravesh" }
  ```

  ### Response (200)

  ```json
  {
    "dates": [
      {
        "date": "2026-04-22",
        "weekday": "Wednesday",
        "tithi": "Shukla Panchami",
        "nakshatra": "Rohini",
        "muhurat": "9:15 AM – 11:30 AM",
        "stars": 4
      }
    ]
  }
  ```

  ### Error Responses

  | Status | Message | Cause |
  |---|---|---|
  | 422 | `"Invalid occasion."` | Unknown occasion string |
  | 422 | `"Please complete your profile with your birth place to use this feature."` | `customer.birth_place` is null |
  | 422 | `"Could not resolve your birth place to coordinates. Please update your profile."` | Nominatim geocoding failed |
  | 200 | `{ "dates": [] }` | No auspicious days found in 30-day window |

  ---

  ## Caching

  Prokerala API responses are cached by `ProkeralaService` using the same key format as the existing proxy:

  ```
  prokerala_response:{endpoint}?{query_string}
  ```

  TTL rules:
  - **Today's date** — 30 minutes (panchang data can change intraday)
  - **Past / future dates** — 30 days (immutable for a given datetime + coordinates)
  - **Chart endpoints** — 1 year

  The `ShubhDin` endpoint itself adds no extra cache layer — repeated calls for the same birth_place hit the per-day Prokerala cache.

  ---

  ## Key Implementation Notes

  ### Prokerala Response Structure

  The `panchang` endpoint returns arrays for each element (a day can span two nakshatras or tithis). We take index `0` — the primary value for that date:

  ```php
  $nakshatra = data_get($panchang, 'nakshatra.0.name', '');
  $tithi     = data_get($panchang, 'tithi.0.name', '');
  $paksha    = data_get($panchang, 'tithi.0.paksha', '');   // e.g. "Shukla Paksha"
  $yoga      = data_get($panchang, 'yoga.0.name', '');
  ```

  The `auspicious-period` endpoint returns `muhurat` (not `auspicious_period`):

  ```php
  $periods = data_get($auspiciousPeriod, 'muhurat', []);
  ```

  ### Timezone

  All dates are generated in `Asia/Kolkata` (`+05:30`). Datetime strings sent to Prokerala are formatted as:

  ```
  2026-04-22T00:00:00+05:30
  ```

  Muhurat start/end times from the API (UTC) are converted to IST before formatting.

  ### Geocoding

  Birth place is geocoded via [Nominatim](https://nominatim.openstreetmap.org/) (OpenStreetMap). A `User-Agent: zodimithra-app` header is required by their terms of use. The call has a 5-second timeout to prevent blocking the request.

  ---

  ## Out of Scope

  - Personalized muhurat based on the user's full kundli (requires astrologer)
  - Scanning beyond 30 days
  - Pagination or "load more"
  - Push notifications for upcoming shubh din
