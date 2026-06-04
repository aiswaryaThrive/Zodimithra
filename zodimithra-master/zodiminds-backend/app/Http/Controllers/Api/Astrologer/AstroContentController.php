<?php

namespace App\Http\Controllers\Api\Astrologer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Content;
use Illuminate\Support\Facades\Storage;


class AstroContentController extends Controller
{
    public function index(Request $request)
    {

        $contents = Content::where('user_id', $request->user()->id)
            ->latest()
            ->paginate(10);

        $content_published = Content::where('user_id', $request->user()->id)
            ->where('status', 'published')
            ->count();
        $content_drafted = Content::where('user_id', $request->user()->id)
            ->where('status', 'draft')
            ->count();

        return response()->json(['contents' => $contents, 'published_count' => $content_published, 'drafted_count' => $content_drafted]);
    }


    public function store(Request $request)
    {
        
        $request->validate([
            'type'        => 'required|in:blog,article,video',
            'title'       => 'required|string|max:255',
            'description' => 'required',
            'thumbnail'   => 'nullable|image|mimes:jpg,png,jpeg|max:2048',
            'file'        => 'nullable|file|max:20000',
            'status'      => 'in:draft,published',
            'is_paid'     => 'boolean',
            'price'       => 'nullable|numeric'
        ]);

        $thumbnailPath = null;
        $filePath = null;

        if ($request->hasFile('thumbnail')) {
            $thumbnailPath = $request->file('thumbnail')->store('thumbnails', 'public');
        }

        if ($request->hasFile('file')) {
            $filePath = $request->file('file')->store('contents', 'public');
        }

        $content = Content::create([
            'user_id'     => $request->user()->id,
            'type'        => $request->type,
            'title'       => $request->title,
            'description' => $request->description,
            'thumbnail'   => $thumbnailPath,
            'file_url'    => $filePath,
            'status'      => $request->status ?? 'draft',
            'is_paid'     => $request->is_paid ?? false,
            'price'       => $request->price,
        ]);

        // Recalculate counts
        $content_published = Content::where('user_id', $request->user()->id)
            ->where('status', 'published')
            ->count();

        $content_drafted = Content::where('user_id', $request->user()->id)
            ->where('status', 'draft')
            ->count();

        return response()->json([
            'message' => 'Content created',
            'content' => $content,
            'user_stats' => [
                'published_count' => $content_published,
                'drafted_count'   => $content_drafted,
            ]
        ], 201);

    }


    public function show($id)
    {
        $content = Content::findOrFail($id);
        return response()->json($content);
    }


    public function update(Request $request, $id)
    { 
        $content = Content::findOrFail($id);
        $request->validate([
            'type'        => 'in:blog,article,video',
            'title'       => 'string|max:255',
            'description' => 'string',
            'thumbnail'   => 'nullable|image|mimes:jpg,png,jpeg|max:2048',
            'file'        => 'nullable|file|max:20000',
            'status'      => 'in:draft,published',
            'is_paid'     => 'boolean',
            'price'       => 'nullable|numeric'
        ]);

        if ($request->hasFile('thumbnail')) {
            if ($content->thumbnail) {
                Storage::disk('public')->delete($content->thumbnail);
            }
            $content->thumbnail = $request->file('thumbnail')->store('thumbnails', 'public');
        }

        if ($request->hasFile('file')) {
            if ($content->file_url) {
                Storage::disk('public')->delete($content->file_url);
            }
            $content->file_url = $request->file('file')->store('contents', 'public');
        }
            $content->fill($request->except(['thumbnail', 'file']));
            $content->save();


        return response()->json(['message' => 'Content updated', 'content' => $content]);
    }


    public function destroy($id)
    {
        $content = Content::findOrFail($id);

        if ($content->thumbnail) {
            Storage::disk('public')->delete($content->thumbnail);
        }

        if ($content->file_url) {
            Storage::disk('public')->delete($content->file_url);
        }

        $content->delete();

        return response()->json(['message' => 'Content deleted']);
    }
}
