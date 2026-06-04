<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class LoveCalculatorController extends Controller
{
    public function calculate(Request $request)
    {
        $request->validate([
            'partner1_name'   => 'required|string|max:100',
            'partner1_gender' => 'required|string',
            'partner2_name'   => 'required|string|max:100',
            'partner2_gender' => 'required|string',
        ]);

        $n1 = strtolower(trim($request->partner1_name));
        $n2 = strtolower(trim($request->partner2_name));

        $names = [$n1, $n2];
        sort($names);
        $combinedString = implode('|', $names);

        $hash = crc32($combinedString);
        mt_srand($hash);

        $percentage = mt_rand(60, 100);
        $spiritual = mt_rand(85, 100);
        $attraction = mt_rand(85, 100);
        $birth_star = mt_rand(85, 100);
        $physical = mt_rand(60, 85);
        $mental = mt_rand(85, 100);
        $temperament = mt_rand(70, 90);
        $love_health = mt_rand(70, 90);
        $health_genes = mt_rand(50, 80);

        mt_srand(); // reset seed

        $label = "Low Compatibility ⚠️";
        if ($percentage >= 85) {
            $label = "Very Good Match ✨";
        } elseif ($percentage >= 70) {
            $label = "Good Match 😊";
        } elseif ($percentage >= 50) {
            $label = "Average Match 😐";
        }

        $breakdown = [
            [ "title" => "Spiritual compatibility", "value" => $spiritual ],
            [ "title" => "Mutual attraction", "value" => $attraction ],
            [ "title" => "Birth star compatibility", "value" => $birth_star ],
            [ "title" => "Physical compatibility", "value" => $physical ],
            [ "title" => "Mental compatibility", "value" => $mental ],
            [ "title" => "Temperament match", "value" => $temperament ],
            [ "title" => "Love & health", "value" => $love_health ],
            [ "title" => "Health & genes", "value" => $health_genes ]
        ];

        return response()->json([
            "percentage" => $percentage,
            "label" => $label,
            "breakdown" => $breakdown
        ]);
    }
}
