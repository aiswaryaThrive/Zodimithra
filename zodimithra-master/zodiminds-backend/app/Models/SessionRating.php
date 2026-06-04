<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SessionRating extends Model
{

    protected $guarded = [];

    public function session()
    {
        return $this->belongsTo(LiveSession::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
