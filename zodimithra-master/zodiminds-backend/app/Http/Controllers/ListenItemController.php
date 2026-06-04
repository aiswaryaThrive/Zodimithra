<?php

namespace App\Http\Controllers;

use App\Models\ListenCategory;
use App\Models\ListenItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use ProtoneMedia\LaravelFFMpeg\Support\FFMpeg;

class ListenItemController extends Controller
{
    public function index()
    {
        $items = ListenItem::with('category')->latest()->paginate(10);
        $categories = ListenCategory::where('status', true)->get();
        return view('admin.listen_items.index', compact('items', 'categories'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:listen_categories,id',
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'author' => 'nullable|string|max:255',
            'thumbnail' => 'nullable|image|max:2048',
            'audio_file' => 'nullable|mimes:mp3,wav,ogg|max:20480', // 20MB limit
            'duration' => 'nullable|integer|min:0',
            'language' => 'nullable|string|max:50',
            'type' => 'nullable|string|max:50',
            'is_popular' => 'boolean',
            'status' => 'boolean',
        ]);

        $data = $request->except(['thumbnail', 'audio_file']);

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('listen/thumbnails', 'public');
        }

        if ($request->hasFile('audio_file')) {
            $data['audio_file'] = $request->file('audio_file')->store('listen/audio', 'public');

            // Auto extract duration if not provided
            if (empty($data['duration'])) {
                try {
                    $media = FFMpeg::fromDisk('public')->open($data['audio_file']);
                    $data['duration'] = (int) $media->getDurationInSeconds();
                } catch (\Exception $e) {
                    \Log::error("Failed to extract duration for {$data['audio_file']}: " . $e->getMessage());
                }
            }
        }

        ListenItem::create($data);

        return redirect()->route('listen-items.index')->with('success', 'Listen Item created successfully.');
    }

    public function update(Request $request, ListenItem $listenItem)
    {
        $request->validate([
            'category_id' => 'required|exists:listen_categories,id',
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'author' => 'nullable|string|max:255',
            'thumbnail' => 'nullable|image|max:2048',
            'audio_file' => 'nullable|mimes:mp3,wav,ogg|max:20480',
            'duration' => 'nullable|integer|min:0',
            'language' => 'nullable|string|max:50',
            'type' => 'nullable|string|max:50',
            'is_popular' => 'boolean',
            'status' => 'boolean',
        ]);

        $data = $request->except(['thumbnail', 'audio_file']);

        if ($request->hasFile('thumbnail')) {
            if ($listenItem->thumbnail) {
                Storage::disk('public')->delete($listenItem->thumbnail);
            }
            $data['thumbnail'] = $request->file('thumbnail')->store('listen/thumbnails', 'public');
        }

        if ($request->hasFile('audio_file')) {
            if ($listenItem->audio_file) {
                Storage::disk('public')->delete($listenItem->audio_file);
            }
            $data['audio_file'] = $request->file('audio_file')->store('listen/audio', 'public');

            // Auto extract duration on update if new file is uploaded
            try {
                $media = FFMpeg::fromDisk('public')->open($data['audio_file']);
                $data['duration'] = (int) $media->getDurationInSeconds();
            } catch (\Exception $e) {
                \Log::error("Failed to extract duration for update {$data['audio_file']}: " . $e->getMessage());
            }
        }

        $listenItem->update($data);

        return redirect()->route('listen-items.index')->with('success', 'Listen Item updated successfully.');
    }

    public function destroy(ListenItem $listenItem)
    {
        if ($listenItem->thumbnail) {
            Storage::disk('public')->delete($listenItem->thumbnail);
        }
        if ($listenItem->audio_file) {
            Storage::disk('public')->delete($listenItem->audio_file);
        }
        $listenItem->delete();

        return redirect()->route('listen-items.index')->with('success', 'Listen Item deleted successfully.');
    }


}
