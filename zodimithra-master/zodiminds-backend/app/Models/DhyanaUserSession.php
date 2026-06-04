<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DhyanaUserSession extends Model
{
    protected $fillable = [
        'user_id', 'session_type', 'bg_music_id', 'vocal_guide_id',
        'duration_minutes', 'started_at', 'ended_at', 'is_completed',
    ];

    protected $casts = [
        'started_at'   => 'datetime',
        'ended_at'     => 'datetime',
        'is_completed' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function bgMusic()
    {
        return $this->belongsTo(DhyanaBgMusic::class, 'bg_music_id');
    }

    public function vocalGuide()
    {
        return $this->belongsTo(DhyanaVocalGuide::class, 'vocal_guide_id');
    }
}
