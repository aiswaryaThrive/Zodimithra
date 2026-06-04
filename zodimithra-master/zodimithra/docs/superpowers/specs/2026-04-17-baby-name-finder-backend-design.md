# Baby Name Finder — Backend Design

**Date:** 2026-04-17  
**Status:** Approved

---

## Overview

Add a real backend to the Baby Name Finder feature. The frontend collects birth details, computes nakshatra/rashi client-side using `panchangam-js`, then calls a Laravel API that queries a curated MySQL database of baby names and returns filtered suggestions.

---

## Architecture & Data Flow

```
Frontend (React)
  │
  ├── panchangam-js calculates nakshatra + rashi from (date, time, lat, lon)
  │
  └── POST /api/baby-names/generate
        { fatherName, motherName, date, time, locationCoords,
          gender, nakshatra, rashi }
              │
              ▼
        Laravel Controller (public, no auth)
              │
              ▼
        BabyNameService
          └── Query baby_names table by nakshatra + gender
              │
              ▼
        JSON Response
          { names: [{ name, meaning, nakshatra, rashi, gender }] }
              │
              ▼
        RTK Query (tools-api.ts) → BabyNamesResultPage renders real data
```

---

## Database Schema

**Table: `baby_names`**

| Column | Type | Notes |
|---|---|---|
| `id` | bigint PK | Auto-increment |
| `name` | string | e.g. "Aarav" |
| `meaning` | string | e.g. "Peaceful, wisdom" |
| `nakshatra` | string | e.g. "Ashwini" |
| `rashi` | string | e.g. "Mesh" |
| `gender` | enum('male','female','neutral') | |
| `language` | string | Default: "Sanskrit" |
| `created_at` | timestamp | |
| `updated_at` | timestamp | |

**Index:** `(nakshatra, gender)` for fast lookups.

---

## Laravel Backend

### Route
```php
// routes/api.php — no auth middleware
Route::post('/baby-names/generate', [BabyNameController::class, 'generate']);
```

### Controller
`App\Http\Controllers\BabyNameController`

- Validates: `gender` (required), `nakshatra` (required), `rashi` (required); other fields optional
- Delegates to `BabyNameService::generate()`
- Returns JSON `{ names: [...] }`

### Service
`App\Services\BabyNameService`

- Method: `generate(string $nakshatra, string $gender): Collection`
- Queries `baby_names` filtered by `nakshatra` + `gender`
- Falls back to include `neutral` gender entries if results are sparse
- Returns up to 10 results

### Seeder
`Database\Seeders\BabyNameSeeder`

- Seeds ~500–1000 curated names covering all 27 nakshatras × both genders
- Run via: `php artisan db:seed --class=BabyNameSeeder`

---

## Frontend Wiring

### Nakshatra/Rashi Calculation
- In `BabyNameFinderPage.tsx`, on "Generate" click
- Use `panchangam-js` to compute nakshatra + rashi from `form.date`, `form.time`, `form.locationCoords`
- Attach computed values to the API request payload

### RTK Query
- Add `generateBabyNames` mutation to `src/store/tools/api/tools-api.ts`
- Endpoint: `POST /baby-names/generate`
- No auth header (public route)

### Result Page
- `BabyNamesResultPage.tsx`: replace `MOCK_NAMES` with real RTK Query data
- Show loading state while fetching
- Show error state on failure

### Types
New file: `src/types/Tools/baby-names-types.ts`

```typescript
export interface BabyName {
  name: string;
  meaning: string;
  nakshatra: string;
  rashi: string;
  gender: string;
}

export interface BabyNamesRequest {
  fatherName: string;
  motherName: string;
  date: string;
  time: string;
  locationCoords: string;
  gender: string;
  nakshatra: string;
  rashi: string;
}

export interface BabyNamesResponse {
  names: BabyName[];
}
```

---

## Future Extensibility

The `BabyNameService` class is intentionally kept thin so an LLM provider can be added later as a fallback or alternative strategy without changing the controller or frontend.
