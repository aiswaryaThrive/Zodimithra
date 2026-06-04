<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User;

class ChatSession extends Model
{
    use HasFactory;

    protected $guarded = [
    ];

    public function conversation()
    {
        return $this->belongsTo(Conversation::class);
    }


    public function astrologerUser()
    {
        return $this->belongsTo(User::class, 'astrologer_user_id');
    }

    public function astrologer()
    {
        return $this->belongsTo(Astrologer::class, 'astrologer_id', 'user_id');
    }
    public function customer()
    {
        return $this->belongsTo(User::class, 'customer_user_id');
    }

}
