<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PoojaBenefit extends Model
{
    protected $fillable = ['pooja_id', 'title'];

    public function pooja()
    {
        return $this->belongsTo(Pooja::class);
    }
}
