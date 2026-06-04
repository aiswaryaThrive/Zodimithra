<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FamilyMember extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'date_of_birth',
        'birth_time',
        'birth_place',
        'current_location',
        'current_latitude',
        'current_longitude',
        'latitude',
        'longitude',
        'zodiac_sign',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
