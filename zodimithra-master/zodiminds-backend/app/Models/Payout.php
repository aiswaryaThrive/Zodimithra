<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payout extends Model
{
    protected $fillable = [
        'astrologer_id',
        'gross_amount',
        'platform_fee',
        'net_amount',
        'status',
        'payment_method',
        'transaction_id',
        'paid_at',
    ];
    protected $casts = [
        'paid_at' => 'datetime',
    ];
    

    public function astrologer()
    {
        return $this->belongsTo(Astrologer::class);
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }
}
