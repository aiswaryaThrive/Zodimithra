<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VastuInclude extends Model
{
    protected $fillable = ['vastu_id', 'title'];

    public function vastu()
    {
        return $this->belongsTo(Vastu::class);
    }
}
