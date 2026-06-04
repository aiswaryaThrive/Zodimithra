<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Creator;
use App\Models\HealingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HealingController extends Controller
{
    /**
     * Get all available healing services
     */
    public function getServices()
    {
        $services = HealingService::orderBy('name')->get();
        return response()->json($services);
    }

    /**
     * Get healers filtered by service
     */
    public function getHealers(Request $request)
    {
        $query = Creator::query()
            ->whereHas('roles', function ($q) {
                $q->where('name', 'Healer');
            })
            ->with(['roles', 'languages', 'services', 'sessionPricing']);

        if ($request->has('service_id')) {
            $query->whereHas('services', function ($q) use ($request) {
                $q->where('healing_services.id', $request->service_id);
            });
        }

        if ($request->filled('search')) {
            $search = strtolower($request->search);
            $query->where('name', 'LIKE', "%{$search}%");
        }

        $healers = $query->latest()->get();

        return response()->json($healers->map(fn($h) => [
            'id' => $h->id,
            'name' => $h->unified_details['name'],
            'image' => $h->unified_details['image'],
            'cover_image' => $h->unified_details['cover_image'] ?? $h->unified_details['image'],
            'speciality' => $h->speciality ?? $h->unified_details['role'],
            'rating' => (float)($h->rating_avg ?? 0),
            'rating_count' => (int)($h->rating_count ?? 0),
            'experience' => $h->experience ?? '5',
            'total_sessions' => $h->total_sessions ?? '100',
            'languages' => $h->unified_details['languages'],
            'services' => $h->services->map(fn($s) => [
                'id' => $s->id,
                'name' => $s->name,
                'price' => (float)$s->price
            ]),
            'session_price' => $h->sessionPricing ? (float)$h->sessionPricing->price : null,
        ]));
    }

    /**
     * Book a healing session
     */
    public function bookSession(Request $request)
    {
        $request->validate([
            'healer_id' => 'required|exists:creators,id',
            'service_id' => 'nullable|exists:healing_services,id',
            'service_slot_id' => 'required|exists:service_slots,id',
            'full_name' => 'required|string|max:255',
            'phone_number' => 'required|string|max:20',
            'special_wish' => 'nullable|string',
            'status' => 'nullable|string|in:pending,confirmed',
        ]);

        $user = $request->user();
        $healer = Creator::findOrFail($request->healer_id);
        $service = $request->service_id ? HealingService::find($request->service_id) : null;
        
        // If no service provided, try to get first one from healer for price
        if (!$service && $healer->services()->exists()) {
            $service = $healer->services()->first();
        }

        $amount = $service ? $service->price : 500; // Fallback price if no service found

        if ($user->balance < $amount) {
            return response()->json(['message' => 'Insufficient wallet balance. You need ₹' . number_format((float)$amount, 2) . ' but have ₹' . number_format((float)$user->balance, 2) . '.'], 400);
        }

        $slot = \App\Models\ServiceSlot::find($request->service_slot_id);
        $bookingDate = $slot->date . ' ' . $slot->start_time;

        DB::beginTransaction();
        try {
            // Deduct from wallet
            $user->withdraw($amount, [
                'description' => "Healing session with {$healer->name}" . ($service ? " for {$service->name}" : ""),
                'healer_id' => $healer->id,
                'service_id' => $service?->id
            ]);

            // Create booking
            $booking = \App\Models\HealingSessionBooking::create([
                'user_id' => $user->id,
                'creator_id' => $healer->id,
                'healing_service_id' => $service?->id,
                'service_slot_id' => $slot->id,
                'full_name' => $request->full_name,
                'phone_number' => $request->phone_number,
                'special_wish' => $request->special_wish,
                'booking_date' => $bookingDate,
                'status' => $request->status ?? 'pending',
                'amount' => $amount,
            ]);

            DB::commit();

            return response()->json([
                'message' => 'Healing session booked successfully!',
                'booking' => $booking
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Booking failed: ' . $e->getMessage()], 500);
        }
    }

    /**
     * Get bookings of the authenticated user
     */
    public function myBookings(Request $request)
    {
        $bookings = \App\Models\HealingSessionBooking::with(['healingService', 'creator', 'slot'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json($bookings);
    }
}
