<?php

namespace App\Services;

use App\Models\BabyName;
use Illuminate\Support\Facades\Lang;
use Illuminate\Support\Str;
use Illuminate\Support\Collection;

class BabyNameService
{
    public function generate(string $nakshatra, string $gender, string $locale = 'en'): Collection
    {
        $preferredLanguage = config('baby_names.locale_languages.' . $locale);

        $query = BabyName::where('nakshatra', $nakshatra)
            ->where(function ($query) use ($gender) {
                $query->where('gender', $gender)
                    ->orWhere('gender', 'neutral');
            });

        if (is_string($preferredLanguage) && $preferredLanguage !== '') {
            $query->orderByRaw('CASE WHEN language = ? THEN 0 ELSE 1 END', [$preferredLanguage]);
        }

        return $query
            ->limit(10)
            ->get(['name', 'meaning', 'nakshatra', 'rashi', 'gender', 'language'])
            ->map(fn (BabyName $babyName) => $this->localizeBabyName($babyName, $locale))
            ->values();
    }

    private function localizeBabyName(BabyName $babyName, string $locale): array
    {
        return [
            'name' => $this->translateValue('names', $babyName->name, $locale),
            'meaning' => $this->translateValue('meanings', $babyName->meaning, $locale),
            'nakshatra' => $this->translateValue('nakshatra', $babyName->nakshatra, $locale),
            'rashi' => $this->translateValue('rashi', $babyName->rashi, $locale),
            'gender' => $babyName->gender,
        ];
    }

    private function translateValue(string $group, string $value, string $locale): string
    {
        if ($locale === 'en') {
            return $value;
        }

        $key = Str::slug($value);
        if ($key === '') {
            return $value;
        }

        $translationKey = sprintf('baby_names.%s.%s', $group, $key);

        if (! Lang::has($translationKey, $locale)) {
            return $value;
        }

        $translated = trans($translationKey, [], $locale);

        return is_string($translated) && trim($translated) !== '' ? $translated : $value;
    }
}
