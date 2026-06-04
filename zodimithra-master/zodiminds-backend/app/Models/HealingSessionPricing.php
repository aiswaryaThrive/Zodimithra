<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HealingSessionPricing extends Model
{
    protected $table = 'healing_session_pricing';

    protected $fillable = ['creator_id', 'price'];

    public function creator()
    {
        return $this->belongsTo(Creator::class);
    }
}
