<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;


class ChatRequest extends Model
{
    protected $guarded = [];

     public function customer()
    {
        return $this->belongsTo(User::class, 'customer_id');
    }

    public function astrologer()
    {
        return $this->belongsTo(User::class, 'astrologer_id');
    }

    public function isExpired()
    {
        return $this->expires_at && $this->expires_at->isPast();
    }

    

}
