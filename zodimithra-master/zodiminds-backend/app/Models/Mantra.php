<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Mantra extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'subtitle',
        'duration',
        'audio_file',
        'thumbnail',
        'play_count',
        'language',
        'is_popular',
        'status',
        'astrologer_id',
    ];

    public function astrologer()
    {
        return $this->belongsTo(Astrologer::class, 'astrologer_id');
    }

    public function categories()
    {
        return $this->belongsToMany(MantraCategory::class, 'mantra_category_map', 'mantra_id', 'category_id');
    }

    public function getAudioFileUrlAttribute()
    {
        return $this->audio_file ? asset('storage/' . $this->audio_file) : null;
    }

    public function getThumbnailUrlAttribute()
    {
        return $this->thumbnail ? asset('storage/' . $this->thumbnail) : null;
    }
}
