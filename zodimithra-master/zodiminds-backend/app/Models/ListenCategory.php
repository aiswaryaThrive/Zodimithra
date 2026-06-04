<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class ListenCategory extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'image',
        'description',
        'item_count',
        'item_label',
        'status',
    ];

    protected $casts = [
        'status' => 'boolean',
        'item_count' => 'integer',
    ];

    /**
     * Boot function from Laravel.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($category) {
            if (empty($category->slug)) {
                $category->slug = Str::slug($category->name);
            }
        });

        static::updating(function ($category) {
            if (empty($category->slug)) {
                $category->slug = Str::slug($category->name);
            }
        });
    }

    /**
     * Get the items for the listen category.
     */
    public function items()
    {
        return $this->hasMany(ListenItem::class, 'category_id');
    }
}
