<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TarotCard;
use Illuminate\Http\Request;

class TarotController extends Controller
{
    public function getAllCards()
    {
        $cards = TarotCard::select('id', 'name')->orderBy('id')->get();
        return response()->json(['success' => true, 'data' => $cards]);
    }

    public function getDailyDraw(Request $request)
    {
        $cards = TarotCard::inRandomOrder()->limit(3)->get();
        
        if ($cards->count() < 3) {
            return response()->json(['message' => 'Not enough cards in the database.'], 500);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'career' => $cards[0],
                'love' => $cards[1],
                'overall' => $cards[2],
            ]
        ]);
    }
}
