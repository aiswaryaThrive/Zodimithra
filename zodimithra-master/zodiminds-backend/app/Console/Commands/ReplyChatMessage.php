<?php

namespace App\Console\Commands;

use App\Events\MessageSent;
use App\Models\ChatMessage;
use App\Models\ChatParticipant;
use App\Models\Conversation;
use Illuminate\Console\Command;

class ReplyChatMessage extends Command
{
    protected $signature = 'chat:reply {conversationId : The conversation ID} {message : The message text to send}';
    protected $description = 'Send a message as the astrologer in a conversation (for testing without astrologer app)';

    public function handle(): int
    {
        $conversationId = $this->argument('conversationId');
        $messageText = $this->argument('message');

        $conversation = Conversation::find($conversationId);

        if (!$conversation) {
            $this->error("Conversation #{$conversationId} not found.");
            return 1;
        }

        // Find the astrologer ID from the chat request associated with this conversation
        $chatRequest = \App\Models\ChatRequest::where('conversation_id', $conversationId)->first();

        if ($chatRequest) {
            $senderId = $chatRequest->astrologer_id;
        } else {
            // Fallback: pick any participant that is NOT the first one (assuming first is customer)
            $participant = ChatParticipant::where('conversation_id', $conversationId)
                ->orderBy('id', 'desc')
                ->first();

            if (!$participant) {
                $this->error("No participants found in conversation #{$conversationId}.");
                return 1;
            }
            $senderId = $participant->user_id;
        }

        $this->info("Sending as user #{$senderId} in conversation #{$conversationId}...");

        $message = ChatMessage::create([
            'conversation_id' => $conversationId,
            'sender_id' => $senderId,
            'message' => $messageText,
        ]);

        $message->load('sender:id,name');
        broadcast(new MessageSent($message));

        $this->info("✅ Message sent and broadcasted!");
        $this->line("   From: {$message->sender->name} (ID: {$senderId})");
        $this->line("   Text: {$messageText}");
        $this->line("   Time: {$message->created_at->format('h:i A')}");

        return 0;
    }
}
