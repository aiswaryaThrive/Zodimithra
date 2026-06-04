<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TarotCard;
use Illuminate\Http\Request;

class TarotCardController extends Controller
{
    public function index()
    {
        $cards = TarotCard::latest()->paginate(10);
        return view('admin.tarot-cards.index', compact('cards'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|string|max:50',
            'meaning_overall' => 'required|string',
            'meaning_love' => 'required|string',
            'meaning_career' => 'required|string',
            'image_path' => 'nullable|string',
        ]);

        TarotCard::create($validated);
        return back()->with('success', 'Tarot card created successfully.');
    }

    public function update(Request $request, TarotCard $tarot_card)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|string|max:50',
            'meaning_overall' => 'required|string',
            'meaning_love' => 'required|string',
            'meaning_career' => 'required|string',
            'image_path' => 'nullable|string',
        ]);

        $tarot_card->update($validated);
        return back()->with('success', 'Tarot card updated successfully.');
    }

    public function destroy(TarotCard $tarot_card)
    {
        $tarot_card->delete();
        return back()->with('success', 'Tarot card deleted successfully.');
    }
}
