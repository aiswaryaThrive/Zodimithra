<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AstrologerPricing extends Model
{
    use HasFactory;

    protected $table = 'astrologer_pricing';

    protected $fillable = [
        'astrologer_id',
        'chat_price',
        'call_price',
        'video_price',
    ];

    public function astrologer()
    {
        return $this->belongsTo(Astrologer::class);
    }
}
