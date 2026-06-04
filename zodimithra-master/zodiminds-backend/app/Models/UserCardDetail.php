<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserCardDetail extends Model
{
    protected $fillable = [
        'user_id',
        'card_holder_name',
        'card_number',
        'last_four',
        'card_type',
        'expiry_date',
        'is_default',
    ];

    /**
     * Relationship with user
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
