<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Astrovlog extends Model
{
    protected $fillable = [
        'title',
        'description',
        'video_url',
        'video_path',
        'thumbnail',
        'duration',
        'file_size',
        'video_format',
        'resolution',
        'is_live',
        'is_premium',
        'views_count',
        'likes_count',
        'publish_date',
        'astrologer_id',
    ];

    protected $casts = [
        'is_premium' => 'boolean',
        'is_live' => 'boolean',
        'duration' => 'integer',
        'file_size' => 'integer',
        'views_count' => 'integer',
        'likes_count' => 'integer',
        'publish_date' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function specializations()
    {
        return $this->belongsToMany(Specialization::class, 'astrovlog_specialization');
    }

    public function astrologer()
    {
        return $this->belongsTo(Astrologer::class);
    }
}

