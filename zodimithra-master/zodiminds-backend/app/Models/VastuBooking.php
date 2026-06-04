<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VastuBooking extends Model
{
    protected $fillable = [
        'user_id', 'vastu_id', 'creator_id', 'service_slot_id',
        'booking_date', 'status', 'amount'
    ];

    protected $casts = [
        'booking_date' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function vastu()
    {
        return $this->belongsTo(Vastu::class);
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
