<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Astrologer extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'is_popular' => 'boolean',
        'is_verified' => 'boolean',
        'is_online' => 'boolean',
        'is_ai' => 'boolean',
    ];

    protected $attributes = [
        'is_verified' => true,
        'verified' => true,
    ];

    protected $appends = ['name', 'image'];
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getNameAttribute()
    {
        return $this->user->name ?? 'Unknown Astrologer';
    }

    public function getImageAttribute()
    {
        return $this->user->image ?? null;
    }

    public function certifications()
    {
        return $this->hasMany(Certification::class);
    }

    public function specializations()
    {
        return $this->belongsToMany(Specialization::class, 'astrologer_specialization', 'astrologer_id', 'specialization_id');
    }

    public function ratings()
    {
        return $this->hasMany(Rating::class);
    }

    public function averageRating()
    {
        return $this->ratings()->avg('rating');
    }

    public function pricing()
    {
        return $this->hasOne(AstrologerPricing::class);
    }

    public function languages()
    {
        return $this->belongsToMany(
            Language::class,
            'astrologer_languages',
            'astrologer_id',
            'language_id'
        );
    }

    public function creator()
    {
        return $this->hasOne(Creator::class, 'astrologer_id');
    }
}
