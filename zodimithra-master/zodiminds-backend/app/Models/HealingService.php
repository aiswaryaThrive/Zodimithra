<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HealingService extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'description', 'price', 'image', 'is_active'];

    public function creators()
    {
        return $this->belongsToMany(Creator::class, 'creator_services');
    }
}
