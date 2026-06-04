<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HealingSessionBooking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'healing_service_id', 'creator_id', 'service_slot_id',
        'full_name', 'phone_number', 'special_wish',
        'booking_date', 'status', 'amount'
    ];

    protected $casts = [
        'booking_date' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function healingService()
    {
        return $this->belongsTo(HealingService::class);
    }

    public function creator()
    {
        return $this->belongsTo(Creator::class, 'creator_id');
    }

    public function slot()
    {
        return $this->belongsTo(ServiceSlot::class, 'service_slot_id');
    }
}
