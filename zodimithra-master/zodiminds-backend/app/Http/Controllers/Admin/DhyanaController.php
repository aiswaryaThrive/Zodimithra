<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DhyanaBgMusic;
use App\Models\DhyanaVocalGuide;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class DhyanaController extends Controller
{
    public function index()
    {
        $bgMusic = DhyanaBgMusic::orderBy('sort_order')->get();
        $vocalGuides = DhyanaVocalGuide::latest()->get();

        return view('admin.dhyana.index', compact('bgMusic', 'vocalGuides'));
    }

    // ── BG Music ──────────────────────────────────────────

    public function storeBgMusic(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:100',
            'icon' => 'nullable|image|mimes:jpeg,png,jpg,webp,svg|max:2048',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,m4a|max:102400',
            'sort_order' => 'nullable|integer',
            'category' => 'nullable|in:guided,unguided',
        ]);

        $slug = Str::slug($request->name);
        $base = $slug;
        $i = 1;
        while (DhyanaBgMusic::where('slug', $slug)->exists()) {
            $slug = $base . '-' . $i++;
        }

        $data = [
            'name' => $request->name,
            'slug' => $slug,
            'sort_order' => $request->sort_order ?? 0,
            'is_active' => true,
            'category' => $request->category ?? 'unguided',
        ];

        if ($request->hasFile('icon')) {
            $data['icon'] = $request->file('icon')->store('dhyana/icons', 'public');
        }
        if ($request->hasFile('audio_file')) {
            $data['audio_file'] = $request->file('audio_file')->store('dhyana/audio', 'public');
        }

        $record = DhyanaBgMusic::create($data);

        if ($request->ajax()) {
            return response()->json(['success' => true, 'message' => 'Background music added successfully.', 'tab' => 'bg']);
        }
        return back()->with('success', 'Background music added successfully.');
    }

    public function updateBgMusic(Request $request, $id)
    {
        $music = DhyanaBgMusic::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:100',
            'icon' => 'nullable|image|mimes:jpeg,png,jpg,webp,svg|max:2048',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,m4a|max:102400',
            'sort_order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
            'category' => 'nullable|in:guided,unguided',
        ]);

        $slug = Str::slug($request->name);
        $base = $slug;
        $i = 1;
        while (DhyanaBgMusic::where('slug', $slug)->where('id', '!=', $id)->exists()) {
            $slug = $base . '-' . $i++;
        }

        $data = [
            'name' => $request->name,
            'slug' => $slug,
            'sort_order' => $request->sort_order ?? $music->sort_order,
            'is_active' => $request->boolean('is_active', $music->is_active),
            'category' => $request->category ?? $music->category,
        ];

        if ($request->hasFile('icon')) {
            if ($music->icon)
                Storage::disk('public')->delete($music->icon);
            $data['icon'] = $request->file('icon')->store('dhyana/icons', 'public');
        }
        if ($request->hasFile('audio_file')) {
            if ($music->audio_file)
                Storage::disk('public')->delete($music->audio_file);
            $data['audio_file'] = $request->file('audio_file')->store('dhyana/audio', 'public');
        }

        $music->update($data);

        if ($request->ajax()) {
            return response()->json(['success' => true, 'message' => 'Background music updated successfully.', 'tab' => 'bg']);
        }
        return back()->with('success', 'Background music updated successfully.');
    }

    public function destroyBgMusic($id)
    {
        $music = DhyanaBgMusic::findOrFail($id);

        if ($music->icon)
            Storage::disk('public')->delete($music->icon);
        if ($music->audio_file)
            Storage::disk('public')->delete($music->audio_file);

        $music->delete();

        return back()->with('success', 'Background music deleted.');
    }

    // ── Vocal Guides ──────────────────────────────────────

    public function storeVocalGuide(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:100',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,m4a|max:204800',
        ]);

        $data = ['name' => $request->name, 'is_active' => false];

        if ($request->hasFile('audio_file')) {
            $data['audio_file'] = $request->file('audio_file')->store('dhyana/vocal', 'public');
        }

        info("Audio File");
        info($request->file('audio_file'));

        DhyanaVocalGuide::create($data);

        if ($request->ajax()) {
            return response()->json(['success' => true, 'message' => 'Vocal guide added successfully.', 'tab' => 'vocal']);
        }
        return back()->with('success', 'Vocal guide added successfully.');
    }

    public function updateVocalGuide(Request $request, $id)
    {
        $guide = DhyanaVocalGuide::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:100',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,m4a|max:204800',
        ]);

        $data = ['name' => $request->name];

        if ($request->hasFile('audio_file')) {
            if ($guide->audio_file)
                Storage::disk('public')->delete($guide->audio_file);
            $data['audio_file'] = $request->file('audio_file')->store('dhyana/vocal', 'public');
        }

        info("Audio File edit");
        info($request->file('audio_file'));


        $guide->update($data);

        if ($request->ajax()) {
            return response()->json(['success' => true, 'message' => 'Vocal guide updated successfully.', 'tab' => 'vocal']);
        }
        return back()->with('success', 'Vocal guide updated successfully.');
    }

    public function destroyVocalGuide($id)
    {
        $guide = DhyanaVocalGuide::findOrFail($id);

        if ($guide->audio_file)
            Storage::disk('public')->delete($guide->audio_file);

        $guide->delete();

        return back()->with('success', 'Vocal guide deleted.');
    }

    public function setActiveVocalGuide($id)
    {
        DhyanaVocalGuide::query()->update(['is_active' => false]);
        DhyanaVocalGuide::findOrFail($id)->update(['is_active' => true]);

        return back()->with('success', 'Vocal guide set as active.');
    }
}
