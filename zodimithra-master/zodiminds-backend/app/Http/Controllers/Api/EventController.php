<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\Request;

class EventController extends Controller
{
    /**
     * Get all events for the authenticated user.
     */
    public function index(Request $request)
    {
        $events = Event::where('user_id', $request->user()->id)
            ->orderBy('date', 'asc')
            ->get();

        return response()->json([
            'status' => true,
            'data' => $events,
        ]);
    }

    /**
     * Store a new event for the authenticated user.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'date' => 'required|date',
            'time' => 'nullable|string',
            'reminder' => 'nullable|string',
        ]);

        $event = Event::create([
            'title' => $request->title,
            'date' => $request->date,
            'time' => $request->time,
            'reminder' => $request->reminder,
            'user_id' => $request->user()->id,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Event created successfully.',
            'data' => $event,
        ], 201);
    }

    /**
     * Delete an event owned by the authenticated user.
     */
    public function destroy(Request $request, $id)
    {
        $event = Event::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $event->delete();

        return response()->json([
            'status' => true,
            'message' => 'Event deleted successfully.',
        ]);
    }
}
