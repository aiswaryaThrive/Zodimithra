<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vastu extends Model
{
    protected $fillable = [
        'name', 'slug', 'description', 'duration', 'price', 
        'image', 'rating_avg', 'rating_count', 'total_bookings', 'is_active',
    ];

    public function categories()
    {
        return $this->belongsToMany(VastuCategory::class, 'vastu_category_mapping', 'vastu_id', 'category_id');
    }

    public function benefits()
    {
        return $this->hasMany(VastuBenefit::class);
    }

    public function includes()
    {
        return $this->hasMany(VastuInclude::class);
    }

    public function pandits()
    {
        return $this->belongsToMany(Astrologer::class, 'vastu_pandits', 'vastu_id', 'astrologer_id');
    }

    public function bookings()
    {
        return $this->hasMany(VastuBooking::class);
    }
}
