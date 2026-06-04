<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Creator;
use App\Models\Mantra;
use App\Models\MantraCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class MantraController extends Controller
{
    /**
     * Fetch mantras with categories and unified creator details.
     */
    public function index(Request $request)
    {
        $query = Mantra::with(['astrologer.user', 'categories'])
            ->where('status', 1);

        // Support single category_id OR array of category_ids[]
        if ($request->has('category_id')) {
            $query->whereHas('categories', function ($q) use ($request) {
                $q->where('mantra_categories.id', $request->category_id);
            });
        } elseif ($request->has('category_ids')) {
            $ids = (array) $request->input('category_ids');
            $query->whereHas('categories', function ($q) use ($ids) {
                $q->whereIn('mantra_categories.id', $ids);
            });
        }

        if ($request->has('is_popular')) {
            $query->where('is_popular', $request->is_popular);
        }

        // Search by title, subtitle, or creator name
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'LIKE', "%{$search}%")
                  ->orWhere('subtitle', 'LIKE', "%{$search}%")
                  ->orWhereHas('astrologer.user', function ($cq) use ($search) {
                      $cq->where('name', 'LIKE', "%{$search}%");
                  });
            });
        }

        $mantras = $query->latest()->paginate($request->per_page ?? 20);

        return response()->json($mantras);
    }

    /**
     * Return all mantra categories for frontend filters
     */
    public function categories()
    {
        $categories = MantraCategory::orderBy('name')->get(['id', 'name']);
        return response()->json($categories);
    }

    /**
     * Store new mantra (Admin/Vendor use)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'duration' => 'nullable|integer',
            'audio_file' => 'required|file|mimes:mp3,wav,ogg,m4a',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'language' => 'nullable|string',
            'is_popular' => 'boolean',
            'category_ids' => 'required|array',
            'category_ids.*' => 'exists:mantra_categories,id',
            // Creator info
            'creator_id' => 'nullable|exists:creators,id',
            'author_name' => 'required_without:creator_id|string',
            'author_role' => 'nullable|string',
            'author_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        return DB::transaction(function () use ($request, $validated) {
            $creatorId = $validated['creator_id'] ?? null;

            if (!$creatorId) {
                // Normalize and search/create
                $name = $validated['author_name'];
                $normalizedName = $this->normalizeName($name);

                $creator = Creator::where('name', $normalizedName)->first();

                if (!$creator) {
                    $imagePath = null;
                    if ($request->hasFile('author_image')) {
                        $imagePath = $request->file('author_image')->store('creators', 'public');
                    }

                    $creator = Creator::create([
                        'name' => $normalizedName,
                        'type' => 'external',
                        'role' => $validated['author_role'] ?? null,
                        'image' => $imagePath,
                        'created_by' => 'admin',
                    ]);
                }
                $creatorId = $creator->id;
            }

            // Store files
            $audioPath = $request->file('audio_file')->store('mantras/audio', 'public');
            $thumbnailPath = null;
            if ($request->hasFile('thumbnail')) {
                $thumbnailPath = $request->file('thumbnail')->store('mantras/thumbnails', 'public');
            }

            $mantra = Mantra::create([
                'title' => $validated['title'],
                'subtitle' => $validated['subtitle'] ?? null,
                'duration' => $validated['duration'] ?? 0,
                'audio_file' => $audioPath,
                'thumbnail' => $thumbnailPath,
                'language' => $validated['language'] ?? null,
                'is_popular' => $validated['is_popular'] ?? false,
                'astrologer_id' => $creatorId,
                'status' => true,
            ]);

            $mantra->categories()->sync($validated['category_ids']);

            return response()->json(['message' => 'Mantra created successfully', 'data' => $mantra], 201);
        });
    }

    /**
     * Autocomplete creators
     */
    public function searchCreators(Request $request)
    {
        $query = $request->query('q');
        if (empty($query)) return response()->json([]);

        $creators = Creator::where('name', 'LIKE', "%{$query}%")
            ->limit(10)
            ->get();

        return response()->json($creators);
    }

    private function normalizeName($name)
    {
        // Trim, collapse spaces, and lowercase for consistent storage as per requirement
        // (Removing the previously planned separate normalized_name field as per latest instruction)
        return Str::lower(trim(preg_replace('/\s+/', ' ', $name)));
    }
}
