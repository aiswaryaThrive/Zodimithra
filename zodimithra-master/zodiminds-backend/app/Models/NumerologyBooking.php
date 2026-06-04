<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NumerologyBooking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'numerology_service_id', 'creator_id', 'service_slot_id',
        'full_name', 'phone_number', 'special_wish',
        'booking_date', 'status', 'amount',
    ];

    protected $casts = [
        'booking_date' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function service()
    {
        return $this->belongsTo(NumerologyService::class, 'numerology_service_id');
    }

    public function expert()
    {
        return $this->belongsTo(Creator::class, 'creator_id');
    }

    public function slot()
    {
        return $this->belongsTo(ServiceSlot::class, 'service_slot_id');
    }
}
