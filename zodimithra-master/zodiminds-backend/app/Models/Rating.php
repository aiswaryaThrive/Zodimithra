<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rating extends Model
{
    protected $fillable = [
        'astrologer_id',
        'creator_id',
        'customer_user_id',
        'rating',
        'review'
    ];

    protected static function booted()
    {
        static::created(function ($rating) {
            if ($rating->creator_id && $rating->creator) {
                $rating->creator->addRating($rating->rating);
            }
        });

        static::updated(function ($rating) {
            if ($rating->creator_id && $rating->creator) {
                $rating->creator->updateRatings();
            }
        });

        static::deleted(function ($rating) {
            if ($rating->creator_id && $rating->creator) {
                $rating->creator->updateRatings();
            }
        });
    }

    public function astrologer()
    {
        return $this->belongsTo(Astrologer::class);
    }

    public function creator()
    {
        return $this->belongsTo(Creator::class);
    }

    public function customer()
    {
        return $this->belongsTo(User::class, 'customer_user_id');
    }
}
