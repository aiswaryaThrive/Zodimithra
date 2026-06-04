<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Creator;
use App\Models\Language;
use App\Models\Mantra;
use App\Models\MantraCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MantraController extends Controller
{
    public function index()
    {
        $mantras = Mantra::with(['astrologer', 'categories'])->latest()->paginate(10);
        $categories = MantraCategory::all();
        $creators = \App\Models\Astrologer::with('user')->get();
        $languages = Language::orderBy('name')->get();
        return view('admin.mantras.index', compact('mantras', 'categories', 'creators', 'languages'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'audio_file' => 'required|file',
            'thumbnail' => 'nullable|image',
            'astrologer_id' => 'required|exists:astrologers,id',
            'category_ids' => 'required|array',
        ]);

        $data = $request->except(['audio_file', 'thumbnail', 'category_ids']);
        
        if ($request->hasFile('audio_file')) {
            $data['audio_file'] = $request->file('audio_file')->store('mantras/audio', 'public');
        }

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('mantras/thumbnails', 'public');
        }

        $mantra = Mantra::create($data);
        $mantra->categories()->sync($request->category_ids);

        return back()->with('success', 'Mantra created successfully');
    }

    public function update(Request $request, Mantra $mantra)
    {
        $request->validate([
            'title' => 'required',
            'audio_file' => 'nullable|file',
            'thumbnail' => 'nullable|image',
            'astrologer_id' => 'required|exists:astrologers,id',
            'category_ids' => 'required|array',
        ]);

        $data = $request->except(['audio_file', 'thumbnail', 'category_ids']);

        if ($request->hasFile('audio_file')) {
            if ($mantra->audio_file) Storage::disk('public')->delete($mantra->audio_file);
            $data['audio_file'] = $request->file('audio_file')->store('mantras/audio', 'public');
        }

        if ($request->hasFile('thumbnail')) {
            if ($mantra->thumbnail) Storage::disk('public')->delete($mantra->thumbnail);
            $data['thumbnail'] = $request->file('thumbnail')->store('mantras/thumbnails', 'public');
        }

        $mantra->update($data);
        $mantra->categories()->sync($request->category_ids);

        return back()->with('success', 'Mantra updated successfully');
    }

    public function destroy(Mantra $mantra)
    {
        if ($mantra->audio_file) Storage::disk('public')->delete($mantra->audio_file);
        if ($mantra->thumbnail) Storage::disk('public')->delete($mantra->thumbnail);
        $mantra->delete();
        return back()->with('success', 'Mantra deleted successfully');
    }
}
