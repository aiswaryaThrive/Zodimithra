<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VastuCategory extends Model
{
    protected $fillable = ['name', 'slug', 'image', 'is_active'];

    public function vastus()
    {
        return $this->belongsToMany(Vastu::class, 'vastu_category_mapping', 'category_id', 'vastu_id');
    }
}
