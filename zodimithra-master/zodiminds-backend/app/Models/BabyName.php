<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BabyName extends Model
{
    protected $fillable = ['name', 'meaning', 'nakshatra', 'rashi', 'gender', 'language'];
}
