<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DhyanaVocalGuide extends Model
{
    protected $fillable = ['name', 'audio_file', 'is_active'];

    protected $appends = ['audio_url'];

    public function getAudioUrlAttribute(): ?string
    {
        return $this->audio_file ? asset('storage/' . $this->audio_file) : null;
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true)->latest();
    }
}
