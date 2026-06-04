<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class NumerologyCalculatorController extends Controller
{
    // Letter → number mapping (Pythagorean system)
    private const LETTER_MAP = [
        'A' => 1, 'J' => 1, 'S' => 1,
        'B' => 2, 'K' => 2, 'T' => 2,
        'C' => 3, 'L' => 3, 'U' => 3,
        'D' => 4, 'M' => 4, 'V' => 4,
        'E' => 5, 'N' => 5, 'W' => 5,
        'F' => 6, 'O' => 6, 'X' => 6,
        'G' => 7, 'P' => 7, 'Y' => 7,
        'H' => 8, 'Q' => 8, 'Z' => 8,
        'I' => 9, 'R' => 9,
    ];

    private const DESCRIPTIONS = [
        1 => [
            'title'       => 'The Leader',
            'description' => 'You are independent, driven, and original. A natural-born pioneer, you forge your own path with confidence and determination. You thrive when leading and dislike being controlled.',
        ],
        2 => [
            'title'       => 'The Mediator',
            'description' => 'You are diplomatic, cooperative, and deeply intuitive. You excel in partnerships and bring harmony to every relationship. Your sensitivity is your greatest strength.',
        ],
        3 => [
            'title'       => 'The Creator',
            'description' => 'You are creative, expressive, and full of joy. You have a natural gift for communication — through words, art, or music. Optimism and charm draw people to you.',
        ],
        4 => [
            'title'       => 'The Builder',
            'description' => 'You are practical, disciplined, and hardworking. You build strong foundations in everything you do. Reliability and structure are at the core of your nature.',
        ],
        5 => [
            'title'       => 'The Explorer',
            'description' => 'You are adventurous, versatile, and freedom-loving. Change energises you and you thrive on new experiences. You are magnetic and adaptable in any situation.',
        ],
        6 => [
            'title'       => 'The Nurturer',
            'description' => 'You are caring, responsible, and deeply compassionate. You feel a strong calling to protect and serve others. Family and community are the cornerstones of your life.',
        ],
        7 => [
            'title'       => 'The Seeker',
            'description' => 'You are analytical, introspective, and spiritually inclined. You seek truth beneath the surface of things. Solitude recharges you and deep wisdom defines you.',
        ],
        8 => [
            'title'       => 'The Achiever',
            'description' => 'You are ambitious, authoritative, and business-minded. You are drawn to power, material mastery, and large-scale accomplishment. Balance between ambition and generosity is your lesson.',
        ],
        9 => [
            'title'       => 'The Humanitarian',
            'description' => 'You are generous, idealistic, and universally compassionate. You carry a deep sense of mission to uplift humanity. Your wisdom comes from a vast inner reservoir of experience.',
        ],
    ];

    private const BIRTHDAY_DESCRIPTIONS = [
        1  => 'Born on the 1st, you are a natural leader with a strong independent streak.',
        2  => 'Born on the 2nd, you are cooperative, sensitive, and work best in partnership.',
        3  => 'Born on the 3rd, you are creative and expressive with a lively social nature.',
        4  => 'Born on the 4th, you are practical and dependable, a true builder at heart.',
        5  => 'Born on the 5th, you crave freedom, adventure, and constant new stimulation.',
        6  => 'Born on the 6th, you are nurturing and responsible, deeply devoted to loved ones.',
        7  => 'Born on the 7th, you are introspective and analytical, a seeker of hidden truths.',
        8  => 'Born on the 8th, you are ambitious and authoritative with strong executive energy.',
        9  => 'Born on the 9th, you are compassionate and idealistic, with a humanitarian soul.',
        10 => 'Born on the 10th, you combine the leadership of 1 with the infinite potential of 0.',
        11 => 'Born on the 11th, you carry the powerful master number energy of intuition and inspiration.',
        12 => 'Born on the 12th, you blend leadership with creativity, making you a charismatic communicator.',
        13 => 'Born on the 13th, your hard work and discipline lead to lasting achievement.',
        14 => 'Born on the 14th, you balance freedom with responsibility through change and adaptability.',
        15 => 'Born on the 15th, you are loving and creative, with a strong desire for domestic harmony.',
        16 => 'Born on the 16th, you are deeply introspective and drawn to uncovering spiritual truths.',
        17 => 'Born on the 17th, you are driven by achievement and are gifted in business and leadership.',
        18 => 'Born on the 18th, you balance personal ambition with a deep care for the world.',
        19 => 'Born on the 19th, you are independent and courageous, with a pioneering spirit.',
        20 => 'Born on the 20th, you are sensitive and cooperative, thriving in harmonious environments.',
        21 => 'Born on the 21st, your creativity and social charm make you a natural communicator.',
        22 => 'Born on the 22nd, you carry the master builder energy — great visions made real.',
        23 => 'Born on the 23rd, you are versatile and communicative, drawing people with ease.',
        24 => 'Born on the 24th, you are devoted and responsible, a steady pillar for those you love.',
        25 => 'Born on the 25th, you are analytical and intuitive, seeking wisdom through experience.',
        26 => 'Born on the 26th, you are business-minded yet compassionate, balancing power with warmth.',
        27 => 'Born on the 27th, you are idealistic and compassionate with a rich inner world.',
        28 => 'Born on the 28th, you blend leadership with cooperation, finding strength in both.',
        29 => 'Born on the 29th, you carry master number 11 energy — heightened intuition and empathy.',
        30 => 'Born on the 30th, you are imaginative and expressive, with a vibrant social energy.',
        31 => 'Born on the 31st, you are practical yet creative, building lasting things with patience.',
    ];

    public function calculate(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'dob'  => 'required|date_format:Y-m-d',
            'time' => 'required|date_format:H:i',
        ]);

        $lifePath    = $this->calculateLifePath($request->dob);
        $birthday    = $this->calculateBirthday($request->dob);
        $personality = $this->calculatePersonality($request->name);

        return response()->json([
            'status' => true,
            'data'   => [
                'life_path' => [
                    'number'      => $lifePath,
                    'title'       => self::DESCRIPTIONS[$lifePath]['title'],
                    'description' => self::DESCRIPTIONS[$lifePath]['description'],
                ],
                'birthday' => [
                    'number'      => $birthday,
                    'description' => self::BIRTHDAY_DESCRIPTIONS[$birthday] ?? "Born on the {$birthday}th, you carry a unique energy all your own.",
                ],
                'personality' => [
                    'number'      => $personality,
                    'title'       => self::DESCRIPTIONS[$personality]['title'],
                    'description' => self::DESCRIPTIONS[$personality]['description'],
                ],
            ],
        ]);
    }

    private function calculateLifePath(string $dob): int
    {
        $digits = preg_replace('/\D/', '', $dob); // e.g. "20020605" from "2002-06-05"
        $sum = 0;
        foreach (str_split($digits) as $digit) {
            $sum += (int) $digit;
        }
        return $this->reduceToSingleDigit($sum);
    }

    private function calculateBirthday(string $dob): int
    {
        return (int) date('j', strtotime($dob));
    }

    private function calculatePersonality(string $name): int
    {
        $letters = preg_replace('/[^A-Z]/', '', strtoupper($name));
        $sum = 0;
        foreach (str_split($letters) as $letter) {
            $sum += self::LETTER_MAP[$letter] ?? 0;
        }
        return $this->reduceToSingleDigit($sum);
    }

    private function reduceToSingleDigit(int $number): int
    {
        while ($number >= 10) {
            $sum = 0;
            foreach (str_split((string) $number) as $digit) {
                $sum += (int) $digit;
            }
            $number = $sum;
        }
        return $number;
    }
}
