<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CreatorRole extends Model
{
    use HasFactory;

    protected $table = 'creator_available_roles';

    protected $fillable = ['name'];

    public function creators()
    {
        return $this->belongsToMany(Creator::class, 'creator_roles', 'role_id', 'creator_id');
    }
}
