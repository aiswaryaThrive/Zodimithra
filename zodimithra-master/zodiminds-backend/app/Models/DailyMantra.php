<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DailyMantra extends Model
{
    protected $fillable = [
        'title',
        'thumbnail',
        'audio_url',
        'transcript',
        'duration',
        'day_of_week',
        'description'
    ];
}
