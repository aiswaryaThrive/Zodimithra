<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NumerologyService extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'slug', 'description', 'price', 'image',
        'duration', 'is_popular', 'is_active',
        'rating_avg', 'rating_count', 'total_bookings',
    ];

    protected $casts = [
        'is_popular' => 'boolean',
        'is_active'  => 'boolean',
    ];

    public function bookings()
    {
        return $this->hasMany(NumerologyBooking::class);
    }
}
