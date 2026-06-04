<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Astrologer;
use App\Services\ZoomService;
use Firebase\JWT\JWT;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\LiveSession;
use View;

class LiveSessionController extends Controller
{

    protected $sdk;

    public function __construct(ZoomService $sdk)
    {
        $this->sdk = $sdk;
    }

    public function store(Request $request, ZoomService $zoom)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'start_time' => 'required|date|after:now',
            'end_time' => 'nullable|date|after:start_time',
            'listener_count' => 'nullable|integer|min:0',
            'duration' => 'nullable|integer|min:1',
            'is_paid' => 'required|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $user = $request->user();

        $zoomMeeting = $zoom->createMeeting(
            $request->title,
            new \DateTimeImmutable($request->start_time),
            $request->duration ?? 30,
            'Asia/Kolkata',
            true,
            null,                          // or you can generate a custom password
            2                              // scheduled meeting
        );


        $roomName = $zoomMeeting['id'] ?? null;
        $password = $zoomMeeting['password'] ?? null;

        $astrologer = Astrologer::where('user_id', $user->id)->first();

        $session = LiveSession::create([
            'title' => $request->title,
            'description' => $request->description,
            'price' => $request->price,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
            'listener_count' => $request->listener_count ?? 0,
            'duration' => $request->duration,
            'created_by' => $user->id,
            'author_id' => $astrologer ? $astrologer->id : null,
            'room_name' => $roomName,
            'password' => $password,
            'zoom_meeting_id' => $request->zoom_meeting_id ?? null,
            'zoom_join_url' => $request->zoom_join_url ?? null,
            'zoom_start_url' => $request->zoom_start_url ?? null,
            'is_paid' => $request->is_paid,
        ]);

        if ($astrologer) {
            $astrologer->increment('total_sessions');
        }

        return response()->json([
            'status' => true,
            'message' => 'Live session created successfully',
            'data' => $session
        ], 201);
    }

    public function getLiveSessionDetails(Request $request, $id)
    {
        $session = LiveSession::with('creator')
            ->find($id);

        if (!$session) {
            return response()->json([
                'status' => false,
                'message' => 'Live session not found'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $session
        ]);
    }

    /**
     * Optionally, get all upcoming sessions
     */
    public function getUpcomingSessions(Request $request)
    {
        $sessions = LiveSession::where('start_time', '>', now())
            ->orderBy('start_time', 'asc')
            ->get();

        return response()->json([
            'status' => true,
            'data' => $sessions
        ]);
    }



    public function signature(Request $request)
    {
        $data = $request->validate([
            'meetingNumber' => 'required|numeric',
            'role' => 'required|in:0,1',
            'expirationSeconds' => 'sometimes|integer|min:1800|max:172800',
            'videoWebRtcMode' => 'sometimes|in:0,1',
        ]);

        $sig = $this->sdk->generateSignature(
            $data['meetingNumber'],
            $data['role'],
            $data['expirationSeconds'] ?? 3600,
            $data['videoWebRtcMode'] ?? 0
        );

        return response()->json($sig);
    }



    public function createAndJoin(Request $req, ZoomService $zoom)
    {
        // 1) create a scheduled meeting 1 minute from now
        $meeting = $zoom->createMeeting(
            'Instant Meeting',
            now()->subMinutes(20),
            30,                  // 30min duration
            'Asia/Kolkata',
            true,                // default password
            null,
            1,                   // scheduled
            []
        );

        // 2) build an SDK signature as attendee (role=0)
        $sig = $zoom->generateSignature(
            $meeting['id'],
            1,
            3600,
            0
        );

        $data = [
            'meetingNumber' => $meeting['id'],
            'password' => $meeting['password'],
            'signature' => $sig['signature'],
            'sdkKey' => $sig['sdkKey'],
        ];
        info(json_encode($data));
        // 3) return what the frontend needs
        return response()->json($data);
    }


    public function generateZoomToken(Request $request)
    {
        $sdkKey = config('services.zoom.meeting_sdk_key');
        $sdkSecret = config('services.zoom.meeting_sdk_secret');
        $meetingNumber = $request->input('meetingNumber');
        $role = (int) $request->input('role', 0);

        if (!$meetingNumber) {
            return response()->json(['error' => 'Meeting number (mn) is required'], 400);
        }

        $iat = time();
        $exp = $iat + 60 * 60;

        $payload = [
            'sdkKey' => $sdkKey,
            'mn' => $meetingNumber,
            'role' => $role,
            'iat' => $iat,
            'exp' => $exp,
            'tokenExp' => $exp
        ];

        $jwt = JWT::encode($payload, $sdkSecret, 'HS256');

        return response()->json([
            'token' => $jwt
        ]);
    }

    public function getAllLiveSessions(Request $request)
    {
        $query = LiveSession::with('author.user');

        if ($request->has('astrologer_id')) {
            $query->where('author_id', $request->astrologer_id);
        }

        $now = now();

        $liveSessions = clone $query;
        $activeSessions = $liveSessions->where('start_time', '<=', $now)
            ->where(function($q) use ($now) {
                $q->whereNull('end_time')->orWhere('end_time', '>=', $now);
            })
            ->orderBy('start_time', 'asc')
            ->get()
            ->map(fn($s) => $this->appendDuration($s));

        $upcomingSessionsQuery = clone $query;
        $upcomingSessions = $upcomingSessionsQuery->where('start_time', '>', $now)
            ->orderBy('start_time', 'asc')
            ->get()
            ->map(fn($s) => $this->appendDuration($s));

        return response()->json([
            'status' => true,
            'data' => [
                'livesessions' => $activeSessions,
                'upcomingsessios' => $upcomingSessions
            ]
        ]);
    }

    private function appendDuration(LiveSession $session): LiveSession
    {
        // Prefer stored duration, fallback to computed
        $minutes = $session->duration;

        if (!$minutes && $session->start_time && $session->end_time) {
            $minutes = $session->start_time->diffInMinutes($session->end_time);
        }

        $session->duration = (int) $minutes;
        $session->duration_formatted = $this->formatDuration((int) $minutes);

        return $session;
    }

    private function formatDuration(int $minutes): string
    {
        if ($minutes <= 0) return '';
        if ($minutes < 60) return "{$minutes} mins";

        $hrs  = intdiv($minutes, 60);
        $mins = $minutes % 60;

        return $mins > 0 ? "{$hrs} hr {$mins} mins" : "{$hrs} hr";
    }

}
