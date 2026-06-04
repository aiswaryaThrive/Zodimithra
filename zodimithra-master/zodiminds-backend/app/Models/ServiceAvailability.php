<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class ServiceAvailability extends Model
{
    protected $fillable = [
        'creator_id',
        'service_type',
        'service_id',
        'date',
        'start_time',
        'end_time',
        'slot_duration_minutes',
        'is_active',
    ];

    protected $casts = [
        'date' => 'date',
        'is_active' => 'boolean',
    ];

    protected static function booted()
    {
        static::created(function ($availability) {
            $availability->generateSlots();
        });
    }

    public function slots()
    {
        return $this->hasMany(ServiceSlot::class, 'availability_id');
    }

    public function creator()
    {
        return $this->belongsTo(Creator::class, 'creator_id');
    }

    public function generateSlots()
    {
        $start = Carbon::parse($this->date->format('Y-m-d') . ' ' . $this->start_time);
        $end = Carbon::parse($this->date->format('Y-m-d') . ' ' . $this->end_time);
        $duration = $this->slot_duration_minutes;

        $current = $start->copy();

        while ($current->copy()->addMinutes($duration)->lte($end)) {
            $slotStart = $current->format('H:i:s');
            $current->addMinutes($duration);
            $slotEnd = $current->format('H:i:s');

            $this->slots()->create([
                'start_time' => $slotStart,
                'end_time' => $slotEnd,
                'is_booked' => false,
            ]);
        }
    }
}
