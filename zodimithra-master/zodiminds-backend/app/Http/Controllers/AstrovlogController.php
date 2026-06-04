<?php

namespace App\Http\Controllers;

use App\Models\Astrovlog;
use App\Models\Specialization;
use App\Models\Astrologer;
use App\Services\VideoProcessingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Yajra\DataTables\Facades\DataTables;

class AstrovlogController extends Controller
{
    protected VideoProcessingService $videoService;

    public function __construct(VideoProcessingService $videoService)
    {
        $this->videoService = $videoService;
    }

    public function index(Request $request)
    {
        if ($request->ajax()) {
            $astrovlogs = Astrovlog::with(['specializations', 'astrologer'])->select(['id', 'title', 'description', 'thumbnail', 'video_url', 'duration', 'is_premium', 'is_live', 'views_count', 'publish_date', 'created_at', 'astrologer_id']);

            return DataTables::of($astrovlogs)
                ->addColumn('actions', function ($vlog) {
                    return '<div class="btn-group btn-group-sm">
                                <button class="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#editAstrovlogModal" data-vlog=\'' . htmlspecialchars(json_encode($vlog), ENT_QUOTES, 'UTF-8') . '\'>
                                    <i data-feather="edit" width="12" height="12"></i>
                                </button>
                                <form action="' . route('astrovlogs.destroy', $vlog->id) . '" method="POST" class="d-inline">
                                    ' . csrf_field() . ' ' . method_field('DELETE') . '
                                    <button type="submit" onclick="return confirm(\'Delete this Astrovlog?\')" class="btn btn-outline-danger">
                                        <i data-feather="trash-2" width="12" height="12"></i>
                                    </button>
                                </form>
                            </div>';
                })
                ->editColumn('thumbnail', function ($vlog) {
                    if ($vlog->thumbnail) {
                        return '<img src="' . asset('storage/' . $vlog->thumbnail) . '" alt="Thumbnail" class="rounded" style="width: 40px; height: 40px; object-fit: cover;">';
                    }
                    return '<span class="text-muted">—</span>';
                })
                ->editColumn('duration', function ($vlog) {
                    if ($vlog->duration) {
                        return gmdate('H:i:s', $vlog->duration);
                    }
                    return '<span class="text-muted">—</span>';
                })
                ->editColumn('is_live', function ($vlog) {
                    return $vlog->is_live ? '<span class="badge bg-danger"><i class="fas fa-dot-circle"></i> LIVE</span>' : '<span class="badge bg-secondary">VOD</span>';
                })
                ->editColumn('is_premium', function ($vlog) {
                    return $vlog->is_premium ? '<span class="badge bg-warning text-dark"><i data-feather="star" width="12" height="12"></i> Premium</span>' : '<span class="badge bg-secondary">Free</span>';
                })
                ->rawColumns(['actions', 'thumbnail', 'is_live', 'is_premium'])
                ->make(true);
        }

        $totalVlogs = Astrovlog::count();
        $recentVlogs = Astrovlog::whereDate('created_at', '>=', now()->subDays(7))->count();
        $specializations = Specialization::orderBy('name')->get();
        
        $astrologers = Astrologer::join('users', 'astrologers.user_id', '=', 'users.id')
            ->select('astrologers.*', 'users.name as user_name')
            ->orderBy('users.name')
            ->get();

        return view('admin.astrovlogs.index', compact('totalVlogs', 'recentVlogs', 'specializations', 'astrologers'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'video' => 'nullable|file|mimes:mp4,webm,avi,mov,mkv|max:524288',
            'video_url' => 'nullable|url|max:255',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'is_premium' => 'required|boolean',
            'is_live' => 'required|boolean',
            'publish_date' => 'nullable|date',
            'specialization_ids' => 'nullable|array',
            'specialization_ids.*' => 'exists:specializations,id',
            'astrologer_id' => 'nullable|exists:astrologers,id',
        ]);

        // Ensure either video file or video_url is provided
        if (!$request->hasFile('video') && empty($validated['video_url'])) {
            return redirect()->back()->withErrors(['video' => 'Please provide either a video file or a video URL.']);
        }

        $data = [
            'title' => $validated['title'],
            'description' => $validated['description'],
            'is_premium' => $validated['is_premium'],
            'is_live' => $validated['is_live'],
            'publish_date' => $validated['publish_date'],
            'video_url' => $validated['video_url'] ?? '',
            'astrologer_id' => $validated['astrologer_id'] ?? null,
            'views_count' => 0,
            'likes_count' => 0,
        ];

        // Handle video file upload
        if ($request->hasFile('video')) {
            try {
                set_time_limit(0); // Allow unlimited time for video compression
                $videoFile   = $request->file('video');
                $videoPath   = $videoFile->store('astrovlogs/videos', 'public');
                $fullVideoPath = storage_path('app/public/' . $videoPath);

                // ── Auto-compress if over 10 MB ───────────────────────────────
                $compressDir    = storage_path('app/public/astrovlogs/videos');
                $compressedPath = $this->videoService->compressIfNeeded($fullVideoPath, $compressDir);

                if ($compressedPath !== $fullVideoPath) {
                    // Update stored path to the compressed file
                    $videoPath     = 'astrovlogs/videos/' . basename($compressedPath);
                    $fullVideoPath = $compressedPath;
                }
                // ─────────────────────────────────────────────────────────────

                // Extract video metadata
                $metadata = $this->videoService->getVideoMetadata($fullVideoPath);
                $data['video_path']    = $videoPath;
                $data['duration']      = $metadata['duration'];
                $data['file_size']     = $metadata['file_size'];
                $data['video_format']  = $metadata['video_format'];
                $data['resolution']    = $metadata['resolution'];

                // Generate thumbnail if not provided
                if (!$request->hasFile('thumbnail')) {
                    $thumbnailPath = storage_path('app/public/astrovlogs/thumbnails/' . uniqid() . '.jpg');
                    $this->videoService->generateThumbnail($fullVideoPath, $thumbnailPath);
                    $relativeThumbnailPath = str_replace(storage_path('app/public/'), '', $thumbnailPath);
                    $data['thumbnail'] = $relativeThumbnailPath;
                }
            } catch (\Exception $e) {
                return redirect()->back()->withErrors(['video' => 'Error processing video: ' . $e->getMessage()]);
            }
        }

        // Handle custom thumbnail
        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('astrovlogs/thumbnails', 'public');
        }

        $vlog = Astrovlog::create($data);

        if ($request->has('specialization_ids')) {
            $vlog->specializations()->sync($request->specialization_ids);
        }

        return redirect()->back()->with('success', 'Astrovlog created successfully!');
    }

    public function update(Request $request, string $id)
    {
        $vlog = Astrovlog::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'video' => 'nullable|file|mimes:mp4,webm,avi,mov,mkv|max:524288',
            'video_url' => 'nullable|url|max:255',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'is_premium' => 'required|boolean',
            'is_live' => 'required|boolean',
            'publish_date' => 'nullable|date',
            'specialization_ids' => 'nullable|array',
            'specialization_ids.*' => 'exists:specializations,id',
            'astrologer_id' => 'nullable|exists:astrologers,id',
        ]);

        $data = [
            'title' => $validated['title'],
            'description' => $validated['description'],
            'is_premium' => $validated['is_premium'],
            'is_live' => $validated['is_live'],
            'publish_date' => $validated['publish_date'],
            'astrologer_id' => $validated['astrologer_id'] ?? null,
        ];

        // Handle video url
        if (array_key_exists('video_url', $validated)) {
            $data['video_url'] = $validated['video_url'] ?? '';
        }

        // Handle video file replacement
        if ($request->hasFile('video')) {
            try {
                set_time_limit(0); // Allow unlimited time for video compression
                // Delete old video if exists
                if ($vlog->video_path && Storage::disk('public')->exists($vlog->video_path)) {
                    Storage::disk('public')->delete($vlog->video_path);
                }

                $videoFile     = $request->file('video');
                $videoPath     = $videoFile->store('astrovlogs/videos', 'public');
                $fullVideoPath = storage_path('app/public/' . $videoPath);

                // ── Auto-compress if over 10 MB ───────────────────────────────
                $compressDir    = storage_path('app/public/astrovlogs/videos');
                $compressedPath = $this->videoService->compressIfNeeded($fullVideoPath, $compressDir);

                if ($compressedPath !== $fullVideoPath) {
                    $videoPath     = 'astrovlogs/videos/' . basename($compressedPath);
                    $fullVideoPath = $compressedPath;
                }
                // ─────────────────────────────────────────────────────────────

                // Extract video metadata
                $metadata = $this->videoService->getVideoMetadata($fullVideoPath);
                $data['video_path']   = $videoPath;
                $data['duration']     = $metadata['duration'];
                $data['file_size']    = $metadata['file_size'];
                $data['video_format'] = $metadata['video_format'];
                $data['resolution']   = $metadata['resolution'];

                // Delete old thumbnail if it was auto-generated
                if ($vlog->thumbnail && Storage::disk('public')->exists($vlog->thumbnail)) {
                    Storage::disk('public')->delete($vlog->thumbnail);
                }

                // Generate new thumbnail
                $thumbnailPath = storage_path('app/public/astrovlogs/thumbnails/' . uniqid() . '.jpg');
                $this->videoService->generateThumbnail($fullVideoPath, $thumbnailPath);
                $relativeThumbnailPath = str_replace(storage_path('app/public/'), '', $thumbnailPath);
                $data['thumbnail'] = $relativeThumbnailPath;
            } catch (\Exception $e) {
                return redirect()->back()->withErrors(['video' => 'Error processing video: ' . $e->getMessage()]);
            }
        }

        // Handle custom thumbnail
        if ($request->hasFile('thumbnail')) {
            if ($vlog->thumbnail && Storage::disk('public')->exists($vlog->thumbnail)) {
                Storage::disk('public')->delete($vlog->thumbnail);
            }
            $data['thumbnail'] = $request->file('thumbnail')->store('astrovlogs/thumbnails', 'public');
        }

        $vlog->update($data);

        if ($request->has('specialization_ids')) {
            $vlog->specializations()->sync($request->specialization_ids);
        } else {
            $vlog->specializations()->sync([]);
        }

        return redirect()->back()->with('success', 'Astrovlog updated successfully!');
    }

    public function destroy(string $id)
    {
        $vlog = Astrovlog::findOrFail($id);

        // Delete video file
        if ($vlog->video_path && Storage::disk('public')->exists($vlog->video_path)) {
            Storage::disk('public')->delete($vlog->video_path);
        }

        // Delete thumbnail
        if ($vlog->thumbnail && Storage::disk('public')->exists($vlog->thumbnail)) {
            Storage::disk('public')->delete($vlog->thumbnail);
        }

        $vlog->delete();

        return redirect()->back()->with('success', 'Astrovlog deleted successfully!');
    }
}
