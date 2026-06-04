<?php

namespace App\Services;

class OccasionRules
{
    private const PREFERRED_NAKSHATRAS = [
        'Griha Pravesh'            => ['Rohini', 'Mrigashira', 'Uttara Phalguni', 'Uttara Ashadha', 'Uttara Bhadrapada'],
        'Bhoomi Pujan'             => ['Rohini', 'Hasta', 'Uttara Phalguni', 'Uttara Ashadha'],
        'Property Purchase'        => ['Rohini', 'Mrigashira', 'Uttara Phalguni'],
        'Renovation Start'         => ['Rohini', 'Hasta', 'Pushya', 'Uttara Phalguni'],
        'Vehicle Purchase'         => ['Ashwini', 'Rohini', 'Hasta', 'Chitra'],
        'Gold & Jewelry'           => ['Rohini', 'Mrigashira', 'Pushya', 'Hasta'],
        'Investment & Trading'     => ['Pushya', 'Rohini', 'Hasta', 'Uttara Phalguni'],
        'Shop/Office Inauguration' => ['Rohini', 'Mrigashira', 'Pushya', 'Uttara Phalguni'],
        'New Venture Start'        => ['Ashwini', 'Rohini', 'Pushya', 'Uttara Phalguni', 'Uttara Ashadha'],
        'First Salary/Dealing'     => ['Pushya', 'Rohini', 'Hasta'],
        'Vivah (Wedding)'          => ['Rohini', 'Mrigashira', 'Uttara Phalguni', 'Uttara Ashadha', 'Uttara Bhadrapada'],
        'Engagement'               => ['Rohini', 'Mrigashira', 'Uttara Phalguni', 'Revati'],
        'Namkaran'                 => ['Rohini', 'Pushya', 'Hasta', 'Uttara Phalguni'],
        'Vidyarambh'               => ['Ashwini', 'Rohini', 'Pushya', 'Hasta', 'Shravana'],
    ];

    private const INAUSPICIOUS_TITHIS = ['Amavasya', 'Chaturdashi', 'Ashtami'];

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

        $nakshatra = data_get($panchang, 'nakshatra.0.name', '');
        $tithi     = data_get($panchang, 'tithi.0.name', '');
        $paksha    = data_get($panchang, 'tithi.0.paksha', '');
        $yoga      = data_get($panchang, 'yoga.0.name', '');

        $preferred = self::PREFERRED_NAKSHATRAS[$occasion] ?? [];
        if (in_array($nakshatra, $preferred)) {
            $score += 2;
        }

        if (str_contains(strtolower($paksha), 'shukla')) {
            $score += 2;
        }

        if (in_array($yoga, self::AUSPICIOUS_YOGAS)) {
            $score += 1;
        }

        foreach (self::INAUSPICIOUS_TITHIS as $bad) {
            if (str_contains(strtolower($tithi), strtolower($bad))) {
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
