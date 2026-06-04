<?php

namespace App\Events;

use App\Models\ChatMessage;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class MessageSent implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public array $message;

    public function __construct(public ChatMessage $chatMessage)
    {
        $this->message = [
            'id' => $chatMessage->id,
            'conversation_id' => $chatMessage->conversation_id,
            'sender_id' => $chatMessage->sender_id,
            'message' => $chatMessage->message,
            'sender' => [
                'id' => $chatMessage->sender->id,
                'name' => $chatMessage->sender->name,
            ],
            'created_at' => $chatMessage->created_at->toISOString(),
        ];
    }

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('chat.' . $this->chatMessage->conversation_id),
        ];
    }

    public function broadcastAs(): string
    {
        return 'MessageSent';
    }

    public function broadcastWith(): array
    {
        return $this->message;
    }
}
