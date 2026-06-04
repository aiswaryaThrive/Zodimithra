<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Creator extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'type',
        'astrologer_id',
        'image',
        'created_by',
        'experience',
        'total_sessions',
        'bio',
        'rating_avg',
        'rating_count',
        'cover_image',
        'speciality',
    ];

    protected $appends = ['unified_details'];

    public function astrologer()
    {
        return $this->belongsTo(Astrologer::class, 'astrologer_id');
    }

    public function user()
    {
        return $this->hasOneThrough(User::class, Astrologer::class, 'id', 'id', 'astrologer_id', 'user_id');
    }

    public function mantras()
    {
        return $this->hasMany(Mantra::class);
    }

    public function services()
    {
        return $this->belongsToMany(HealingService::class, 'creator_services');
    }

    public function ratings()
    {
        return $this->hasMany(Rating::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function roles()
    {
        return $this->belongsToMany(CreatorRole::class, 'creator_roles', 'creator_id', 'role_id');
    }

    public function languages()
    {
        return $this->belongsToMany(Language::class, 'creator_languages');
    }

    public function sessionPricing()
    {
        return $this->hasOne(HealingSessionPricing::class);
    }

    public function updateRatings()
    {
        $this->update([
            'rating_count' => $this->ratings()->count(),
            'rating_avg' => $this->ratings()->avg('rating') ?? 0.00,
        ]);
    }

    public function addRating($ratingValue)
    {
        $oldCount = $this->rating_count ?? 0;
        $oldAvg = $this->rating_avg ?? 0.00;
        
        $newCount = $oldCount + 1;
        $newAvg = (($oldAvg * $oldCount) + $ratingValue) / $newCount;

        $this->update([
            'rating_count' => $newCount,
            'rating_avg' => round($newAvg, 2),
        ]);
    }

    public function getUnifiedDetailsAttribute()
    {
        if ($this->type === 'astrologer' && $this->astrologer) {
            $astrologer = $this->astrologer;
            $user = $astrologer->user;
            return [
                'name' => $astrologer->name ?? $this->name,
                'image' => $user->image_url ?? null,
                'cover_image' => null,
                'role' => $astrologer->role ?? 'Astrologer',
                'speciality' => null,
            ];
        }

        $roles = $this->roles->pluck('name')->implode(', ');
        return [
            'name' => $this->name,
            'image' => $this->image ? asset('storage/' . $this->image) : null,
            'cover_image' => $this->cover_image ? asset('storage/' . $this->cover_image) : null,
            'role' => !empty($roles) ? $roles : null,
            'speciality' => $this->speciality,
            'languages' => $this->languages->pluck('name')->toArray(),
            'experience' => $this->experience,
            'total_sessions' => $this->total_sessions,
        ];
    }
}
