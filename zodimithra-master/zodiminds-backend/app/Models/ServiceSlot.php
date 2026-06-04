<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceSlot extends Model
{
    protected $fillable = [
        'availability_id',
        'start_time',
        'end_time',
        'is_booked',
    ];

    protected $casts = [
        'is_booked' => 'boolean',
    ];

    public function availability()
    {
        return $this->belongsTo(ServiceAvailability::class, 'availability_id');
    }

    public function booking()
    {
        // Dynamic relationship based on service_type in availability
        $type = $this->availability->service_type;
        if ($type === 'pooja') {
            return $this->hasOne(PoojaBooking::class, 'service_slot_id');
        } elseif ($type === 'vastu') {
            return $this->hasOne(VastuBooking::class, 'service_slot_id');
        }
        return null;
    }
}
