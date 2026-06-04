<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pooja extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'slug', 'description', 'duration', 'price', 'temple_location',
        'image', 'rating_avg', 'rating_count', 'total_bookings', 'is_active',
    ];

    public function categories()
    {
        return $this->belongsToMany(PoojaCategory::class, 'pooja_category_mapping', 'pooja_id', 'category_id');
    }

    public function benefits()
    {
        return $this->hasMany(PoojaBenefit::class);
    }

    public function includes()
    {
        return $this->hasMany(PoojaInclude::class);
    }

    public function pandits()
    {
        return $this->belongsToMany(Astrologer::class, 'pooja_pandits', 'pooja_id', 'astrologer_id');
    }

    public function bookings()
    {
        return $this->hasMany(PoojaBooking::class);
    }
}
