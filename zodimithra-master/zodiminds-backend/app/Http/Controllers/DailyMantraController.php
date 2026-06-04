<?php

namespace App\Http\Controllers;

use App\Models\DailyMantra;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use ProtoneMedia\LaravelFFMpeg\Support\FFMpeg;

class DailyMantraController extends Controller
{
    private const DAYS = [
        1 => 'Monday',
        2 => 'Tuesday',
        3 => 'Wednesday',
        4 => 'Thursday',
        5 => 'Friday',
        6 => 'Saturday',
        7 => 'Sunday',
    ];

    public function index(Request $request)
    {
        $mantras = DailyMantra::whereNotNull('day_of_week')->get()->keyBy('day_of_week');
        $totalMantras = $mantras->count();

        return view('admin.daily_mantras.index', [
            'mantras' => $mantras,
            'days' => self::DAYS,
            'totalMantras' => $totalMantras,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'audio_file' => 'required|file|mimes:mp3,wav,ogg,mp4,m4a,aac|max:20480',
            'transcript' => 'nullable|string',
            'day_of_week' => 'required|integer|between:1,7|unique:daily_mantras,day_of_week',
            'description' => 'nullable|string',
        ]);

        if ($request->hasFile('thumbnail')) {
            $path = $request->file('thumbnail')->store('daily_mantras/thumbnails', 'public');
            $validated['thumbnail'] = $path;
        }

        if ($request->hasFile('audio_file')) {
            $path = $request->file('audio_file')->store('daily_mantras', 'public');
            $validated['audio_url'] = $path;

            try {
                $media = FFMpeg::fromDisk('public')->open($path);
                $validated['duration'] = (int) $media->getDurationInSeconds();
            } catch (\Exception $e) {
                \Log::error("Failed to extract duration for {$path}: " . $e->getMessage());
            }
        }

        unset($validated['audio_file']);
        DailyMantra::create($validated);

        return redirect()->route('daily-mantras.index')->with('success', self::DAYS[$validated['day_of_week']] . ' mantra uploaded successfully!');
    }

    public function show(string $id)
    {
        return redirect()->route('daily-mantras.index');
    }

    public function update(Request $request, string $id)
    {
        $mantra = DailyMantra::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,mp4,m4a,aac|max:20480',
            'transcript' => 'nullable|string',
            'day_of_week' => 'required|integer|between:1,7|unique:daily_mantras,day_of_week,' . $id,
            'description' => 'nullable|string',
        ]);

        if ($request->hasFile('thumbnail')) {
            if ($mantra->thumbnail && Storage::disk('public')->exists($mantra->thumbnail)) {
                Storage::disk('public')->delete($mantra->thumbnail);
            }
            $path = $request->file('thumbnail')->store('daily_mantras/thumbnails', 'public');
            $validated['thumbnail'] = $path;
        }

        if ($request->hasFile('audio_file')) {
            if ($mantra->audio_url && Storage::disk('public')->exists($mantra->audio_url)) {
                Storage::disk('public')->delete($mantra->audio_url);
            }
            $path = $request->file('audio_file')->store('daily_mantras', 'public');
            $validated['audio_url'] = $path;

            try {
                $media = FFMpeg::fromDisk('public')->open($path);
                $validated['duration'] = (int) $media->getDurationInSeconds();
            } catch (\Exception $e) {
                \Log::error("Failed to extract duration for {$path}: " . $e->getMessage());
            }
        }

        unset($validated['audio_file']);
        $mantra->update($validated);

        return redirect()->route('daily-mantras.index')->with('success', self::DAYS[$validated['day_of_week']] . ' mantra updated successfully!');
    }

    public function destroy(string $id)
    {
        $mantra = DailyMantra::findOrFail($id);

        if ($mantra->audio_url && Storage::disk('public')->exists($mantra->audio_url)) {
            Storage::disk('public')->delete($mantra->audio_url);
        }

        if ($mantra->thumbnail && Storage::disk('public')->exists($mantra->thumbnail)) {
            Storage::disk('public')->delete($mantra->thumbnail);
        }

        $mantra->delete();

        return redirect()->route('daily-mantras.index')->with('success', 'Mantra deleted successfully!');
    }
}
