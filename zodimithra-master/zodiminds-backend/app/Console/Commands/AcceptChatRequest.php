<?php

namespace App\Console\Commands;

use App\Models\ChatParticipant;
use App\Models\ChatRequest;
use App\Models\Conversation;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class AcceptChatRequest extends Command
{
    protected $signature = 'chat:accept-request {requestId : The ID of the chat request to accept}';
    protected $description = 'Accept a pending chat request and create a conversation';

    public function handle(): int
    {
        $requestId = $this->argument('requestId');
        $chatRequest = ChatRequest::find($requestId);

        if (!$chatRequest) {
            $this->error("Chat request #{$requestId} not found.");
            return 1;
        }

        if ($chatRequest->status !== 'pending' && !($chatRequest->status === 'accepted' && is_null($chatRequest->conversation_id))) {
            $this->error("Chat request #{$requestId} is not pending and already has a conversation. Status: {$chatRequest->status}");
            return 1;
        }

        if ($chatRequest->status === 'accepted' && is_null($chatRequest->conversation_id)) {
            $this->warn("Chat request #{$requestId} was marked as accepted but is missing its conversation. Re-creating now...");
        }

        $customerId = $chatRequest->customer_id;
        $astrologerId = $chatRequest->astrologer_id;

        $this->info("Accepting request from user #{$customerId} to astrologer #{$astrologerId}...");

        DB::transaction(function () use ($chatRequest, $customerId, $astrologerId) {
            $conversation = Conversation::whereHas('participants', fn($q) => $q->where('user_id', $customerId))
                ->whereHas('participants', fn($q) => $q->where('user_id', $astrologerId))
                ->first();

            if (!$conversation) {
                $conversation = Conversation::create(['name' => 'private']);
                ChatParticipant::create(['conversation_id' => $conversation->id, 'user_id' => $customerId]);
                ChatParticipant::create(['conversation_id' => $conversation->id, 'user_id' => $astrologerId]);
                $this->line("Created new conversation #{$conversation->id}");
            } else {
                $this->line("Existing conversation found: #{$conversation->id}");
            }

            $chatRequest->update([
                'status' => 'accepted',
                'accepted_at' => now(),
                'conversation_id' => $conversation->id,
            ]);
        });

        $chatRequest->refresh();

        $this->info("✅ Chat request #{$requestId} accepted!");
        $this->info("   Conversation ID: {$chatRequest->conversation_id}");
        $this->newLine();
        $this->line("Now you can reply as astrologer:");
        $this->line("  php artisan chat:reply {$chatRequest->conversation_id} \"Your message here\"");

        return 0;
    }
}
