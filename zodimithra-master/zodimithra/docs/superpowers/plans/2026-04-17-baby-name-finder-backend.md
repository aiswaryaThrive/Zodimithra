# Baby Name Finder Backend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wire the Baby Name Finder feature to a real Laravel backend that queries a curated MySQL `baby_names` table filtered by nakshatra and gender, replacing the current mock data.

**Architecture:** The frontend computes nakshatra and rashi from birth details using the existing `panchangam-js` library, then POSTs to a public Laravel endpoint. A `BabyNameService` queries the `baby_names` MySQL table and returns up to 10 matching names. The frontend uses an RTK Query mutation to call the endpoint and render results.

**Tech Stack:** Laravel (PHP), MySQL, React + TypeScript, RTK Query (Axios), `@ishubhamx/panchangam-js`, `tz-lookup`, `moment-timezone`

---

## File Map

### Backend (Laravel)
| Action | File |
|---|---|
| Create | `database/migrations/xxxx_create_baby_names_table.php` |
| Create | `app/Models/BabyName.php` |
| Create | `database/seeders/BabyNameSeeder.php` |
| Create | `app/Services/BabyNameService.php` |
| Create | `app/Http/Controllers/BabyNameController.php` |
| Modify | `routes/api.php` |

### Frontend (React)
| Action | File |
|---|---|
| Create | `src/types/tools/baby-names-types.ts` |
| Modify | `src/store/tools/api/tools-api.ts` |
| Modify | `src/features/tools/pages/BabyNameFinderPage.tsx` |
| Modify | `src/features/tools/pages/BabyNamesResultPage.tsx` |

---

## Task 1: Migration — Create baby_names Table

**Files:**
- Create: `database/migrations/xxxx_create_baby_names_table.php`

- [ ] **Step 1: Generate migration**

```bash
php artisan make:migration create_baby_names_table
```

- [ ] **Step 2: Write migration**

Open the generated file and replace its content:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('baby_names', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('meaning');
            $table->string('nakshatra');
            $table->string('rashi');
            $table->enum('gender', ['male', 'female', 'neutral']);
            $table->string('language')->default('Sanskrit');
            $table->timestamps();

            $table->index(['nakshatra', 'gender']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('baby_names');
    }
};
```

- [ ] **Step 3: Run migration**

```bash
php artisan migrate
```

Expected output includes: `...create_baby_names_table ......... running` → `DONE`

- [ ] **Step 4: Commit**

```bash
git add database/migrations/
git commit -m "feat: add baby_names migration"
```

---

## Task 2: BabyName Model

**Files:**
- Create: `app/Models/BabyName.php`

- [ ] **Step 1: Create model**

```bash
php artisan make:model BabyName
```

- [ ] **Step 2: Write model**

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BabyName extends Model
{
    protected $fillable = ['name', 'meaning', 'nakshatra', 'rashi', 'gender', 'language'];
}
```

- [ ] **Step 3: Commit**

```bash
git add app/Models/BabyName.php
git commit -m "feat: add BabyName model"
```

---

## Task 3: BabyNameSeeder — Curated Names Dataset

**Files:**
- Create: `database/seeders/BabyNameSeeder.php`

- [ ] **Step 1: Create seeder**

```bash
php artisan make:seeder BabyNameSeeder
```

- [ ] **Step 2: Write seeder with curated names for all 27 nakshatras**

Replace the seeder content:

```php
<?php

namespace Database\Seeders;

use App\Models\BabyName;
use Illuminate\Database\Seeder;

class BabyNameSeeder extends Seeder
{
    public function run(): void
    {
        BabyName::truncate();

        $names = [
            // Ashwini (Mesha)
            ['name' => 'Chetan', 'meaning' => 'Consciousness, life', 'nakshatra' => 'Ashwini', 'rashi' => 'Mesha', 'gender' => 'male'],
            ['name' => 'Chirag', 'meaning' => 'Lamp, light', 'nakshatra' => 'Ashwini', 'rashi' => 'Mesha', 'gender' => 'male'],
            ['name' => 'Charan', 'meaning' => 'Feet, devotion', 'nakshatra' => 'Ashwini', 'rashi' => 'Mesha', 'gender' => 'male'],
            ['name' => 'Chitra', 'meaning' => 'Painting, brilliant', 'nakshatra' => 'Ashwini', 'rashi' => 'Mesha', 'gender' => 'female'],
            ['name' => 'Chetana', 'meaning' => 'Consciousness, awareness', 'nakshatra' => 'Ashwini', 'rashi' => 'Mesha', 'gender' => 'female'],
            ['name' => 'Lavanya', 'meaning' => 'Grace, beauty', 'nakshatra' => 'Ashwini', 'rashi' => 'Mesha', 'gender' => 'female'],

            // Bharani (Mesha)
            ['name' => 'Lokesh', 'meaning' => 'Lord of the world', 'nakshatra' => 'Bharani', 'rashi' => 'Mesha', 'gender' => 'male'],
            ['name' => 'Lohit', 'meaning' => 'Red, Mars', 'nakshatra' => 'Bharani', 'rashi' => 'Mesha', 'gender' => 'male'],
            ['name' => 'Lalit', 'meaning' => 'Elegant, playful', 'nakshatra' => 'Bharani', 'rashi' => 'Mesha', 'gender' => 'male'],
            ['name' => 'Lata', 'meaning' => 'Creeper, slender', 'nakshatra' => 'Bharani', 'rashi' => 'Mesha', 'gender' => 'female'],
            ['name' => 'Leela', 'meaning' => 'Divine play', 'nakshatra' => 'Bharani', 'rashi' => 'Mesha', 'gender' => 'female'],
            ['name' => 'Lalita', 'meaning' => 'Playful, charming', 'nakshatra' => 'Bharani', 'rashi' => 'Mesha', 'gender' => 'female'],

            // Krittika (Vrishabha)
            ['name' => 'Agastya', 'meaning' => 'Name of a sage, mountain thrower', 'nakshatra' => 'Krittika', 'rashi' => 'Vrishabha', 'gender' => 'male'],
            ['name' => 'Aditya', 'meaning' => 'Son of Aditi, Sun', 'nakshatra' => 'Krittika', 'rashi' => 'Vrishabha', 'gender' => 'male'],
            ['name' => 'Akash', 'meaning' => 'Sky, space', 'nakshatra' => 'Krittika', 'rashi' => 'Vrishabha', 'gender' => 'male'],
            ['name' => 'Ananya', 'meaning' => 'Unique, matchless', 'nakshatra' => 'Krittika', 'rashi' => 'Vrishabha', 'gender' => 'female'],
            ['name' => 'Ishani', 'meaning' => 'Goddess Parvati', 'nakshatra' => 'Krittika', 'rashi' => 'Vrishabha', 'gender' => 'female'],
            ['name' => 'Uma', 'meaning' => 'Light, tranquility', 'nakshatra' => 'Krittika', 'rashi' => 'Vrishabha', 'gender' => 'female'],

            // Rohini (Vrishabha)
            ['name' => 'Om', 'meaning' => 'Sacred syllable, universe', 'nakshatra' => 'Rohini', 'rashi' => 'Vrishabha', 'gender' => 'male'],
            ['name' => 'Varun', 'meaning' => 'God of water, ocean', 'nakshatra' => 'Rohini', 'rashi' => 'Vrishabha', 'gender' => 'male'],
            ['name' => 'Vimal', 'meaning' => 'Pure, clean', 'nakshatra' => 'Rohini', 'rashi' => 'Vrishabha', 'gender' => 'male'],
            ['name' => 'Vani', 'meaning' => 'Speech, Saraswati', 'nakshatra' => 'Rohini', 'rashi' => 'Vrishabha', 'gender' => 'female'],
            ['name' => 'Vidhya', 'meaning' => 'Knowledge, learning', 'nakshatra' => 'Rohini', 'rashi' => 'Vrishabha', 'gender' => 'female'],
            ['name' => 'Varsha', 'meaning' => 'Rain, monsoon', 'nakshatra' => 'Rohini', 'rashi' => 'Vrishabha', 'gender' => 'female'],

            // Mrigashira (Mithuna)
            ['name' => 'Kiran', 'meaning' => 'Ray of light', 'nakshatra' => 'Mrigashira', 'rashi' => 'Mithuna', 'gender' => 'male'],
            ['name' => 'Keshav', 'meaning' => 'Lord Krishna, long-haired', 'nakshatra' => 'Mrigashira', 'rashi' => 'Mithuna', 'gender' => 'male'],
            ['name' => 'Kalyan', 'meaning' => 'Auspicious, welfare', 'nakshatra' => 'Mrigashira', 'rashi' => 'Mithuna', 'gender' => 'male'],
            ['name' => 'Kaveri', 'meaning' => 'Sacred river', 'nakshatra' => 'Mrigashira', 'rashi' => 'Mithuna', 'gender' => 'female'],
            ['name' => 'Kamala', 'meaning' => 'Lotus, Lakshmi', 'nakshatra' => 'Mrigashira', 'rashi' => 'Mithuna', 'gender' => 'female'],
            ['name' => 'Kimaya', 'meaning' => 'Divine, miraculous', 'nakshatra' => 'Mrigashira', 'rashi' => 'Mithuna', 'gender' => 'female'],

            // Ardra (Mithuna)
            ['name' => 'Kunal', 'meaning' => 'Lotus, one who sees beauty', 'nakshatra' => 'Ardra', 'rashi' => 'Mithuna', 'gender' => 'male'],
            ['name' => 'Kumar', 'meaning' => 'Prince, young', 'nakshatra' => 'Ardra', 'rashi' => 'Mithuna', 'gender' => 'male'],
            ['name' => 'Girish', 'meaning' => 'Lord Shiva, mountain lord', 'nakshatra' => 'Ardra', 'rashi' => 'Mithuna', 'gender' => 'male'],
            ['name' => 'Gita', 'meaning' => 'Song, divine scripture', 'nakshatra' => 'Ardra', 'rashi' => 'Mithuna', 'gender' => 'female'],
            ['name' => 'Gauri', 'meaning' => 'White, goddess Parvati', 'nakshatra' => 'Ardra', 'rashi' => 'Mithuna', 'gender' => 'female'],
            ['name' => 'Jhanvi', 'meaning' => 'River Ganga', 'nakshatra' => 'Ardra', 'rashi' => 'Mithuna', 'gender' => 'female'],

            // Punarvasu (Karka)
            ['name' => 'Kedar', 'meaning' => 'Mountain, Lord Shiva', 'nakshatra' => 'Punarvasu', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Hari', 'meaning' => 'Lord Vishnu, green', 'nakshatra' => 'Punarvasu', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Hemant', 'meaning' => 'Winter season, gold', 'nakshatra' => 'Punarvasu', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Hema', 'meaning' => 'Gold, golden', 'nakshatra' => 'Punarvasu', 'rashi' => 'Karka', 'gender' => 'female'],
            ['name' => 'Harini', 'meaning' => 'Deer, graceful', 'nakshatra' => 'Punarvasu', 'rashi' => 'Karka', 'gender' => 'female'],
            ['name' => 'Ketaki', 'meaning' => 'Fragrant flower', 'nakshatra' => 'Punarvasu', 'rashi' => 'Karka', 'gender' => 'female'],

            // Pushya (Karka)
            ['name' => 'Harsh', 'meaning' => 'Joy, happiness', 'nakshatra' => 'Pushya', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Hemang', 'meaning' => 'One with golden body', 'nakshatra' => 'Pushya', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Daksh', 'meaning' => 'Capable, talented', 'nakshatra' => 'Pushya', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Hansa', 'meaning' => 'Swan, graceful', 'nakshatra' => 'Pushya', 'rashi' => 'Karka', 'gender' => 'female'],
            ['name' => 'Damini', 'meaning' => 'Lightning, powerful', 'nakshatra' => 'Pushya', 'rashi' => 'Karka', 'gender' => 'female'],
            ['name' => 'Diya', 'meaning' => 'Lamp, light', 'nakshatra' => 'Pushya', 'rashi' => 'Karka', 'gender' => 'female'],

            // Ashlesha (Karka)
            ['name' => 'Dinesh', 'meaning' => 'Lord of the day, Sun', 'nakshatra' => 'Ashlesha', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Divakar', 'meaning' => 'Sun, maker of day', 'nakshatra' => 'Ashlesha', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Dev', 'meaning' => 'God, divine', 'nakshatra' => 'Ashlesha', 'rashi' => 'Karka', 'gender' => 'male'],
            ['name' => 'Deepa', 'meaning' => 'Light, lamp', 'nakshatra' => 'Ashlesha', 'rashi' => 'Karka', 'gender' => 'female'],
            ['name' => 'Divya', 'meaning' => 'Divine, heavenly', 'nakshatra' => 'Ashlesha', 'rashi' => 'Karka', 'gender' => 'female'],
            ['name' => 'Drishti', 'meaning' => 'Vision, sight', 'nakshatra' => 'Ashlesha', 'rashi' => 'Karka', 'gender' => 'female'],

            // Magha (Simha)
            ['name' => 'Madhav', 'meaning' => 'Lord Krishna, sweet', 'nakshatra' => 'Magha', 'rashi' => 'Simha', 'gender' => 'male'],
            ['name' => 'Mayur', 'meaning' => 'Peacock', 'nakshatra' => 'Magha', 'rashi' => 'Simha', 'gender' => 'male'],
            ['name' => 'Mohan', 'meaning' => 'Charming, Lord Krishna', 'nakshatra' => 'Magha', 'rashi' => 'Simha', 'gender' => 'male'],
            ['name' => 'Madhuri', 'meaning' => 'Sweet, melodious', 'nakshatra' => 'Magha', 'rashi' => 'Simha', 'gender' => 'female'],
            ['name' => 'Meena', 'meaning' => 'Fish, Pisces', 'nakshatra' => 'Magha', 'rashi' => 'Simha', 'gender' => 'female'],
            ['name' => 'Manisha', 'meaning' => 'Desire, goddess of mind', 'nakshatra' => 'Magha', 'rashi' => 'Simha', 'gender' => 'female'],

            // Purva Phalguni (Simha)
            ['name' => 'Tarun', 'meaning' => 'Young, youthful', 'nakshatra' => 'Purva Phalguni', 'rashi' => 'Simha', 'gender' => 'male'],
            ['name' => 'Tej', 'meaning' => 'Brilliance, splendor', 'nakshatra' => 'Purva Phalguni', 'rashi' => 'Simha', 'gender' => 'male'],
            ['name' => 'Tilak', 'meaning' => 'Auspicious mark, ornament', 'nakshatra' => 'Purva Phalguni', 'rashi' => 'Simha', 'gender' => 'male'],
            ['name' => 'Tanvi', 'meaning' => 'Slender, beautiful', 'nakshatra' => 'Purva Phalguni', 'rashi' => 'Simha', 'gender' => 'female'],
            ['name' => 'Tara', 'meaning' => 'Star, goddess', 'nakshatra' => 'Purva Phalguni', 'rashi' => 'Simha', 'gender' => 'female'],
            ['name' => 'Trisha', 'meaning' => 'Thirst, desire', 'nakshatra' => 'Purva Phalguni', 'rashi' => 'Simha', 'gender' => 'female'],

            // Uttara Phalguni (Kanya)
            ['name' => 'Parag', 'meaning' => 'Pollen, fragrance', 'nakshatra' => 'Uttara Phalguni', 'rashi' => 'Kanya', 'gender' => 'male'],
            ['name' => 'Pavan', 'meaning' => 'Wind, pure', 'nakshatra' => 'Uttara Phalguni', 'rashi' => 'Kanya', 'gender' => 'male'],
            ['name' => 'Pranav', 'meaning' => 'Sacred syllable Om', 'nakshatra' => 'Uttara Phalguni', 'rashi' => 'Kanya', 'gender' => 'male'],
            ['name' => 'Pari', 'meaning' => 'Fairy, angel', 'nakshatra' => 'Uttara Phalguni', 'rashi' => 'Kanya', 'gender' => 'female'],
            ['name' => 'Priya', 'meaning' => 'Beloved, dear', 'nakshatra' => 'Uttara Phalguni', 'rashi' => 'Kanya', 'gender' => 'female'],
            ['name' => 'Pooja', 'meaning' => 'Prayer, worship', 'nakshatra' => 'Uttara Phalguni', 'rashi' => 'Kanya', 'gender' => 'female'],

            // Hasta (Kanya)
            ['name' => 'Nakul', 'meaning' => 'Mongoose, Pandava hero', 'nakshatra' => 'Hasta', 'rashi' => 'Kanya', 'gender' => 'male'],
            ['name' => 'Nandan', 'meaning' => 'Joyful, son', 'nakshatra' => 'Hasta', 'rashi' => 'Kanya', 'gender' => 'male'],
            ['name' => 'Shashankar', 'meaning' => 'Moon, Shiva', 'nakshatra' => 'Hasta', 'rashi' => 'Kanya', 'gender' => 'male'],
            ['name' => 'Nisha', 'meaning' => 'Night, dream', 'nakshatra' => 'Hasta', 'rashi' => 'Kanya', 'gender' => 'female'],
            ['name' => 'Purnima', 'meaning' => 'Full moon', 'nakshatra' => 'Hasta', 'rashi' => 'Kanya', 'gender' => 'female'],
            ['name' => 'Sharada', 'meaning' => 'Goddess Saraswati, autumn', 'nakshatra' => 'Hasta', 'rashi' => 'Kanya', 'gender' => 'female'],

            // Chitra (Tula)
            ['name' => 'Raghav', 'meaning' => 'Lord Rama, of Raghu clan', 'nakshatra' => 'Chitra', 'rashi' => 'Tula', 'gender' => 'male'],
            ['name' => 'Rajan', 'meaning' => 'King, ruler', 'nakshatra' => 'Chitra', 'rashi' => 'Tula', 'gender' => 'male'],
            ['name' => 'Rohit', 'meaning' => 'Red, first rays of sun', 'nakshatra' => 'Chitra', 'rashi' => 'Tula', 'gender' => 'male'],
            ['name' => 'Radha', 'meaning' => 'Success, beloved of Krishna', 'nakshatra' => 'Chitra', 'rashi' => 'Tula', 'gender' => 'female'],
            ['name' => 'Riya', 'meaning' => 'Singer, graceful', 'nakshatra' => 'Chitra', 'rashi' => 'Tula', 'gender' => 'female'],
            ['name' => 'Rekha', 'meaning' => 'Line, stroke', 'nakshatra' => 'Chitra', 'rashi' => 'Tula', 'gender' => 'female'],

            // Swati (Tula)
            ['name' => 'Rudra', 'meaning' => 'Lord Shiva, fierce', 'nakshatra' => 'Swati', 'rashi' => 'Tula', 'gender' => 'male'],
            ['name' => 'Rohan', 'meaning' => 'Ascending, growing', 'nakshatra' => 'Swati', 'rashi' => 'Tula', 'gender' => 'male'],
            ['name' => 'Tanay', 'meaning' => 'Son', 'nakshatra' => 'Swati', 'rashi' => 'Tula', 'gender' => 'male'],
            ['name' => 'Rupa', 'meaning' => 'Beauty, form', 'nakshatra' => 'Swati', 'rashi' => 'Tula', 'gender' => 'female'],
            ['name' => 'Revathi', 'meaning' => 'Prosperous, star name', 'nakshatra' => 'Swati', 'rashi' => 'Tula', 'gender' => 'female'],
            ['name' => 'Taruna', 'meaning' => 'Young, youthful', 'nakshatra' => 'Swati', 'rashi' => 'Tula', 'gender' => 'female'],

            // Vishakha (Vrishchika)
            ['name' => 'Tejas', 'meaning' => 'Brilliance, sharpness', 'nakshatra' => 'Vishakha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Trivikram', 'meaning' => 'Lord Vishnu, three strides', 'nakshatra' => 'Vishakha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Tushar', 'meaning' => 'Frost, snow', 'nakshatra' => 'Vishakha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Trupti', 'meaning' => 'Satisfaction, contentment', 'nakshatra' => 'Vishakha', 'rashi' => 'Vrishchika', 'gender' => 'female'],
            ['name' => 'Tejasvi', 'meaning' => 'Brilliant, radiant', 'nakshatra' => 'Vishakha', 'rashi' => 'Vrishchika', 'gender' => 'female'],
            ['name' => 'Tulasi', 'meaning' => 'Sacred basil plant', 'nakshatra' => 'Vishakha', 'rashi' => 'Vrishchika', 'gender' => 'female'],

            // Anuradha (Vrishchika)
            ['name' => 'Nishant', 'meaning' => 'Dawn, end of night', 'nakshatra' => 'Anuradha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Naveen', 'meaning' => 'New, modern', 'nakshatra' => 'Anuradha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Nikhil', 'meaning' => 'Complete, whole', 'nakshatra' => 'Anuradha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Nandini', 'meaning' => 'Joyful, daughter', 'nakshatra' => 'Anuradha', 'rashi' => 'Vrishchika', 'gender' => 'female'],
            ['name' => 'Neha', 'meaning' => 'Love, rain', 'nakshatra' => 'Anuradha', 'rashi' => 'Vrishchika', 'gender' => 'female'],
            ['name' => 'Nidhi', 'meaning' => 'Treasure, wealth', 'nakshatra' => 'Anuradha', 'rashi' => 'Vrishchika', 'gender' => 'female'],

            // Jyeshtha (Vrishchika)
            ['name' => 'Yash', 'meaning' => 'Fame, glory', 'nakshatra' => 'Jyeshtha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Yogesh', 'meaning' => 'Lord of yoga, Shiva', 'nakshatra' => 'Jyeshtha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Yuvraj', 'meaning' => 'Crown prince', 'nakshatra' => 'Jyeshtha', 'rashi' => 'Vrishchika', 'gender' => 'male'],
            ['name' => 'Yamuna', 'meaning' => 'Sacred river', 'nakshatra' => 'Jyeshtha', 'rashi' => 'Vrishchika', 'gender' => 'female'],
            ['name' => 'Yashoda', 'meaning' => 'Mother of Krishna, giver of fame', 'nakshatra' => 'Jyeshtha', 'rashi' => 'Vrishchika', 'gender' => 'female'],
            ['name' => 'Yuvati', 'meaning' => 'Young woman', 'nakshatra' => 'Jyeshtha', 'rashi' => 'Vrishchika', 'gender' => 'female'],

            // Mula (Dhanu)
            ['name' => 'Bhuvan', 'meaning' => 'World, universe', 'nakshatra' => 'Mula', 'rashi' => 'Dhanu', 'gender' => 'male'],
            ['name' => 'Bharat', 'meaning' => 'India, fire tended', 'nakshatra' => 'Mula', 'rashi' => 'Dhanu', 'gender' => 'male'],
            ['name' => 'Bhavik', 'meaning' => 'Devoted, pious', 'nakshatra' => 'Mula', 'rashi' => 'Dhanu', 'gender' => 'male'],
            ['name' => 'Bhavna', 'meaning' => 'Feeling, emotion', 'nakshatra' => 'Mula', 'rashi' => 'Dhanu', 'gender' => 'female'],
            ['name' => 'Bhumi', 'meaning' => 'Earth, ground', 'nakshatra' => 'Mula', 'rashi' => 'Dhanu', 'gender' => 'female'],
            ['name' => 'Bhoomi', 'meaning' => 'Earth, goddess', 'nakshatra' => 'Mula', 'rashi' => 'Dhanu', 'gender' => 'female'],

            // Purva Ashadha (Dhanu)
            ['name' => 'Dhruv', 'meaning' => 'Pole star, steadfast', 'nakshatra' => 'Purva Ashadha', 'rashi' => 'Dhanu', 'gender' => 'male'],
            ['name' => 'Phanindra', 'meaning' => 'Lord of serpents, Shiva', 'nakshatra' => 'Purva Ashadha', 'rashi' => 'Dhanu', 'gender' => 'male'],
            ['name' => 'Dhanush', 'meaning' => 'Bow, archer', 'nakshatra' => 'Purva Ashadha', 'rashi' => 'Dhanu', 'gender' => 'male'],
            ['name' => 'Dharini', 'meaning' => 'Earth, bearer', 'nakshatra' => 'Purva Ashadha', 'rashi' => 'Dhanu', 'gender' => 'female'],
            ['name' => 'Phalguni', 'meaning' => 'Born in Phalguna month', 'nakshatra' => 'Purva Ashadha', 'rashi' => 'Dhanu', 'gender' => 'female'],
            ['name' => 'Dhanvi', 'meaning' => 'Wealthy, prosperous', 'nakshatra' => 'Purva Ashadha', 'rashi' => 'Dhanu', 'gender' => 'female'],

            // Uttara Ashadha (Makara)
            ['name' => 'Jatin', 'meaning' => 'Devoted to God, ascetic', 'nakshatra' => 'Uttara Ashadha', 'rashi' => 'Makara', 'gender' => 'male'],
            ['name' => 'Jayant', 'meaning' => 'Victorious, son of Indra', 'nakshatra' => 'Uttara Ashadha', 'rashi' => 'Makara', 'gender' => 'male'],
            ['name' => 'Jagat', 'meaning' => 'Universe, world', 'nakshatra' => 'Uttara Ashadha', 'rashi' => 'Makara', 'gender' => 'male'],
            ['name' => 'Jaya', 'meaning' => 'Victory, triumphant', 'nakshatra' => 'Uttara Ashadha', 'rashi' => 'Makara', 'gender' => 'female'],
            ['name' => 'Jahnavi', 'meaning' => 'River Ganga', 'nakshatra' => 'Uttara Ashadha', 'rashi' => 'Makara', 'gender' => 'female'],
            ['name' => 'Jimuta', 'meaning' => 'Cloud, born of cloud', 'nakshatra' => 'Uttara Ashadha', 'rashi' => 'Makara', 'gender' => 'female'],

            // Shravana (Makara)
            ['name' => 'Sanjay', 'meaning' => 'Victorious, triumphant', 'nakshatra' => 'Shravana', 'rashi' => 'Makara', 'gender' => 'male'],
            ['name' => 'Shashank', 'meaning' => 'Moon, hare-marked', 'nakshatra' => 'Shravana', 'rashi' => 'Makara', 'gender' => 'male'],
            ['name' => 'Shreyas', 'meaning' => 'Auspicious, superior', 'nakshatra' => 'Shravana', 'rashi' => 'Makara', 'gender' => 'male'],
            ['name' => 'Shravani', 'meaning' => 'Born in Shravana month', 'nakshatra' => 'Shravana', 'rashi' => 'Makara', 'gender' => 'female'],
            ['name' => 'Shreya', 'meaning' => 'Auspicious, best', 'nakshatra' => 'Shravana', 'rashi' => 'Makara', 'gender' => 'female'],
            ['name' => 'Shruti', 'meaning' => 'Heard, divine knowledge', 'nakshatra' => 'Shravana', 'rashi' => 'Makara', 'gender' => 'female'],

            // Dhanishtha (Kumbha)
            ['name' => 'Ganesh', 'meaning' => 'Lord of multitudes, elephant god', 'nakshatra' => 'Dhanishtha', 'rashi' => 'Kumbha', 'gender' => 'male'],
            ['name' => 'Gaurav', 'meaning' => 'Pride, honor', 'nakshatra' => 'Dhanishtha', 'rashi' => 'Kumbha', 'gender' => 'male'],
            ['name' => 'Girija', 'meaning' => 'Mountain-born, Parvati', 'nakshatra' => 'Dhanishtha', 'rashi' => 'Kumbha', 'gender' => 'male'],
            ['name' => 'Geetanjali', 'meaning' => 'Offering of songs', 'nakshatra' => 'Dhanishtha', 'rashi' => 'Kumbha', 'gender' => 'female'],
            ['name' => 'Gayatri', 'meaning' => 'Sacred Vedic hymn', 'nakshatra' => 'Dhanishtha', 'rashi' => 'Kumbha', 'gender' => 'female'],
            ['name' => 'Gouri', 'meaning' => 'Fair, Goddess Parvati', 'nakshatra' => 'Dhanishtha', 'rashi' => 'Kumbha', 'gender' => 'female'],

            // Shatabhisha (Kumbha)
            ['name' => 'Sagar', 'meaning' => 'Ocean, sea', 'nakshatra' => 'Shatabhisha', 'rashi' => 'Kumbha', 'gender' => 'male'],
            ['name' => 'Sachin', 'meaning' => 'Pure existence, truth', 'nakshatra' => 'Shatabhisha', 'rashi' => 'Kumbha', 'gender' => 'male'],
            ['name' => 'Suresh', 'meaning' => 'Lord of gods, Indra', 'nakshatra' => 'Shatabhisha', 'rashi' => 'Kumbha', 'gender' => 'male'],
            ['name' => 'Savita', 'meaning' => 'Sun, creator', 'nakshatra' => 'Shatabhisha', 'rashi' => 'Kumbha', 'gender' => 'female'],
            ['name' => 'Sachi', 'meaning' => 'True, wife of Indra', 'nakshatra' => 'Shatabhisha', 'rashi' => 'Kumbha', 'gender' => 'female'],
            ['name' => 'Sudha', 'meaning' => 'Nectar, ambrosia', 'nakshatra' => 'Shatabhisha', 'rashi' => 'Kumbha', 'gender' => 'female'],

            // Purva Bhadrapada (Meena)
            ['name' => 'Sehaj', 'meaning' => 'Natural, easy', 'nakshatra' => 'Purva Bhadrapada', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Dakshesh', 'meaning' => 'Lord of Daksha', 'nakshatra' => 'Purva Bhadrapada', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Dabhit', 'meaning' => 'Courageous', 'nakshatra' => 'Purva Bhadrapada', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Sehana', 'meaning' => 'Patience, endurance', 'nakshatra' => 'Purva Bhadrapada', 'rashi' => 'Meena', 'gender' => 'female'],
            ['name' => 'Disha', 'meaning' => 'Direction, path', 'nakshatra' => 'Purva Bhadrapada', 'rashi' => 'Meena', 'gender' => 'female'],
            ['name' => 'Diksha', 'meaning' => 'Initiation, dedication', 'nakshatra' => 'Purva Bhadrapada', 'rashi' => 'Meena', 'gender' => 'female'],

            // Uttara Bhadrapada (Meena)
            ['name' => 'Dushyant', 'meaning' => 'Destroyer of evil', 'nakshatra' => 'Uttara Bhadrapada', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Tharun', 'meaning' => 'Youthful, tender', 'nakshatra' => 'Uttara Bhadrapada', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Jambavan', 'meaning' => 'Bear king, wise elder', 'nakshatra' => 'Uttara Bhadrapada', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Devyani', 'meaning' => 'Chariot of the gods', 'nakshatra' => 'Uttara Bhadrapada', 'rashi' => 'Meena', 'gender' => 'female'],
            ['name' => 'Thara', 'meaning' => 'Star, savior', 'nakshatra' => 'Uttara Bhadrapada', 'rashi' => 'Meena', 'gender' => 'female'],
            ['name' => 'Jijabai', 'meaning' => 'Victorious, mother of Shivaji', 'nakshatra' => 'Uttara Bhadrapada', 'rashi' => 'Meena', 'gender' => 'female'],

            // Revati (Meena)
            ['name' => 'Devesh', 'meaning' => 'Lord of gods', 'nakshatra' => 'Revati', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Deepak', 'meaning' => 'Lamp, illuminating', 'nakshatra' => 'Revati', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Chandra', 'meaning' => 'Moon, radiant', 'nakshatra' => 'Revati', 'rashi' => 'Meena', 'gender' => 'male'],
            ['name' => 'Devika', 'meaning' => 'Little goddess', 'nakshatra' => 'Revati', 'rashi' => 'Meena', 'gender' => 'female'],
            ['name' => 'Chandrika', 'meaning' => 'Moonlight', 'nakshatra' => 'Revati', 'rashi' => 'Meena', 'gender' => 'female'],
            ['name' => 'Charita', 'meaning' => 'Good character, virtuous', 'nakshatra' => 'Revati', 'rashi' => 'Meena', 'gender' => 'female'],
        ];

        foreach ($names as $name) {
            BabyName::create(array_merge($name, ['language' => 'Sanskrit']));
        }
    }
}
```

- [ ] **Step 3: Run seeder**

```bash
php artisan db:seed --class=BabyNameSeeder
```

Expected: no errors, 162 records inserted.

- [ ] **Step 4: Verify data**

```bash
php artisan tinker --execute="echo App\Models\BabyName::count();"
```

Expected output: `162`

- [ ] **Step 5: Commit**

```bash
git add database/seeders/BabyNameSeeder.php
git commit -m "feat: seed baby_names with curated dataset for all 27 nakshatras"
```

---

## Task 4: BabyNameService

**Files:**
- Create: `app/Services/BabyNameService.php`

- [ ] **Step 1: Create service file**

```bash
mkdir -p app/Services
touch app/Services/BabyNameService.php
```

- [ ] **Step 2: Write service**

```php
<?php

namespace App\Services;

use App\Models\BabyName;
use Illuminate\Support\Collection;

class BabyNameService
{
    public function generate(string $nakshatra, string $gender): Collection
    {
        $results = BabyName::where('nakshatra', $nakshatra)
            ->where(function ($query) use ($gender) {
                $query->where('gender', $gender)
                      ->orWhere('gender', 'neutral');
            })
            ->limit(10)
            ->get(['name', 'meaning', 'nakshatra', 'rashi', 'gender']);

        return $results;
    }
}
```

- [ ] **Step 3: Verify service in tinker**

```bash
php artisan tinker
```

Then run:
```php
$service = new App\Services\BabyNameService();
$results = $service->generate('Ashwini', 'male');
echo $results->count();   // expected: up to 3
echo $results->first()->name;
exit;
```

- [ ] **Step 4: Commit**

```bash
git add app/Services/BabyNameService.php
git commit -m "feat: add BabyNameService for db-based name lookup"
```

---

## Task 5: Controller + Route

**Files:**
- Create: `app/Http/Controllers/BabyNameController.php`
- Modify: `routes/api.php`

- [ ] **Step 1: Create controller**

```bash
php artisan make:controller BabyNameController
```

- [ ] **Step 2: Write controller**

```php
<?php

namespace App\Http\Controllers;

use App\Services\BabyNameService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BabyNameController extends Controller
{
    public function __construct(private BabyNameService $service) {}

    public function generate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nakshatra' => 'required|string',
            'gender'    => 'required|in:male,female',
            'rashi'     => 'required|string',
            'fatherName'     => 'nullable|string',
            'motherName'     => 'nullable|string',
            'date'           => 'nullable|string',
            'time'           => 'nullable|string',
            'locationCoords' => 'nullable|string',
        ]);

        $names = $this->service->generate($validated['nakshatra'], $validated['gender']);

        return response()->json(['names' => $names]);
    }
}
```

- [ ] **Step 3: Register route in routes/api.php**

Open `routes/api.php` and add this line (outside any auth middleware group):

```php
Route::post('/baby-names/generate', [\App\Http\Controllers\BabyNameController::class, 'generate']);
```

- [ ] **Step 4: Test endpoint**

```bash
curl -X POST http://127.0.0.1:8000/api/baby-names/generate \
  -H "Content-Type: application/json" \
  -d '{"nakshatra":"Ashwini","gender":"male","rashi":"Mesha"}'
```

Expected response:
```json
{
  "names": [
    {"name":"Chetan","meaning":"Consciousness, life","nakshatra":"Ashwini","rashi":"Mesha","gender":"male"},
    ...
  ]
}
```

- [ ] **Step 5: Commit**

```bash
git add app/Http/Controllers/BabyNameController.php routes/api.php
git commit -m "feat: add BabyNameController and public POST /api/baby-names/generate route"
```

---

## Task 6: Frontend — TypeScript Types

**Files:**
- Create: `src/types/tools/baby-names-types.ts`

- [ ] **Step 1: Create types file**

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

- [ ] **Step 2: Commit**

```bash
git add src/types/tools/baby-names-types.ts
git commit -m "feat: add TypeScript types for baby names feature"
```

---

## Task 7: Frontend — RTK Query Mutation

**Files:**
- Modify: `src/store/tools/api/tools-api.ts`

- [ ] **Step 1: Add import and mutation**

Open `src/store/tools/api/tools-api.ts`. Add the import at the top:

```typescript
import type { BabyNamesRequest, BabyNamesResponse } from '@/types/tools/baby-names-types';
```

Inside the `injectEndpoints` `endpoints` callback, add after `getMangalDosh`:

```typescript
generateBabyNames: builder.mutation<BabyNamesResponse, BabyNamesRequest>({
    query: (body) => ({
        url: '/baby-names/generate',
        method: 'POST',
        data: body,
    }),
}),
```

- [ ] **Step 2: Export the hook**

In the export line at the bottom of the file, add `useGenerateBabyNamesMutation`:

```typescript
export const {
    useLazyGetKundliMatchQuery,
    useLoveCalculatorMutation,
    useGetVedikaKundliMatchMutation,
    useGetMangalDoshMutation,
    useGenerateBabyNamesMutation,
} = toolsApi;
```

- [ ] **Step 3: Commit**

```bash
git add src/store/tools/api/tools-api.ts
git commit -m "feat: add generateBabyNames RTK Query mutation"
```

---

## Task 8: Frontend — BabyNameFinderPage (compute nakshatra, call API)

**Files:**
- Modify: `src/features/tools/pages/BabyNameFinderPage.tsx`

**Context:** The page already collects `form.date` (YYYY-MM-DD), `form.time` (HH:mm), `form.locationCoords` ("lat,lon"), and `form.gender`. We need to:
1. Import nakshatra/rashi helpers
2. On button click, compute nakshatra + rashi, call the API mutation, then navigate to results with the API response data.

`nakshatraNames` from `panchangam-js` returns names like `'Ashwini'`, `'Bharani'`, etc. — matching the DB. Rashi is derived from nakshatra index using a fixed mapping array.

- [ ] **Step 1: Replace the full file content**

```typescript
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { getPanchangam, Observer, nakshatraNames } from '@ishubhamx/panchangam-js';
import { getTimezoneOffsetFromCoords } from '@/utils/common-utils';
import { useGenerateBabyNamesMutation } from '@/store/tools/api/tools-api';

const RASHI_NAMES = [
    'Mesha', 'Vrishabha', 'Mithuna', 'Karka',
    'Simha', 'Kanya', 'Tula', 'Vrishchika',
    'Dhanu', 'Makara', 'Kumbha', 'Meena',
];

// Each index = nakshatra index (0–26), value = rashi index (0–11)
const NAKSHATRA_TO_RASHI_INDEX = [
    0, 0, 1, 1, 2, 2, 3, 3, 3,  // Ashwini–Ashlesha
    4, 4, 5, 5, 6, 6, 7, 7, 7,  // Magha–Jyeshtha
    8, 8, 9, 9, 10, 10, 11, 11, 11, // Mula–Revati
];

interface FormState {
    fatherName: string;
    motherName: string;
    date: string;
    time: string;
    locationDisplay: string;
    locationCoords: string;
    gender: 'male' | 'female' | '';
}

export default function BabyNameFinderPage() {
    const navigate = useNavigate();
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const debounceRef = useRef<any>(null);
    const [generateBabyNames] = useGenerateBabyNamesMutation();

    const [form, setForm] = useState<FormState>({
        fatherName: '',
        motherName: '',
        date: '',
        time: '',
        locationDisplay: '',
        locationCoords: '',
        gender: '',
    });

    const formatForUI = (dateString: string) => {
        if (!dateString) return '';
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
    };

    const fetchSuggestions = async (query: string) => {
        if (!query || query.length < 3) { setSuggestions([]); return; }
        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5`
            );
            setSuggestions(await res.json());
        } catch {
            // silently ignore
        }
    };

    const handleLocationChange = (val: string) => {
        setForm(f => ({ ...f, locationDisplay: val, locationCoords: '' }));
        setShowSuggestions(true);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 500);
    };

    const computeNakshatraRashi = (): { nakshatra: string; rashi: string } | null => {
        const [lat, lon] = form.locationCoords.split(',').map(Number);
        const tzInfo = getTimezoneOffsetFromCoords(String(lat), String(lon));
        if (!tzInfo) return null;

        const offsetMinutes = parseFloat(tzInfo.offset) * 60;
        const [hours, minutes] = form.time.split(':').map(Number);
        const [year, month, day] = form.date.split('-').map(Number);
        const birthDate = new Date(year, month - 1, day, hours, minutes, 0);

        const observer = new Observer(lat, lon, 0);
        const data = getPanchangam(birthDate, observer, { timezoneOffset: offsetMinutes });

        const nakshatraIndex = data.nakshatra;
        const nakshatra = nakshatraNames[nakshatraIndex];
        const rashi = RASHI_NAMES[NAKSHATRA_TO_RASHI_INDEX[nakshatraIndex]];

        return { nakshatra, rashi };
    };

    const handleGenerate = async () => {
        setError(null);
        const computed = computeNakshatraRashi();
        if (!computed) {
            setError('Could not determine nakshatra from birth details. Please check location.');
            return;
        }
        setIsLoading(true);
        try {
            const result = await generateBabyNames({
                ...form,
                gender: form.gender as 'male' | 'female',
                nakshatra: computed.nakshatra,
                rashi: computed.rashi,
            }).unwrap();
            navigate('/tools/baby-names/results', { state: { names: result.names, nakshatra: computed.nakshatra, rashi: computed.rashi } });
        } catch {
            setError('Failed to fetch names. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const isReady = !!(form.date && form.time && form.locationCoords && form.gender);
    const inputClass = 'w-full h-[48px] rounded-xl border border-[#efe5d5] bg-[#FDFBF7] outline-none text-[15px] focus:border-[#D4AF37]';

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10">
            <style>{`
                input[type="time"]::-webkit-calendar-picker-indicator {
                    display: none;
                    -webkit-appearance: none;
                }
            `}</style>

            <header className="flex items-center gap-3 px-5 py-4 z-20 sticky top-0 bg-[#F5ECE4]">
                <button onClick={() => navigate(-1)} className="p-1">
                    <ChevronLeft size={28} className="text-[#BCAAA0]" />
                </button>
                <p className="text-md font-semibold text-text-primary font-serif">Baby Name Finder</p>
            </header>

            <div className="px-5 mt-4 flex flex-col gap-4">
                <div className="bg-white rounded-[20px] p-5 flex flex-col gap-5">

                    {/* Parent Details */}
                    <div>
                        <h2 className="text-[16px] leading-6 font-normal font-serif text-[#1A1A1A] mb-4">Parent Details</h2>
                        <div className="space-y-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">Father's Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter name"
                                    className={`${inputClass} px-4`}
                                    value={form.fatherName}
                                    onChange={e => setForm(f => ({ ...f, fatherName: e.target.value }))}
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">Mother's Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter name"
                                    className={`${inputClass} px-4`}
                                    value={form.motherName}
                                    onChange={e => setForm(f => ({ ...f, motherName: e.target.value }))}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Baby Details */}
                    <div>
                        <h2 className="text-[16px] leading-6 font-normal font-serif text-[#1A1A1A] mb-4">Baby Details</h2>
                        <div className="space-y-4">

                            {/* Date of Birth */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[12px] leading-4 font-medium text-[#757575]">Date of Birth</label>
                                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                                    <PopoverTrigger asChild>
                                        <div className="relative cursor-pointer">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">
                                                <CalendarIcon size={18} color='#D49E6A' />
                                            </span>
                                            <input
                                                type="text"
                                                placeholder="Select date"
                                                value={form.date ? formatForUI(form.date) : ''}
                                                readOnly
                                                className={`${inputClass} pl-11 pr-4 cursor-pointer`}
                                                onClick={() => setCalendarOpen(true)}
                                            />
                                        </div>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={form.date ? new Date(form.date) : undefined}
                                            onSelect={date => {
                                                if (date) {
                                                    const d = new Date(date);
                                                    const y = d.getFullYear();
                                                    const m = String(d.getMonth() + 1).padStart(2, '0');
                                                    const day = String(d.getDate()).padStart(2, '0');
                                                    setForm(f => ({ ...f, date: `${y}-${m}-${day}` }));
                                                    setCalendarOpen(false);
                                                }
                                            }}
                                            className="rounded-md border shadow-sm bg-white"
                                            captionLayout="dropdown"
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            {/* Time of Birth */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[12px] leading-4 font-medium text-[#757575]">Time of Birth</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37] pointer-events-none">
                                        <Clock size={18} color='#D49E6A' />
                                    </span>
                                    <input
                                        type="time"
                                        className={`${inputClass} pl-11 pr-4 cursor-pointer`}
                                        value={form.time}
                                        onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                                        onClick={e => {
                                            try {
                                                if ('showPicker' in HTMLInputElement.prototype) {
                                                    (e.target as HTMLInputElement).showPicker();
                                                }
                                            } catch { /* ignore */ }
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Place of Birth */}
                            <div className="flex flex-col gap-1.5 relative">
                                <label className="text-[12px] leading-4 font-medium text-[#757575]">Place of Birth</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">
                                        <MapPin size={18} color='#D49E6A' />
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Search location"
                                        className={`${inputClass} pl-11 pr-4`}
                                        value={form.locationDisplay}
                                        onChange={e => handleLocationChange(e.target.value)}
                                        onFocus={() => setShowSuggestions(true)}
                                        autoComplete="off"
                                    />
                                </div>
                                {showSuggestions && suggestions.length > 0 && (
                                    <div className="absolute top-[75px] left-0 w-full bg-white border border-[#EFE5D5] rounded-xl shadow-lg z-50 overflow-hidden max-h-[200px] overflow-y-auto">
                                        {suggestions.map((s, i) => (
                                            <div
                                                key={i}
                                                className="px-4 py-3 hover:bg-[#FDFBF7] cursor-pointer text-[14px] text-text-primary border-b border-[#EFE5D5] last:border-0"
                                                onClick={() => {
                                                    setForm(f => ({
                                                        ...f,
                                                        locationDisplay: s.display_name,
                                                        locationCoords: `${s.lat},${s.lon}`,
                                                    }));
                                                    setShowSuggestions(false);
                                                }}
                                            >
                                                {s.display_name}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Gender */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[13px] text-text-secondary font-medium">Gender</label>
                                <div className="flex gap-3">
                                    {(['male', 'female'] as const).map(g => (
                                        <div
                                            key={g}
                                            role="button"
                                            tabIndex={0}
                                            onClick={() => setForm(f => ({ ...f, gender: g }))}
                                            onKeyDown={e => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    setForm(f => ({ ...f, gender: g }));
                                                }
                                            }}
                                            className={`w-30 h-11 rounded-xl text-[14px] font-medium transition-colors border flex items-center justify-center cursor-pointer ${
                                                form.gender === g
                                                    ? 'bg-[#D49E6A] border-[#D49E6A] text-white'
                                                    : 'bg-transparent border-[#E7E0DA] text-text-primary'
                                            }`}
                                        >
                                            {g.charAt(0).toUpperCase() + g.slice(1)}
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {error && (
                    <p className="text-red-500 text-sm text-center">{error}</p>
                )}

                {/* Generate Button */}
                <button
                    disabled={!isReady || isLoading}
                    onClick={handleGenerate}
                    className="w-full h-[52px] font-serif rounded-xl bg-[#362F2B] text-white font-medium text-sm shadow-lg tracking-wider flex items-center justify-center transition-all active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none"
                >
                    {isLoading ? 'Generating...' : 'Generate Baby Names'}
                </button>
            </div>
        </div>
    );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/features/tools/pages/BabyNameFinderPage.tsx
git commit -m "feat: compute nakshatra/rashi and call baby names API on generate"
```

---

## Task 9: Frontend — BabyNamesResultPage (render real data)

**Files:**
- Modify: `src/features/tools/pages/BabyNamesResultPage.tsx`

**Context:** The page receives navigation state `{ names: BabyName[], nakshatra: string, rashi: string }` via `useLocation()`. Replace `MOCK_NAMES` with this real data. Show a fallback if names is empty.

- [ ] **Step 1: Replace file content**

```typescript
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Sparkles } from 'lucide-react';
import type { BabyName } from '@/types/tools/baby-names-types';

interface LocationState {
    names: BabyName[];
    nakshatra: string;
    rashi: string;
}

export default function BabyNamesResultPage() {
    const navigate = useNavigate();
    const { state } = useLocation() as { state: LocationState };
    const names: BabyName[] = state?.names ?? [];

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10">
            <header className="flex items-center gap-3 px-5 py-4 z-20 sticky top-0 bg-[#F5ECE4]">
                <button onClick={() => navigate(-1)} className="p-1">
                    <ChevronLeft size={28} className="text-[#BCAAA0]" />
                </button>
                <p className="text-md font-semibold text-text-primary font-serif">Baby Names</p>
            </header>

            <div className="px-5 mt-4 flex flex-col gap-4">
                {/* Banner */}
                <div
                    className="w-full p-4 flex items-start gap-1 overflow-hidden"
                    style={{
                        maxWidth: 374,
                        height: 80,
                        borderRadius: 16,
                        backgroundImage:
                            'linear-gradient(0deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0)), linear-gradient(135deg, #DDAB2C 0%, #E0C685 50%, #DDAB2C 100%)',
                    }}
                >
                    <Sparkles  size={22} className="text-[#362F2B] mt-0.5 shrink-0" />
                    <div>
                        <p className="text-[#362F2B] font-normal text-[18px] leading-7">Suggested Names</p>
                        <p className="text-[#362F2BCC] text-[12px] leading-[16px] font-normal mt-0.5">
                            Based on nakshatra &amp; rashi from birth details
                        </p>
                    </div>
                </div>

                {/* Name Cards */}
                {names.length === 0 ? (
                    <div className="bg-white rounded-[16px] px-5 py-8 text-center text-[#757575] text-[14px]">
                        No names found for the given birth details.
                    </div>
                ) : (
                    <div className="flex flex-col gap-3">
                        {names.map((item, i) => (
                            <div key={i} className="bg-white px-5 py-4 flex items-start justify-between" style={{ borderRadius: 16 }}>
                                <div>
                                    <p className="font-serif text-[18px] leading-7 font-normal text-text-primary">{item.name}</p>
                                    <p className="text-[12px] leading-4 font-normal text-[#757575] mt-0.5">{item.meaning}</p>
                                    <p className="text-[10px] leading-[15px] font-normal text-[#757575] mt-1">
                                        Nakshatra: <span className="text-[10px] leading-[15px] font-normal text-[#1A1A1A]">{item.nakshatra}</span>
                                    </p>
                                </div>
                                <span className="mt-1 px-3 py-1 rounded-full text-[12px] font-medium bg-[#DDAB2C26] text-[#DDAB2C] shrink-0">
                                    {item.rashi}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/features/tools/pages/BabyNamesResultPage.tsx
git commit -m "feat: render real baby names from API in result page"
```

---

## Final Verification

- [ ] Start the Laravel dev server: `php artisan serve`
- [ ] Start the frontend: `npm run dev`
- [ ] Open the Baby Name Finder page, fill all fields, tap Generate
- [ ] Verify names appear on the result page with correct nakshatra and rashi labels
- [ ] Test with an empty result edge case (use a nakshatra with no DB entries) — confirm the empty state renders correctly
