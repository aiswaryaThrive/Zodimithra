<?php

namespace App\Http\Controllers\Api\Astrologer;

use App\Http\Controllers\Api\ChatController;
use App\Http\Controllers\Controller;
use App\Models\Astrologer;
use App\Models\Plan;
use App\Models\Specialization;
use App\Models\Task;
use App\Models\ChatSession;
use App\Models\Customer;
use App\Models\ChatRequest;
use App\Models\Language;
use Illuminate\Http\Request;

class AstrologerController extends Controller
{
    public function getSpecializations()
    {
        $specilizations = Specialization::all();
        return response()->json($specilizations);
    }

    public function getLanguages()
    {
        $languages = Language::all();
        return response()->json($languages);
    }
    public function updateSpecializations(Request $request)
    {
        $user = $request->user();


        if (!$user->isAstrologer()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $astrologer = $user->astrologer;

        $validatedData = $request->validate([
            'specialization_ids' => 'required|array',
            'specialization_ids.*' => 'exists:specializations,id',
        ]);

        $astrologer->specializations()->sync($validatedData['specialization_ids']);

        return response()->json(['message' => 'Specializations updated successfully']);
    }


    public function assignTask(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date'    => 'nullable|date',
        ]);

        $astrologer = $request->user();
        $astrologerRecord = Astrologer::where('user_id', $astrologer->id)->firstOrFail();

        //    return response()->json([
        //         'astrologerId'    => $astrologerRecord->id,
        //     ]);

        $task = Task::create([
            'customer_id'  => $request->customer_id,
            'assigned_by' => $astrologerRecord->user_id,
            'title'        => $request->title,
            'description'  => $request->description,
            'due_date'     => $request->due_date,
        ]);

        return response()->json([
            'message' => 'Task assigned successfully',
            'task'    => $task,
        ]);
    }


    public function getAssignedTasks(Request $request)
    {
        $astrologerUser = $request->user();
    
        $astrologer = Astrologer::where('user_id', $astrologerUser->id)->firstOrFail();

        $tasks = Task::where('assigned_by', $astrologerUser->id )->get();
    
        $grouped = $tasks->groupBy('customer_id');
    
        $result = $grouped->map(function ($taskGroup, $customerId) {
    
            $customer = Customer::with('user')
                ->where('id', $customerId)
                ->first();
    
            return [
                "user_id"       => $customer->user->id,
                "customer_id" => $customer->id,
                "name"        => $customer->user->name,
                "avatar"      => $customer->user->image_url,
                "lastSession" => $customer->updated_at->format("d-m-Y"),
                "assignedTasks" => $taskGroup->count(),
            ];
        })->values();
    
        return response()->json([
            "customers" => $result
        ]);
    }
    

    public function updateTask(Request $request, Task $task)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
            'status' => 'nullable|in:pending,in_progress,completed',
        ]);

        $task->update([
            'title' => $request->title ?? $task->title,
            'description' => $request->description ?? $task->description,
            'due_date' => $request->due_date ?? null,
            'status' => $request->status ?? $task->status,
        ]);

        return response()->json([
            'message' => 'Task updated successfully',
            'task' => $task
        ]);
    }


    public function deleteTask(Task $task)
    {
        $task->delete();

        return response()->json([
            'message' => 'Task deleted successfully',
            'task_id' => $task->id
        ], 200);
    }


    public function createPlan(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'duration_days' => 'required|integer|min:1',
            'articles_limit' => 'nullable|integer|min:0',
            'webinars_limit' => 'nullable|integer|min:0',
            'description' => 'nullable|string',
            'is_active' => 'required|boolean',
        ]);

        $data['user_id'] = $request->user()->id;



        Plan::create($data);
        return redirect()->route('plans.index')->with('success', 'Plan created successfully.');
    }

    public function updateStatus(Request $request, $id)
    {

        $request->validate([
            'availability_status' => 'required|in:online,offline,busy,away',
        ]);

      $astrologer = Astrologer::where('user_id', $id)->firstOrFail();


        $astrologer->availability_status = $request->availability_status;
        $astrologer->save();

        return response()->json([
            'message' => 'Status updated successfully',
            'data' => $astrologer,
        ]);
    }

    // public function getChatRequests()
    // {
    //     $astrologerId = auth()->id();   
    //     // Expire old requests
    //     ChatRequest::where('astrologer_id', $astrologerId)
    //         ->where('status', 'pending')
    //         ->where('expires_at', '<', now())
    //         ->update(['status' => 'expired']);
    
    //     // Get only active pending requests
    //     $requests = ChatRequest::where('astrologer_id', $astrologerId)
    //         ->whereIn('status', ['pending','expired'])
    //         ->with('customer')
    //         ->get();
    
    //     return $requests;
    // }

    // public function handleChatRequest(Request $request)
    // {
    //     $request->validate([
    //         'request_id' => 'required|exists:chat_requests,id',
    //         'action' => 'required|in:accept,reject'
    //     ]);

    //     $astrologerId = auth()->id();

    //     // Fetch the chat request
    //     $chatRequest = ChatRequest::where('id', $request->request_id)
    //         ->where('astrologer_id', $astrologerId)
    //         ->first();

    //     if (!$chatRequest) {
    //         return response()->json(["message" => "Chat request not found"], 404);
    //     }

    //     // Check expiration
    //     if ($chatRequest->expires_at < now()) {
    //         $chatRequest->update(['status' => 'expired']);
            
    //         return response()->json([
    //             "message" => "Chat request already expired",
    //             "status" => "expired"
    //         ], 410);
    //     }

    //     // Only pending requests can be processed
    //     if ($chatRequest->status !== 'pending') {
    //         return response()->json([
    //             "message" => "Chat request already processed",
    //             "status" => $chatRequest->status
    //         ], 409);
    //     }

    //     // Perform the action
    //     if ($request->action === 'accept') {
    //         $chatRequest->update([
    //             'status' => 'accepted',
    //             'accepted_at' => now()
    //         ]);

    //         return response()->json([
    //             "message" => "Chat request accepted",
    //             "status" => "accepted",
    //             "data" => $chatRequest
    //         ]);
    //     }

    //     if ($request->action === 'reject') {
    //         $chatRequest->update([
    //             'status' => 'rejected',
    //             'rejected_at' => now()
    //         ]);

    //         return response()->json([
    //             "message" => "Chat request rejected",
    //             "status" => "rejected",
    //             "data" => $chatRequest
    //         ]);
    //     }
    // }

    public function handleChatRequest(Request $request)
{
    $request->validate([
        'request_id' => 'required|exists:chat_requests,id',
        'action'     => 'required|in:accept,reject'
    ]);
    
    $astrologerUserId = auth()->id();
   
    // Fetch the chat request
    $chatRequest = ChatRequest::where('id', $request->request_id)
        ->where('astrologer_id', $astrologerUserId)
        ->first();

    if (!$chatRequest) {
        return response()->json(["message" => "Chat request not found"], 404);
    }

    // Check expiration
    if ($chatRequest->expires_at < now()) {
        $chatRequest->update(['status' => 'expired']);

        return response()->json([
            "message" => "Chat request already expired",
            "status"  => "expired"
        ], 410);
    }

    // Only pending requests can be processed
    if ($chatRequest->status !== 'pending') {
        return response()->json([
            "message" => "Chat request already processed",
            "status"  => $chatRequest->status
        ], 409);
    }

    $astrologerUserId = $chatRequest->astrologer_id; // this is actually user_id

    $astrologerModel = Astrologer::where('user_id', $astrologerUserId)->firstOrFail();
    $astrologerModelId = $astrologerModel->id; // correct astrologer.id

    $customerUserId = $chatRequest->customer_id;

    if ($request->action === 'accept') {

        // Mark accepted
        $chatRequest->update([
            'status'      => 'accepted',
            'accepted_at' => now()
        ]);
    
        // CUSTOMER (user_id)
        $customerUserId = $chatRequest->customer_id;
    
        // ASTROLOGER: convert user_id → astrologer.id
        $astrologerUserId = $chatRequest->astrologer_id; // user_id
        $astrologerModel  = Astrologer::where('user_id', $astrologerUserId)->firstOrFail();
        $astrologerModelId = $astrologerModel->id; // ← correct astrologer.id
    
        // Fake minutes
        $fakeRequest = new \Illuminate\Http\Request();
        $fakeRequest->replace([
            'minutes' => $chatRequest->minutes ?? null
        ]);
    
        // Start paid chat
        $chatController = new ChatController();
        $response       = $chatController->startPaidChat($fakeRequest, $astrologerModelId, $customerUserId);
    
        $chatData = $response->getData(true);

        if (!empty($chatData['conversation']['id'])) {
            $chatRequest->conversation_id = $chatData['conversation']['id'];
            $chatRequest->save();
        }
        
    
        return response()->json([
            "message"          => "Chat request accepted, chat started",
            "status"           => "accepted",
            "conversation"     => $chatData['conversation'],
            "chat_session"     => $chatData['chat_session'],
            "remaining_seconds"=> $chatData['remaining_seconds']
        ]);
    }
    
    

    // ⭐ IF ASTRO REJECTS
    if ($request->action === 'reject') {
        $chatRequest->update([
            'status'      => 'rejected',
            'rejected_at' => now()
        ]);

        return response()->json([
            "message" => "Chat request rejected",
            "status"  => "rejected"
        ]);
    }
}


    // public function getRecentChatData(Request $request)
    // {
    //     $userId = auth()->id();  // astrologer USER ID (stored in chat_sessions)
    
    //     // 1️⃣ RECENT CHATS
    //     $recentChats = ChatSession::where('astrologer_user_id', $userId)
    //         ->with(['customer:id,name'])
    //         ->orderByRaw('CASE WHEN ended_at IS NULL THEN 0 ELSE 1 END')
    //         ->orderBy('updated_at', 'DESC')
    //         ->limit(10)
    //         ->get();
    
    //     // 2️⃣ RECENT ACCEPTED REQUESTS
    //     $acceptedRequests = ChatRequest::where('astrologer_id', $userId)
    //         ->where('status', 'accepted')
    //         ->with(['customer:id,name'])
    //         ->orderBy('accepted_at', 'DESC')
    //         ->limit(10)
    //         ->get();
    
    //     return response()->json([
    //         'recent_chats' => $recentChats,
    //         'recent_accepted_requests' => $acceptedRequests
    //     ]);
    // }
    
    public function getChatOverview()
    {
        $userId = auth()->id();   
    
        ChatRequest::where('astrologer_id', $userId)
            ->where('status', 'pending')
            ->where('expires_at', '<', now())
            ->update(['status' => 'expired']);
    
        $requests = ChatRequest::where('astrologer_id', $userId)
            ->whereIn('status', ['pending', 'expired'])
            ->with('customer:id,name,image')
            ->orderBy('created_at', 'DESC')
            ->get();
    
        // ------------------------------------------------------
        // 3️⃣ GET RECENT CHAT SESSIONS (active + ended)
        // ------------------------------------------------------
        $recentChats = ChatSession::where('astrologer_user_id', $userId)
            ->with('customer:id,name,image')
            ->orderByRaw('CASE WHEN ended_at IS NULL THEN 0 ELSE 1 END')
            ->orderBy('updated_at', 'DESC')
            ->limit(10)
            ->get();
    
        // ------------------------------------------------------
        // 4️⃣ GET RECENT ACCEPTED REQUESTS
        // ------------------------------------------------------
        $acceptedRequests = ChatRequest::where('astrologer_id', $userId)
            ->where('status', 'accepted')
            ->with(['customer'])
            ->orderBy('accepted_at', 'DESC')
            ->limit(10)
            ->get();
    
        // ------------------------------------------------------
        // 5️⃣ RETURN EVERYTHING TO FRONTEND
        // ------------------------------------------------------
        return response()->json([
            'requests' => $requests,
            'recent_chats' => $recentChats,
            'recent_accepted_requests' => $acceptedRequests
        ]);
    }
    
    


}

