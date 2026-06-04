<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PoojaCategory extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'slug', 'image', 'is_active'];

    public function poojas()
    {
        return $this->belongsToMany(Pooja::class, 'pooja_category_mapping', 'category_id', 'pooja_id');
    }
}
