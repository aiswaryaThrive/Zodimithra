<?php

namespace App\Http\Controllers;

use App\Models\LiveSession;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Validator;

class LiveSessionController extends Controller
{
    public function index()
    {
        $sessions = LiveSession::orderBy('start_time', 'asc')->get();
        $tags = ["love", "career", "tantric"];
        $astrologers = \App\Models\Astrologer::with('user')->get();

        return view('admin.livesessions.index', compact('sessions', 'tags', 'astrologers'));
    }

    public function store(Request $request)
    {
        info($request->all());
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'author_id' => 'required|integer|exists:astrologers,id',
            'price' => 'nullable|numeric|min:0',
            'start_time' => 'required',
            'end_time' => 'required|date|after:start_time',
            'is_paid' => 'nullable|boolean',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|image|max:2048',
        ]);

        if ($validator->fails()) {
            return redirect()->route('livesessions.index')->withErrors($validator)->withInput();
        }

        $data = $validator->validated();

        // Calculate duration in minutes
        $start = \Carbon\Carbon::parse($data['start_time']);
        $end = \Carbon\Carbon::parse($data['end_time']);
        $data['duration'] = $start->diffInMinutes($end);

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('live-sessions', 'public');
        }

        $data['is_paid'] = $request->has('is_paid') ? 1 : 0;
        $data['created_by'] = auth()->id();
        $data['listener_count'] = 0;

        LiveSession::create($data);
        return redirect()->route('livesessions.index')->with('success', 'Live session created successfully!');
    }

    public function edit($id)
    {
        $session = LiveSession::findOrFail($id);
        $tags = ["love", "career", "tantric"];
        return view('admin.livesessions.edit', compact('session', 'tags'));
    }

    public function update(Request $request, $id)
    {
        $session = LiveSession::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'author_id' => 'required|integer|exists:astrologers,id',
            'price' => 'nullable|numeric|min:0',
            'start_time' => 'required',
            'end_time' => 'required|date|after:start_time',
            'is_paid' => 'nullable|boolean',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|image|max:2048',
        ]);

        if ($validator->fails()) {
            return redirect()->route('livesessions.index')->withErrors($validator)->withInput();
        }

        $data = $validator->validated();

        // Calculate duration in minutes
        $start = \Carbon\Carbon::parse($data['start_time']);
        $end = \Carbon\Carbon::parse($data['end_time']);
        $data['duration'] = $start->diffInMinutes($end);

        if ($request->hasFile('thumbnail')) {
            if ($session->thumbnail) {
                Storage::disk('public')->delete($session->thumbnail);
            }
            $data['thumbnail'] = $request->file('thumbnail')->store('live-sessions', 'public');
        }

        $data['is_paid'] = $request->has('is_paid') ? 1 : 0;

        $session->update($data);

        return redirect()->route('livesessions.index')->with('success', 'Live session updated successfully!');
    }

    public function destroy($id)
    {
        $session = LiveSession::findOrFail($id);


        $session->delete();

        return redirect()->route('livesession.index')->with('success', 'Live session deleted successfully!');
    }
}
