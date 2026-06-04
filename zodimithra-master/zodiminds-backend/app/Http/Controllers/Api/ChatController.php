<?php

namespace App\Http\Controllers\Api;

use App\Events\MessageSent;
use App\Http\Controllers\Controller;
use App\Models\AdminSetting;
use App\Models\Astrologer;
use App\Models\ChatSession;
use App\Models\Conversation;
use App\Models\ChatParticipant;
use App\Models\ChatMessage;
use App\Models\Customer;
use App\Models\User;
use App\Models\ChatRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;




class ChatController extends Controller
{
    /**
     * Get all available users to chat with
     */
    public function getUsers()
    {
         $users = User::where('id', '!=', Auth::id())
        ->with('roles:id,name')
        ->select('id', 'name')
        ->get();

        return response()->json($users);
    }

    /**
     * Start or get a conversation with another user
     */
    public function startConversation($userId)
    {
        $currentUserId = Auth::id();

        info($currentUserId);
        info($userId);

        // Check if a conversation already exists
        $conversation = Conversation::whereHas('participants', function ($q) use ($currentUserId) {
            $q->where('user_id', $currentUserId);
        })->whereHas('participants', function ($q) use ($userId) {
            $q->where('user_id', $userId);
        })->first();

        if (!$conversation) {
            $conversation = Conversation::create();

            ChatParticipant::create([
                'conversation_id' => $conversation->id,
                'user_id' => $currentUserId,
            ]);

            ChatParticipant::create([
                'conversation_id' => $conversation->id,
                'user_id' => $userId,
            ]);
        }

        return response()->json($conversation);
    }

    /**
     * Get all messages for a conversation
     */
    public function getMessages($conversationId)
    {
        $conversation = Conversation::findOrFail($conversationId);

        // Security: check if user is a participant
        $isParticipant = $conversation->participants()
            ->where('user_id', Auth::id())
            ->exists();

        if (!$isParticipant) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $messages = ChatMessage::where('conversation_id', $conversationId)
            ->with('sender:id,name')
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json($messages);
    }

    /**
     * Send a new message in a conversation
     */
    public function sendMessage(Request $request, $conversationId)
    {
        $request->validate([
            'message' => 'required|string',
        ]);

        $conversation = Conversation::findOrFail($conversationId);

        $isParticipant = $conversation->participants()
            ->where('user_id', Auth::id())
            ->exists();

        if (!$isParticipant) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $message = ChatMessage::create([
            'conversation_id' => $conversationId,
            'sender_id' => Auth::id(),
            'message' => $request->message,
        ]);

        $message->load('sender:id,name');

        try {
            broadcast(new MessageSent($message))->toOthers();
        } catch (\Exception $e) {
            \Log::warning('Broadcast failed: ' . $e->getMessage());
        }

        return response()->json($message, 201);
    }

    /**
     * Get all conversations for the authenticated user with last message + unread count
     */
    public function getConversations(Request $request)
    {
        $userId = Auth::id();

        $conversations = Conversation::whereHas('participants', fn($q) => $q->where('user_id', $userId))
            ->with([
                'participants.user:id,name',
                'messages' => fn($q) => $q->latest()->limit(1),
            ])
            ->get()
            ->map(function ($conv) use ($userId) {
                $otherParticipant = $conv->participants
                    ->where('user_id', '!=', $userId)
                    ->first();

                $lastMsg = $conv->messages->first();

                $unreadCount = ChatMessage::where('conversation_id', $conv->id)
                    ->where('sender_id', '!=', $userId)
                    ->where('is_read', false)
                    ->count();

                return [
                    'id' => $conv->id,
                    'other_user' => $otherParticipant ? [
                        'id' => $otherParticipant->user->id,
                        'name' => $otherParticipant->user->name,
                    ] : null,
                    'last_message' => $lastMsg ? [
                        'text' => $lastMsg->message,
                        'time' => $lastMsg->created_at->format('h:i A'),
                        'sender_id' => $lastMsg->sender_id,
                    ] : null,
                    'unread_count' => $unreadCount,
                ];
            })
            ->filter(fn($c) => $c['other_user'] !== null)
            ->values();

        return response()->json(['status' => true, 'data' => $conversations]);
    }

    /**
     * Accept a chat request, create conversation + participants if needed
     */
    public function acceptChatRequest(Request $request, $requestId)
    {
        $chatRequest = ChatRequest::findOrFail($requestId);

        if ($chatRequest->status !== 'pending') {
            return response()->json(['message' => 'Request is not pending'], 422);
        }

        DB::transaction(function () use ($chatRequest) {
            // Create or find a conversation between these two users
            $customerId = $chatRequest->customer_id;
            $astrologerId = $chatRequest->astrologer_id;

            $conversation = Conversation::whereHas('participants', fn($q) => $q->where('user_id', $customerId))
                ->whereHas('participants', fn($q) => $q->where('user_id', $astrologerId))
                ->first();

            if (!$conversation) {
                $conversation = Conversation::create(['name' => 'private']);
                ChatParticipant::create(['conversation_id' => $conversation->id, 'user_id' => $customerId]);
                ChatParticipant::create(['conversation_id' => $conversation->id, 'user_id' => $astrologerId]);
            }

            $chatRequest->update([
                'status' => 'accepted',
                'accepted_at' => now(),
                'conversation_id' => $conversation->id,
            ]);
        });

        $chatRequest->refresh();

        return response()->json([
            'status' => true,
            'message' => 'Chat request accepted',
            'conversation_id' => $chatRequest->conversation_id,
        ]);
    }

    /**
 * Mark all messages in a conversation as read
 */
public function markAsRead($conversationId)
{
    $conversation = Conversation::findOrFail($conversationId);

    // Security: ensure user is a participant
    $isParticipant = $conversation->participants()
        ->where('user_id', Auth::id())
        ->exists();

    if (!$isParticipant) {
        return response()->json(['message' => 'Unauthorized'], 403);
    }

    ChatMessage::where('conversation_id', $conversationId)
        ->where('sender_id', '!=', Auth::id()) // don’t mark your own messages
        ->update(['is_read' => true]);

    return response()->json(['message' => 'Messages marked as read']);
}






public function startPaidChat(Request $request, $astrologerId, $customerUserId = null)
{
    $userId = $customerUserId ?? Auth::id(); // Use manually passed customer if available
    $user   = User::findOrFail($userId);


    // Get customer & wallet
    $customer = Customer::with('user')->where('user_id', $user->id)->firstOrFail();
    $customerWallet = $customer->user->wallet;

    $customerUserId = $customer->user->id;
    $customerName   = $customer->user->name;

    // Get astrologer
    $astrologer = Astrologer::with('user')->where('user_id', $astrologerId)->firstOrFail();
    $astrologerUserId = $astrologer->user->id;
    $astrologerName   = $astrologer->user->name;

    // Admin settings
    $allowCustomTime = (bool) AdminSetting::get('allow_custom_chat_time', 1);
    $defaultMinutes  = (int) AdminSetting::get('default_chat_minutes', 1);
    $extraMinutes    = (int) AdminSetting::get('extra_minutes', 0);
    $popupBeforeEnd  = (int) AdminSetting::get('popup_before_end_minutes', 1);

    // Selected minutes
    $purchasedMinutes = $allowCustomTime
        ? (int) $request->input('minutes', $defaultMinutes)
        : $defaultMinutes;

    if ($purchasedMinutes < 1) {
        $purchasedMinutes = $defaultMinutes;
    }

    // Find or create conversation
    $conversation = Conversation::whereHas('participants', fn($q) => $q->where('user_id', $customerUserId))
        ->whereHas('participants', fn($q) => $q->where('user_id', $astrologerUserId))
        ->first();

    if (!$conversation) {
        $conversation = Conversation::create(['name' => "private"]);
        ChatParticipant::create(['conversation_id' => $conversation->id, 'user_id' => $customerUserId]);
        ChatParticipant::create(['conversation_id' => $conversation->id, 'user_id' => $astrologerUserId]);
    }

    // Check for active session
    $activeSession = ChatSession::where('conversation_id', $conversation->id)
        ->where('status', 'active')
        ->first();

    if ($activeSession) {
        // ✅ Already active → don’t charge again
        $chatSession = $activeSession;
    } else {
        // Need to create a new session → check balance
        $pricePerMin = (float) $astrologer->price_per_minute;
        $totalAmount = $pricePerMin * $purchasedMinutes;

        if (!$customerWallet || $customerWallet->balance < $totalAmount) {
            return response()->json([
                'error' => 'Insufficient wallet balance for selected minutes.'
            ], 400);
        }

        // Deduct amount
        $customerWallet->withdraw($totalAmount);

        // Create new session
        $remainingSeconds = ($purchasedMinutes + $extraMinutes) * 60;

        $chatSession = ChatSession::create([
            'conversation_id'    => $conversation->id,
            'customer_user_id'   => $customerUserId,
            'astrologer_user_id' => $astrologerUserId,
            'duration'           => $purchasedMinutes,
            'purchased_minutes'  => $purchasedMinutes,
            'remaining_seconds'  => $remainingSeconds,
            'price_per_minute'   => $pricePerMin,
            'total_amount'       => $totalAmount,
            'started_at'         => now(),
            'status'             => 'active',
            'is_active'          => 1,
        ]);
    }

    return response()->json([
        'conversation'             => $conversation,
        'chat_session'             => $chatSession,
        'customer_name'            => $customerName,
        'astrologer_name'          => $astrologerName,
        'remaining_seconds'        => $chatSession->remaining_seconds,
        'extra_minutes'            => $extraMinutes,
        'popup_before_end_minutes' => $popupBeforeEnd,
    ]);
}




public function updateChatSession($chatSessionId)
{
    $session = ChatSession::findOrFail($chatSessionId);

    if ($session->status === 'ended') {
        return response()->json(['status' => $session->status]);
    }

    $extraMinutes   = (int) AdminSetting::get('extra_minutes', 0);
    $allowOverdraft = (bool) AdminSetting::get('allow_overdraft', 0);
    $pollingSeconds = 2;

    $customerWallet = User::find($session->customer_user_id)->wallet;

    // Store original used seconds before any modifications
    $originalUsedSeconds = $session->used_seconds;

    // Increment used seconds
    $session->used_seconds += $pollingSeconds;

    // Calculate remaining seconds correctly
    $purchasedSeconds = $session->purchased_minutes * 60;
    $remainingSeconds = $purchasedSeconds - $session->used_seconds;

    // Apply overdraft rules
    if ($allowOverdraft && $extraMinutes > 0) {
        $minAllowed = -($extraMinutes * 60);
        $remainingSeconds = max($remainingSeconds, $minAllowed);
    } else {
        $remainingSeconds = max($remainingSeconds, 0);
    }

    $session->remaining_seconds = $remainingSeconds;

    // Check if session should end
    if ($remainingSeconds <= 0 && (!$allowOverdraft || $remainingSeconds <= -($extraMinutes * 60))) {
        if (!$allowOverdraft || $remainingSeconds <= -($extraMinutes * 60)) {
            return $this->endChatSession($chatSessionId);
        }
    }

    // Handle per-minute deductions based on the NEW used seconds, not original
    $newUsedMinutes = floor($session->used_seconds / 60);
    $minutesToBill = $newUsedMinutes - $session->used_minutes;

    if ($minutesToBill > 0) {
        for ($i = 0; $i < $minutesToBill; $i++) {
            $deduction = $session->price_per_minute;

            if ($customerWallet->balance < $deduction) {
                if (!$allowOverdraft) {
                    // Stop chat if overdraft NOT allowed
                    $this->endChatSession($chatSessionId);
                    return response()->json([
                        'status' => 'ended',
                        'remaining_seconds' => $remainingSeconds,
                        'alert' => 'Insufficient balance'
                    ]);
                } else {
                    // Overdraft allowed → deduct anyway (negative balance)
                    $customerWallet->forceWithdraw($deduction, [
                        'chat_session_id' => $session->id,
                        'description' => 'Chat deduction (overdraft)',
                    ]);
                }
            } else {
                // Normal deduction
                $customerWallet->withdraw($deduction, [
                    'chat_session_id' => $session->id,
                    'description' => 'Chat deduction'
                ]);
            }

            $session->total_amount += $deduction;
            $session->used_minutes += 1;
        }
    }

    $session->save();

    return response()->json([
        'status' => $session->status,
        'remaining_seconds' => $remainingSeconds,
        'used_minutes' => $session->used_minutes,
        'extra_minutes_used' => $session->extra_minutes_used,
        'current_balance' => $customerWallet->balance,
    ]);
}








// public function updateChatSession($chatSessionId)
// {

    
//     $session = ChatSession::findOrFail($chatSessionId);

//     if ($session->status === 'ended') {
//         return response()->json(['status' => $session->status]);
//     }

  

//     // Fetch admin settings dynamically
//     $extraMinutes = (int) AdminSetting::get('extra_minutes', 0);
//     $popupBeforeEnd = (int) AdminSetting::get('popup_before_end_minutes', 1);
//     $allowOverdraft = (bool) AdminSetting::get('allow_overdraft', 0);
//     $popupShowEarly = (bool) AdminSetting::get('popup_show_early', 0);

//     $customerWallet = User::find($session->customer_user_id)->wallet;

//     $pollingSeconds = 20;

//     $totalPurchasedSeconds = $session->purchased_minutes * 60;
//     $extraSeconds = $session->extra_minutes * 60;
  

//     // Calculate remaining seconds
//     $totalMinutes = $session->purchased_minutes + $extraMinutes;

//     $remainingSeconds = max($session->remaining_seconds - $pollingSeconds, 0);

//     $session->remaining_seconds = $remainingSeconds;

//       $session->used_seconds += $pollingSeconds;

    


//     if ($allowOverdraft) {
//     $remainingSeconds = ($totalMinutes * 60) - $session->used_seconds;

//     info("heeh remainingSeconds : " . $remainingSeconds);
    
// } else {
//     $remainingSeconds = max(($totalMinutes * 60) - $session->used_seconds, 0);
// }



//     // Check if chat time exceeded
//     if ($session->remaining_seconds <= 0) {

//         // If overdraft allowed, allow extra minutes
//         if ($allowOverdraft && $extraMinutes > 0) {
//             $extraSecondsUsed = abs($session->remaining_seconds);
//             // Only allow up to extraMinutes
//             if ($extraSecondsUsed > $extraMinutes * 60) {
//                 return $this->endChatSession($chatSessionId);
//             }
//         } else {
//             return $this->endChatSession($chatSessionId);
//         }
//     }


//     while ($session->used_seconds >= 60) {
//         $session->used_seconds -= 60;
//         $session->used_minutes += 1;

//         // Deduct wallet per minute
//         $deduction = $session->price_per_minute;

//         if ($customerWallet->balance < $deduction && !$allowOverdraft) {
//             $this->endChatSession($chatSessionId);
//             return response()->json([
//                 'status' => 'ended',
//                 'remaining_seconds' => $session->remaining_seconds,
//                 'alert' => 'Insufficient balance'
//             ]);
//         }

//         // Withdraw from wallet
//         $customerWallet->withdraw($deduction, [
//             'chat_session_id' => $session->id,
//             'description' => 'Chat deduction'
//         ]);

//         $session->total_amount += $deduction;
//     }
//     $session->save();


    
//     // Popup logic
//     // if ($remainingSeconds <= $popupBeforeEnd * 60) {
//     //     return response()->json([
//     //         'status' => 'active',
//     //         'remaining_seconds' => $remainingSeconds,
//     //         'alert' => 'Time is almost over. Please recharge to continue.',
//     //         'session' => $session
//     //     ]);
//     // }

//     return response()->json([
//         'status' => $session->status,
//         'remaining_seconds' => $remainingSeconds,
//         'used_minutes' => $session->used_minutes,
//         'extra_minutes_used' => $session->extra_minutes_used,
//     ]);
// }











public function endChatSession($chatSessionId)
    {
        $session = ChatSession::findOrFail($chatSessionId);
        $session->is_active = 0;
        $session->status = 'ended';

        $session->ended_at = now();
        $session->save();
        return response()->json(['status' => 'ended']);
    }



// ChatController.php
public function getChatSession($conversationId)
{
    $session = ChatSession::where('conversation_id', $conversationId)
        ->where('status', 'active')
        ->first();

    if (!$session) {
        return response()->json(['message' => 'No active session'], 404);
    }

   $extraMinutes = (int) AdminSetting::get('extra_minutes', 0);
$allowOverdraft = (bool) AdminSetting::get('allow_overdraft', 0);

// Purchased seconds
$purchasedSeconds = $session->purchased_minutes * 60;
$usedSeconds = $session->used_seconds;



// Calculate remaining including extra minutes if overdraft allowed
$remainingSeconds = $purchasedSeconds - $usedSeconds;

if ($allowOverdraft && $extraMinutes > 0) {
    $remainingSeconds = max($remainingSeconds, -$extraMinutes * 60);
}

return response()->json([
    'chat_session' => $session,
    'remaining_seconds' => $remainingSeconds,
    'astrologer_name' => $session->astrologerUser->name,
    'astrologer_status' => $session?->astrologer?->availability_status,
]);

}

public function getActiveChatSessions()
{
    $userId = Auth::id();

    $activeSessions = ChatSession::where(function ($query) use ($userId) {
        $query->where('customer_user_id', $userId)
              ->orWhere('astrologer_user_id', $userId);
    })
    ->where('status', 'active')
    ->with(['conversation', 'customer:id,name', 'astrologer:id,name'])
    ->get();

    return response()->json($activeSessions);
}


public function sendChatRequest(Request $request)
{


    $customerId = auth()->id();
    $astro = Astrologer::where('user_id', $request->astrologer_id)->first();

    if (!$astro) {
        return response()->json([
            "message" => "Astrologer not found"
        ], 404);
    }

    $astrologerId = $astro->user_id; 

    // Expire old requests
    ChatRequest::where('customer_id', $customerId)
        ->where('status', 'pending')
        ->where('expires_at', '<', now())
        ->update(['status' => 'expired']);

    // Check active pending request
    $existing = ChatRequest::where('customer_id', $customerId)
        ->where('astrologer_id', $astrologerId)
        ->where('status', 'pending')
        ->where('expires_at', '>', now())
        ->first();

    if ($existing) {
        return response()->json([
            "message" => "A chat request is already pending. Please wait until it expires.",
            "status" => "pending"
        ], 409);
    }

    // Create new request
    $timeout = 60; // or dynamic
    $expiresAt = now()->addSeconds($timeout);

    $chat = ChatRequest::create([
        "customer_id" => $customerId,
        "astrologer_id" => $astrologerId,
        "status" => "pending",
        "expires_at" => $expiresAt
    ]);

    return response()->json([
        "message" => "Chat request sent successfully",
        "timeout_in_seconds" => $timeout,
        "data" => $chat,
        "status" => "success"
    ]);
}








}
