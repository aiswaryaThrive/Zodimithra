<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AstrologerResource;
use App\Http\Resources\CustomerResource;
use Illuminate\Http\Request;
use App\Models\Astrologer;
use App\Models\Service;
use Illuminate\Support\Facades\Auth;
use App\Models\Content;



class AppController extends Controller
{
    public function getAstrologers()
    {
        $users = \App\Models\User::role('Astrologer')->with(['astrologer.specializations'])->get();
        return AstrologerResource::collection($users);
    }
    
    public function getOnlineAstrologers()
    {
        $users = \App\Models\User::role('Astrologer')
            ->whereHas('astrologer', function ($query) {
                $query->where('availability_status', 'online');
            })
            ->with(['astrologer.specializations'])
            ->get();

        return AstrologerResource::collection($users);
    }

    public function getAstrologer($id)
    {
        $astrologer = Astrologer::with(['user', 'specializations'])
            ->find($id);

        if (!$astrologer) {
            return response()->json(['message' => 'Astrologer not found'], 404);
        }

        return response()->json($astrologer);
    }

    public function getServices()
    {
        $services = Service::where('is_active', true)->get();
    
        return response()->json([
            'data' => $services
        ]);
    }

    public function getContents()
    {
        $contents = Content::with('user')
            ->orderBy('created_at', 'desc')
            ->get();
    
        return response()->json([
            'status' => 'success',
            'data' => $contents
        ]);
    }
    
    public function toggleSave(Request $request, $contentId)
    {
        $user = $request->user();
        $content = Content::findOrFail($contentId);

        if ($user->savedContents()->where('content_id', $contentId)->exists()) {
            $user->savedContents()->detach($contentId);
            return response()->json(['saved' => false]);
        } else {
            $user->savedContents()->attach($contentId);
            return response()->json(['saved' => true]);
        }
    }
    

    public function getUserDetails(Request $request)
{
    $user = Auth::user();

    if (!$user) {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    // Load relations
    $user->load(['customer', 'astrologer', 'roles']);

    // Choose resource based on role
    $resource = $user->hasRole('Astrologer') 
        ? AstrologerResource::make($user)
        : CustomerResource::make($user);

    // Optionally attach token or extra fields (here, no token needed)
    $resource->additional([
        'token' => $request->bearerToken(),
        'status' => 'success',
    ]);

    return $resource;
}

    
}
