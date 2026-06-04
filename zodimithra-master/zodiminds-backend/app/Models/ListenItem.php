<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ListenItem extends Model
{
    protected $fillable = [
        'category_id',
        'title',
        'subtitle',
        'author',
        'thumbnail',
        'audio_file',
        'duration',
        'play_count',
        'language',
        'type',
        'is_popular',
        'status',
    ];

    protected $casts = [
        'is_popular' => 'boolean',
        'status' => 'boolean',
        'duration' => 'integer',
        'play_count' => 'integer',
    ];

    /**
     * Get the category that owns the listen item.
     */
    public function category()
    {
        return $this->belongsTo(ListenCategory::class, 'category_id');
    }
}
