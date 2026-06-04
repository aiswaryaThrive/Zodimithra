<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DhyanaBgMusic extends Model
{
    protected $table = 'dhyana_bg_music';

    protected $fillable = ['name', 'slug', 'icon', 'audio_file', 'sort_order', 'is_active', 'category'];

    protected $appends = ['icon_url', 'audio_url'];

    public function getIconUrlAttribute(): ?string
    {
        return $this->icon ? asset('storage/' . $this->icon) : null;
    }

    public function getAudioUrlAttribute(): ?string
    {
        return $this->audio_file ? asset('storage/' . $this->audio_file) : null;
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('sort_order');
    }
}
