<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index()
    {
        $events = \App\Models\Event::with('user')->get();
        return view('admin.events.index', compact('events'));
    }

    public function create()
    {
        $users = \App\Models\User::all();
        return view('admin.events.create', compact('users'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'date' => 'required|date',
            'user_id' => 'required|exists:users,id',
        ]);

        \App\Models\Event::create($validated);

        return redirect()->route('events.index')->with('success', 'Event created successfully.');
    }

    public function show(string $id)
    {
        //
    }

    public function edit(string $id)
    {
        $event = \App\Models\Event::findOrFail($id);
        $users = \App\Models\User::all();
        return view('admin.events.edit', compact('event', 'users'));
    }

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'date' => 'required|date',
            'user_id' => 'required|exists:users,id',
        ]);

        $event = \App\Models\Event::findOrFail($id);
        $event->update($validated);

        return redirect()->route('events.index')->with('success', 'Event updated successfully.');
    }

    public function destroy(string $id)
    {
        $event = \App\Models\Event::findOrFail($id);
        $event->delete();

        return redirect()->route('events.index')->with('success', 'Event deleted successfully.');
    }
}
