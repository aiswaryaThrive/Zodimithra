<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ChatMessage;
use App\Models\ChatParticipant;
use App\Models\Conversation;
use App\Services\AiChatService;
use App\Services\AiHelperService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class AiController extends Controller
{
    public function getAiInsight(Request $request)
    {
        $user = $request->user();
        $dob = $user->customer->date_of_birth;
        $sign = $this->calculateZodiac($dob);


        // Cache key per user per day
        $cacheKey = "zodiac_insight:{$user->id}:" . now()->format('Y-m-d');

        // Check cache
        if (Cache::has($cacheKey)) {
            return response()->json([
                'success' => true,
                'insight' => Cache::get($cacheKey),
            ]);
        }


        $jsonSchema = [];
        $command = "Generate a short, uplifting horoscope recommendation for {$sign} today.";
        $content = ['dob' => $dob, 'sign' => $sign];

        $aiResponse = AiHelperService::callAiApi($jsonSchema, $command, $content);

        if ($aiResponse['success']) {
            $insight = $aiResponse['data']['message'] ?? "Trust your instincts today!";
            Cache::put($cacheKey, $insight, 86400);

            return response()->json([
                'success' => true,
                'insight' => $insight,
            ]);
        }


        return response()->json([
            'success' => false,
            'insight' => "Trust your instincts today!",
            'message' => $aiResponse['message'] ?? "AI error",
        ]);
    }

    public function getPalmReading(Request $request)
    {
        $user = $request->user();
        $dob = $user->customer->date_of_birth;
        $sign = $this->calculateZodiac($dob);

        $attributes = $request->palm_attributes;

        $jsonSchema = [];

        $command = " You are an experienced astrologer and palm reader who interprets life through intuition and cosmic wisdom. Write a palm reading as if spoken during a personal consultation. Rules: - Never mention technical palm attributes, numbers, or analysis terms - Do not describe lines or measurements explicitly - Speak symbolically and intuitively - Blend zodiac influence gently into the reading - Emphasize life purpose, emotional depth, relationships, career direction, and spiritual growth - Maintain a peaceful, uplifting, and wise tone - Plain text only, no formatting ";

        $content = [
            'dob' => $dob,
            'sign' => $sign,
            'palm_attributes' => $attributes
        ];

        $aiResponse = AiHelperService::callAiApi(
            $jsonSchema,
            $command,
            $content
        );

        return response()->json($aiResponse);
    }

    // public function getPalmReading(Request $request)
    // {
    //     $user = $request->user();
    //     $dob = $user->customer->date_of_birth;
    //     $sign = $this->calculateZodiac($dob);

    //     $attributes = $request->palm_attributes;

    //     $jsonSchema = [];

    //    $command = " You are an experienced astrologer and palm reader who interprets life through intuition and cosmic wisdom. Write a palm reading as if spoken during a personal consultation. Rules: - Never mention technical palm attributes, numbers, or analysis terms - Do not describe lines or measurements explicitly - Speak symbolically and intuitively - Blend zodiac influence gently into the reading - Emphasize life purpose, emotional depth, relationships, career direction, and spiritual growth - Maintain a peaceful, uplifting, and wise tone - Plain text only, no formatting ";

    //     $content = [
    //         'dob' => $dob,
    //         'sign' => $sign,
    //         'palm_attributes' => $attributes
    //     ];

    //     $aiResponse = AiHelperService::callAiApi(
    //         $jsonSchema,
    //         $command,
    //         $content
    //     );

    //     $insight =
    //         data_get($aiResponse, 'data.choices.0.message.content')
    //         ?? data_get($aiResponse, 'data.result')
    //         ?? data_get($aiResponse, 'data.output')
    //         ?? "Your palm shows strong positive energy.";

    //     return response()->json([
    //         'success' => true,
    //         'insight' => $insight,
    //     ]);

    // }


    private function calculateZodiac($dob)
    {
        $date = \Carbon\Carbon::parse($dob);
        $day = $date->day;
        $month = $date->month;

        $zodiacSigns = [
            ['sign' => 'Capricorn', 'start' => [12, 22], 'end' => [1, 19]],
            ['sign' => 'Aquarius', 'start' => [1, 20], 'end' => [2, 18]],
            ['sign' => 'Pisces', 'start' => [2, 19], 'end' => [3, 20]],
            ['sign' => 'Aries', 'start' => [3, 21], 'end' => [4, 19]],
            ['sign' => 'Taurus', 'start' => [4, 20], 'end' => [5, 20]],
            ['sign' => 'Gemini', 'start' => [5, 21], 'end' => [6, 20]],
            ['sign' => 'Cancer', 'start' => [6, 21], 'end' => [7, 22]],
            ['sign' => 'Leo', 'start' => [7, 23], 'end' => [8, 22]],
            ['sign' => 'Virgo', 'start' => [8, 23], 'end' => [9, 22]],
            ['sign' => 'Libra', 'start' => [9, 23], 'end' => [10, 22]],
            ['sign' => 'Scorpio', 'start' => [10, 23], 'end' => [11, 21]],
            ['sign' => 'Sagittarius', 'start' => [11, 22], 'end' => [12, 21]],
        ];

        foreach ($zodiacSigns as $z) {
            if (($month == $z['start'][0] && $day >= $z['start'][1]) || ($month == $z['end'][0] && $day <= $z['end'][1])) {
                return $z['sign'];
            }
        }

        return 'Capricorn';
    }




    public function startAiConversation(Request $request)
    {

        $customerUserId = $request->user()->id;
        $aiUser = AiChatService::getAiUser();


        $conversation = Conversation::whereHas('participants', fn($q) => $q->where('user_id', $customerUserId))
            ->whereHas('participants', fn($q) => $q->where('user_id', $aiUser->id))
            ->first();

        if (!$conversation) {
            $conversation = Conversation::create(['name' => 'AI Chat']);
            ChatParticipant::create([
                'conversation_id' => $conversation->id,
                'user_id' => $customerUserId,
            ]);
            ChatParticipant::create([
                'conversation_id' => $conversation->id,
                'user_id' => $aiUser->id,
            ]);
        }

        return $conversation;
    }

    public function sendAiMessage($conversationId, $messageText)
    {
        $aiUser = AiChatService::getAiUser();

        $message = ChatMessage::create([
            'conversation_id' => $conversationId,
            'sender_id' => $aiUser->id,
            'message' => $messageText,
            'is_read' => 0,
        ]);

        return $message;
    }

    public function sendMessage(Request $request, $conversationId)
    {



        $request->validate(['message' => 'required|string']);



        $message = ChatMessage::create([
            'conversation_id' => $conversationId,
            'sender_id' => auth()->id(),
            'message' => $request->message,
        ]);



        $jsonSchema = [
            "type" => "object",
            "properties" => [
                "reply" => ["type" => "string"],
            ],
            "required" => ["reply"]
        ];


        $command = "Generate a minimal conversational reply to the user message in JSON format following the schema.";

        $content = [
            'message' => $request->message
        ];


        // --- Trigger AI response ---
        $conversation = Conversation::find($conversationId);
        $aiUser = AiChatService::getAiUser();

        if ($aiUser) {
            // Call your AI API
            $response = AiChatService::callAiApi(
                $jsonSchema,
                $command,
                $content
            );

            info(" response ", $response);
            if ($response['success'] && !empty($response['data']['reply'])) {
                $this->sendAiMessage($conversation->id, $response['data']['reply']);
            }
        }

        return response()->json($message, 201);
    }

    public function getMessages($conversationId)
    {
        $messages = ChatMessage::where('conversation_id', $conversationId)
            ->with('sender:id,name')
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json(['success' => true, 'messages' => $messages]);
    }


}
