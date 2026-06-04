<?php

namespace App\Http\Controllers\Api\Astrologer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\LiveSession;

class SessionController extends Controller
{
    public function index()
    {
        return LiveSession::latest()->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            "title" => "required|string|max:255",
            "description" => "nullable|string",
            "type" => "required|in:yoga,zumba,wellness,webinar",
            "price" => "required|numeric",
            "scheduled_at" => "required|date",
            "duration" => "nullable|integer",
            "is_paid" => "required|boolean",
            "thumbnail" => "nullable|image|max:2048",
        ]);

        // Handle thumbnail
        if ($request->hasFile('thumbnail')) {
            $validated['thumbnail'] = $request->file('thumbnail')->store('thumbnails/live_sessions', 'public');
        }

        $validated['created_by'] = auth()->id();

        $session = LiveSession::create($validated);

        return response()->json($session, 201);
    }

    public function show($id)
    {
        return LiveSession::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $session = LiveSession::findOrFail($id);

        $validated = $request->validate([
            "title" => "sometimes|required|string|max:255",
            "description" => "nullable|string",
            "type" => "sometimes|required|in:yoga,zumba,wellness,webinar",
            "price" => "nullable|numeric",
            "scheduled_at" => "nullable|date",
            "duration" => "nullable|integer",
            "is_paid" => "nullable|boolean",
            "thumbnail" => "nullable|image|max:2048",
        ]);

        // Replace thumbnail if new file uploaded
        if ($request->hasFile('thumbnail')) {
            if ($session->thumbnail && Storage::disk('public')->exists($session->thumbnail)) {
                Storage::disk('public')->delete($session->thumbnail);
            }

            $validated['thumbnail'] = $request->file('thumbnail')->store('thumbnails/live_sessions', 'public');
        }

        $session->update($validated);

        return response()->json($session);
    }

    public function destroy($id)
    {
        $session = LiveSession::findOrFail($id);

        if ($session->thumbnail && Storage::disk('public')->exists($session->thumbnail)) {
            Storage::disk('public')->delete($session->thumbnail);
        }

        $session->delete();

        return response()->json(['message' => 'Live session deleted successfully']);
    }
}
