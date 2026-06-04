<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\DhyanaBgMusic;
use App\Models\DhyanaVocalGuide;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class DhyanaAdminController extends Controller
{
    // ──────────────────────────────────────────────────────
    // BG Music
    // ──────────────────────────────────────────────────────

    public function index()
    {
        $music = DhyanaBgMusic::orderBy('sort_order')->paginate(20);
        return response()->json(['status' => true, 'data' => $music]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'       => 'required|string|max:100',
            'icon'       => 'nullable|image|mimes:jpeg,png,jpg,webp,svg|max:2048',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,m4a|max:102400',
            'sort_order' => 'nullable|integer',
            'is_active'  => 'nullable|boolean',
            'category'   => 'nullable|in:guided,unguided',
        ]);

        $slug = Str::slug($validated['name']);
        $counter = 1;
        $baseSlug = $slug;
        while (DhyanaBgMusic::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $counter++;
        }

        $iconPath = null;
        if ($request->hasFile('icon')) {
            $iconPath = $request->file('icon')->store('dhyana/icons', 'public');
        }

        $audioPath = null;
        if ($request->hasFile('audio_file')) {
            $audioPath = $request->file('audio_file')->store('dhyana/audio', 'public');
        }

        $music = DhyanaBgMusic::create([
            'name'       => $validated['name'],
            'slug'       => $slug,
            'icon'       => $iconPath,
            'audio_file' => $audioPath,
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_active'  => $validated['is_active'] ?? true,
            'category'   => $validated['category'] ?? 'unguided',
        ]);

        return response()->json(['status' => true, 'data' => $music], 201);
    }

    public function update(Request $request, $id)
    {
        $music = DhyanaBgMusic::findOrFail($id);

        $validated = $request->validate([
            'name'       => 'sometimes|string|max:100',
            'icon'       => 'nullable|image|mimes:jpeg,png,jpg,webp,svg|max:2048',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,m4a|max:102400',
            'sort_order' => 'nullable|integer',
            'is_active'  => 'nullable|boolean',
            'category'   => 'nullable|in:guided,unguided',
        ]);

        if (isset($validated['name'])) {
            $slug = Str::slug($validated['name']);
            $counter = 1;
            $baseSlug = $slug;
            while (DhyanaBgMusic::where('slug', $slug)->where('id', '!=', $id)->exists()) {
                $slug = $baseSlug . '-' . $counter++;
            }
            $validated['slug'] = $slug;
        }

        if ($request->hasFile('icon')) {
            if ($music->icon) Storage::disk('public')->delete($music->icon);
            $validated['icon'] = $request->file('icon')->store('dhyana/icons', 'public');
        }

        if ($request->hasFile('audio_file')) {
            if ($music->audio_file) Storage::disk('public')->delete($music->audio_file);
            $validated['audio_file'] = $request->file('audio_file')->store('dhyana/audio', 'public');
        }

        $music->update($validated);

        return response()->json(['status' => true, 'data' => $music]);
    }

    public function destroy($id)
    {
        $music = DhyanaBgMusic::findOrFail($id);

        if ($music->icon) Storage::disk('public')->delete($music->icon);
        if ($music->audio_file) Storage::disk('public')->delete($music->audio_file);

        $music->delete();

        return response()->json(['status' => true, 'message' => 'Deleted successfully']);
    }

    // ──────────────────────────────────────────────────────
    // Vocal Guides
    // ──────────────────────────────────────────────────────

    public function indexVocalGuides()
    {
        $guides = DhyanaVocalGuide::latest()->paginate(20);
        return response()->json(['status' => true, 'data' => $guides]);
    }

    public function storeVocalGuide(Request $request)
    {
        $validated = $request->validate([
            'name'       => 'required|string|max:100',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,m4a|max:204800',
            'is_active'  => 'nullable|boolean',
        ]);

        $audioPath = null;
        if ($request->hasFile('audio_file')) {
            $audioPath = $request->file('audio_file')->store('dhyana/vocal', 'public');
        }

        $guide = DhyanaVocalGuide::create([
            'name'       => $validated['name'],
            'audio_file' => $audioPath,
            'is_active'  => $validated['is_active'] ?? false,
        ]);

        return response()->json(['status' => true, 'data' => $guide], 201);
    }

    public function updateVocalGuide(Request $request, $id)
    {
        $guide = DhyanaVocalGuide::findOrFail($id);

        $validated = $request->validate([
            'name'       => 'sometimes|string|max:100',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg,m4a|max:204800',
            'is_active'  => 'nullable|boolean',
        ]);

        if ($request->hasFile('audio_file')) {
            if ($guide->audio_file) Storage::disk('public')->delete($guide->audio_file);
            $validated['audio_file'] = $request->file('audio_file')->store('dhyana/vocal', 'public');
        }

        $guide->update($validated);

        return response()->json(['status' => true, 'data' => $guide]);
    }

    public function destroyVocalGuide($id)
    {
        $guide = DhyanaVocalGuide::findOrFail($id);

        if ($guide->audio_file) Storage::disk('public')->delete($guide->audio_file);

        $guide->delete();

        return response()->json(['status' => true, 'message' => 'Deleted successfully']);
    }

    public function setActiveVocalGuide($id)
    {
        DhyanaVocalGuide::query()->update(['is_active' => false]);

        $guide = DhyanaVocalGuide::findOrFail($id);
        $guide->update(['is_active' => true]);

        return response()->json(['status' => true, 'data' => $guide]);
    }
}
