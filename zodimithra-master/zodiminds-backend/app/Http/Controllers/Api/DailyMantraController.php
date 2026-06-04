<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DailyMantra;
use Illuminate\Http\Request;

class DailyMantraController extends Controller
{
    public function getDailyMantra(Request $request)
    {
        // dayOfWeekIso: 1=Monday ... 7=Sunday, loops automatically each week
        $dayOfWeek = now('Asia/Kolkata')->dayOfWeekIso;

        $mantra = DailyMantra::where('day_of_week', $dayOfWeek)->first();

        if (!$mantra) {
            return response()->json([
                'status' => 'success',
                'message' => 'No daily mantra found.',
                'data' => null
            ], 200);
        }

        $mantraData = $mantra->toArray();
        $mantraData['audio_url'] = asset('storage/' . $mantra->audio_url);
        $mantraData['thumbnail'] = $mantra->thumbnail ? asset('storage/' . $mantra->thumbnail) : null;

        return response()->json([
            'status' => 'success',
            'message' => 'Daily mantra retrieved successfully.',
            'data' => $mantraData
        ]);
    }
}
