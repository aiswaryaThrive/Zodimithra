<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DhyanaBgMusic;
use App\Models\DhyanaUserSession;
use App\Models\DhyanaVocalGuide;
use Illuminate\Http\Request;

class DhyanaController extends Controller
{
    public function config()
    {
        $bgMusic = DhyanaBgMusic::active()->get(['id', 'name', 'slug', 'icon', 'audio_file', 'sort_order', 'category']);
        $vocalGuide = DhyanaVocalGuide::active()->first(['id', 'name', 'audio_file']);

        return response()->json([
            'status' => true,
            'data' => [
                'bg_music'     => $bgMusic,
                'vocal_guide'  => $vocalGuide,
                'durations'    => [5, 10, 15, 20, 30, 45, 60],
            ],
        ]);
    }

    public function startSession(Request $request)
    {
        $validated = $request->validate([
            'session_type'     => 'required|in:guided,unguided',
            'bg_music_id'      => 'required|exists:dhyana_bg_music,id',
            'duration_minutes' => 'required|in:5,10,15,20,30,45,60',
        ]);

        $bgMusic = DhyanaBgMusic::where('id', $validated['bg_music_id'])
            ->where('is_active', true)
            ->firstOrFail();

        $vocalGuideId = null;
        if ($validated['session_type'] === 'guided') {
            $vocalGuide = DhyanaVocalGuide::active()->first();
            $vocalGuideId = $vocalGuide?->id;
        }

        $session = DhyanaUserSession::create([
            'user_id'          => $request->user()->id,
            'session_type'     => $validated['session_type'],
            'bg_music_id'      => $bgMusic->id,
            'vocal_guide_id'   => $vocalGuideId,
            'duration_minutes' => $validated['duration_minutes'],
            'started_at'       => now(),
        ]);

        return response()->json([
            'status'     => true,
            'session_id' => $session->id,
        ], 201);
    }

    public function completeSession(Request $request, DhyanaUserSession $session)
    {
        abort_unless($session->user_id === $request->user()->id, 403);

        $session->update(['ended_at' => now(), 'is_completed' => true]);

        return response()->json(['status' => true, 'data' => $session]);
    }

    public function stopSession(Request $request, DhyanaUserSession $session)
    {
        abort_unless($session->user_id === $request->user()->id, 403);

        $session->update(['ended_at' => now(), 'is_completed' => false]);

        return response()->json(['status' => true, 'data' => $session]);
    }

    public function history(Request $request)
    {
        $query = DhyanaUserSession::with([
            'bgMusic:id,name,icon',
            'vocalGuide:id,name',
        ])
            ->where('user_id', $request->user()->id)
            ->latest('started_at');

        if ($request->filled('type')) {
            $query->where('session_type', $request->type);
        }

        $sessions = $query->paginate(15);

        return response()->json(['status' => true, 'data' => $sessions]);
    }
}
