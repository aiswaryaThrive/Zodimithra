<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Customer extends Model
{
    
    protected $fillable = [
        'user_id',
        'date_of_birth',
        'birth_time',
        'birth_place',
        'palm_left',
        'palm_right',
        'marital_status',
        'gender',
        'onboarding_completed'
    ];
    protected $casts = [
    'onboarding_completed' => 'boolean',
    ];

    protected $appends = ['palm_image_urls', 'zodiac_sign'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getZodiacSignAttribute()
    {
        if (!$this->date_of_birth) return null;
        
        $trait = new class { use \App\Traits\AstrologyTrait; };
        return strtolower($trait->getZodiacSign($this->date_of_birth));
    }

    public function tasks()
    {
        return $this->hasMany(Task::class);
    }


    public function getPalmImageUrlsAttribute()
    {
        return [
            'left' => $this->palm_left ? Storage::disk('public')->url($this->palm_left) : null,
            'right' => $this->palm_right ? Storage::disk('public')->url($this->palm_right) : null,
        ];
    }
    
    
    

}
