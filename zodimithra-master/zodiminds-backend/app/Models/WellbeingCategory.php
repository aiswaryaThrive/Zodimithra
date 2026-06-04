<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WellbeingCategory extends Model
{
    protected $fillable = ['name', 'slug', 'description', 'image', 'icon', 'status'];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($category) {
            if (empty($category->slug)) {
                $category->slug = \Illuminate\Support\Str::slug($category->name);
            }
        });

        static::updating(function ($category) {
            if (empty($category->slug)) {
                $category->slug = \Illuminate\Support\Str::slug($category->name);
            }
        });
    }
}
