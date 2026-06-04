<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\NumerologyService;
use App\Models\NumerologyBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class NumerologyController extends Controller
{
    // ─────────────── LIST / DETAIL ───────────────

    public function index(Request $request)
    {
        $query = NumerologyService::where('is_active', true);

        if ($request->filled('search')) {
            $term = $request->search;
            $query->where(function ($q) use ($term) {
                $q->where('name', 'like', "%{$term}%")
                  ->orWhere('description', 'like', "%{$term}%");
            });
        }

        if ($request->filled('popular')) {
            $query->where('is_popular', true);
        }

        $services = $query->orderByDesc('total_bookings')->paginate(10);

        return response()->json($services);
    }

    public function show(NumerologyService $numerology)
    {
        $user = auth('sanctum')->user();
        $numerology->has_booked = false;
        if ($user) {
            $numerology->has_booked = NumerologyBooking::where('user_id', $user->id)
                ->where('numerology_service_id', $numerology->id)
                ->where('status', '!=', 'cancelled')
                ->exists();
        }

        return response()->json($numerology);
    }

    // ─────────────── RATE ───────────────

    public function rate(Request $request, NumerologyService $numerology)
    {
        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $newRating = (int) $request->rating;
        $oldAvg    = $numerology->rating_avg ?? 0;
        $oldCount  = $numerology->rating_count ?? 0;

        $newCount = $oldCount + 1;
        $newAvg   = (($oldAvg * $oldCount) + $newRating) / $newCount;

        $numerology->update([
            'rating_avg'   => round($newAvg, 2),
            'rating_count' => $newCount,
        ]);

        return response()->json([
            'message'    => 'Rating submitted successfully.',
            'rating_avg' => number_format($newAvg, 1),
        ]);
    }

    // ─────────────── BOOK SESSION ───────────────

    public function book(Request $request, NumerologyService $numerology)
    {
        $request->validate([
            'booking_date'    => 'nullable|date|after_or_equal:today',
            'creator_id'      => 'nullable|exists:creators,id',
            'service_slot_id' => 'required|exists:service_slots,id',
            'status'          => 'nullable|string|in:pending,confirmed',
            'full_name'       => 'nullable|string|max:255',
            'phone_number'    => 'nullable|string|max:20',
            'special_wish'    => 'nullable|string',
        ]);

        $user = $request->user();

        $slot = \App\Models\ServiceSlot::with('availability')->find($request->service_slot_id);
        if (!$slot || $slot->is_booked) {
            return response()->json(['message' => 'This time slot is no longer available.'], 422);
        }

        if ($slot->availability->service_type !== 'numerology' || $slot->availability->service_id != $numerology->id) {
            return response()->json(['message' => 'Invalid slot for this service.'], 422);
        }

        $price = $numerology->price;
        if ($user->balanceInt < $price) {
            return response()->json([
                'message'   => 'Insufficient wallet balance. Please top up your account.',
                'required'  => $price,
                'available' => $user->balanceInt,
            ], 422);
        }

        DB::beginTransaction();
        try {
            $user->withdraw($price, [
                'description'           => "Numerology booking: {$numerology->name}",
                'numerology_service_id' => $numerology->id,
                'slot_id'               => $slot->id,
            ]);

            $creatorId = $request->creator_id ?? $slot->availability->creator_id;

            $booking = NumerologyBooking::create([
                'user_id'               => $user->id,
                'numerology_service_id' => $numerology->id,
                'creator_id'            => $creatorId,
                'service_slot_id'       => $slot->id,
                'full_name'             => $request->full_name,
                'phone_number'          => $request->phone_number,
                'special_wish'          => $request->special_wish,
                'booking_date'          => $slot->availability->date->format('Y-m-d') . ' ' . $slot->start_time,
                'status'                => $request->status ?? 'pending',
                'amount'                => $price,
            ]);

            $slot->update(['is_booked' => true]);
            $numerology->increment('total_bookings');

            DB::commit();

            return response()->json([
                'message'    => 'Numerology session booked successfully!',
                'booking_id' => $booking->id,
                'status'     => $booking->status,
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Booking failed. Please try again.',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    // ─────────────── USER'S BOOKINGS ───────────────

    public function myBookings(Request $request)
    {
        $bookings = NumerologyBooking::with(['service', 'expert'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json($bookings);
    }
}
