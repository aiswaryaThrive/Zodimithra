<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MantraCategory extends Model
{
    use HasFactory;

    protected $fillable = ['name'];

    public function mantras()
    {
        return $this->belongsToMany(Mantra::class, 'mantra_category_map', 'category_id', 'mantra_id');
    }
}
