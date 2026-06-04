<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Astrovlog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AstrovlogController extends Controller
{
    public function index(Request $request)
    {
        $query = Astrovlog::with(['specializations', 'astrologer']);

        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhereHas('astrologer.user', function($q2) use ($search) {
                      $q2->where('name', 'like', "%{$search}%");
                  });
            });
        }

        $astrovlogs = $query->orderBy('publish_date', 'desc')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($vlog) {
                return [
                    'id' => $vlog->id,
                    'title' => $vlog->title,
                    'description' => $vlog->description,
                    'thumbnail' => $vlog->thumbnail ? asset('storage/' . $vlog->thumbnail) : null,
                    'video_url' => $vlog->video_url,
                    'video_path' => $vlog->video_path ? route('api.astrovlogs.stream', ['id' => $vlog->id]) : null,
                    'duration' => $vlog->duration,
                    'file_size' => $vlog->file_size,
                    'video_format' => $vlog->video_format,
                    'resolution' => $vlog->resolution,
                    'is_live' => (bool) $vlog->is_live,
                    'is_premium' => (bool) $vlog->is_premium,
                    'views_count' => $vlog->views_count,
                    'likes_count' => $vlog->likes_count,
                    'publish_date' => $vlog->publish_date,
                    'astrologer' => $vlog->astrologer ? [
                        'id' => $vlog->astrologer->id,
                        'name' => $vlog->astrologer->name,
                        'image' => $vlog->astrologer->image ? asset('storage/' . $vlog->astrologer->image) : null,
                    ] : null,
                    'categories' => $vlog->specializations->map(function ($s) {
                        return [
                            'id' => $s->id,
                            'name' => $s->name,
                        ];
                    }),
                ];
            });

        return response()->json($astrovlogs);
    }

    public function stream(Request $request, $id)
    {
        $vlog = Astrovlog::findOrFail($id);

        if (!$vlog->video_path || !Storage::disk('public')->exists($vlog->video_path)) {
            abort(404, 'Video file not found.');
        }

        $path = Storage::disk('public')->path($vlog->video_path);
        $size = filesize($path);
        $mime = mime_content_type($path) ?: 'video/mp4';
        $start = 0;
        $end = $size - 1;
        $status = 200;

        $range = $request->header('Range');
        if ($range && preg_match('/bytes=(\d*)-(\d*)/', $range, $matches)) {
            if ($matches[1] !== '') {
                $start = (int) $matches[1];
            }

            if ($matches[2] !== '') {
                $end = (int) $matches[2];
            }

            $end = min($end, $size - 1);
            $start = min($start, $end);
            $status = 206;
        }

        $length = $end - $start + 1;
        $headers = [
            'Content-Type' => $mime,
            'Accept-Ranges' => 'bytes',
            'Content-Length' => (string) $length,
            'Content-Range' => "bytes {$start}-{$end}/{$size}",
            'Cache-Control' => 'no-cache, no-store, must-revalidate',
            'Pragma' => 'no-cache',
            'Expires' => '0',
        ];

        return response()->stream(function () use ($path, $start, $length) {
            $handle = fopen($path, 'rb');

            if ($handle === false) {
                return;
            }

            try {
                fseek($handle, $start);

                $remaining = $length;
                while ($remaining > 0 && !feof($handle)) {
                    $chunkSize = min(1024 * 1024, $remaining);
                    $buffer = fread($handle, $chunkSize);

                    if ($buffer === false) {
                        break;
                    }

                    echo $buffer;
                    flush();
                    $remaining -= strlen($buffer);
                }
            } finally {
                fclose($handle);
            }
        }, $status, $headers);
    }

    public function recordView($id)
    {
        $vlog = Astrovlog::findOrFail($id);
        
        $vlog->increment('views_count');
        
        return response()->json([
            'success' => true,
            'message' => 'View recorded successfully',
            'views_count' => $vlog->fresh()->views_count
        ]);
    }
}
