<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Support\Str;

class Specialization extends Model
{

    protected $guarded = [];
    protected $appends = ['image_url'];

    protected static function boot()
    {
        parent::boot();

        static::saving(function ($specialization) {
            if (empty($specialization->slug)) {
                $specialization->slug = Str::slug($specialization->name);
            }
        });
    }

    public function getImageUrlAttribute()
    {
        if ($this->image && \Illuminate\Support\Facades\Storage::disk('public')->exists($this->image)) {
            return asset('storage/' . $this->image);
        }

        return null;
    }

    public function astrologers()
    {
        return $this->belongsToMany(Astrologer::class, 'astrologer_specialization', 'specialization_id', 'astrologer_id');
    }

    public function astrovlogs()
    {
        return $this->belongsToMany(Astrovlog::class, 'astrovlog_specialization');
    }
}
