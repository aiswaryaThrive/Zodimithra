<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Str;

class Content extends Model
{
    use HasFactory;
    protected $guarded = [];
    protected $appends = ['thumbnail_url','file_full_url','is_saved'];
    protected $hidden =["thumbnail","file_url"] ;



    public function user(){
        return $this->belongsTo(User::class);
    }

    public function tags(){
        return $this->belongsToMany(Tag::class, 'content_tag');
    }

     public static function booted()
    {
        static::creating(function ($content) {
            if (empty($content->slug) && !empty($content->title)) {
                $content->slug = Str::slug($content->title . '-' . Str::random(6));
            }
        });
    }

    public function getThumbnailUrlAttribute()
    {
        return $this->thumbnail
            ? asset('storage/' . $this->thumbnail)
            : asset('images/default.jpg');
    }

    public function getFileFullUrlAttribute()
    {
        $path = $this->attributes['file_url'] ?? null;

        return $path
            ? asset('storage/' . $path)
            : null;
    }

    public function savedBy()
    {
        return $this->belongsToMany(User::class, 'saved_contents')->withTimestamps();
    }
    

    public function getIsSavedAttribute() {

        $user = auth()->user();
        if (!$user) return false;
        
        return $this->savedBy()->where('user_id', $user->id)->exists();
    }


    
}
