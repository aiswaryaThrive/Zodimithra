<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PoojaBooking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'pooja_id', 'creator_id', 'service_slot_id',
        'booking_date', 'status', 'amount'
    ];

    protected $casts = [
        'booking_date' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function pooja()
    {
        return $this->belongsTo(Pooja::class);
    }

    public function pandit()
    {
        return $this->belongsTo(Creator::class, 'creator_id');
    }

    public function slot()
    {
        return $this->belongsTo(ServiceSlot::class, 'service_slot_id');
    }
}
