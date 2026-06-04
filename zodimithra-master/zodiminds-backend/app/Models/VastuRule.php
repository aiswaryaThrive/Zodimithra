<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VastuRule extends Model
{
    protected $fillable = [
        'room_type',
        'direction',
        'min_degree',
        'max_degree',
        'type',
        'message',
        'tip'
    ];
}
