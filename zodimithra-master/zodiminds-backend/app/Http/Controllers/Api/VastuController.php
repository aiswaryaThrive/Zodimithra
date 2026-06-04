<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vastu;
use App\Models\VastuBooking;
use App\Models\VastuCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class VastuController extends Controller
{
    // ─────────────── LIST / DETAIL ───────────────

    public function index(Request $request)
    {
        $query = Vastu::with(['categories', 'pandits.user'])
                    ->where('is_active', true);

        // Filter by category
        if ($request->filled('category')) {
            $query->whereHas('categories', fn($q) =>
                $q->where('slug', $request->category)
            );
        }

        // Search by name or description
        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where(function ($q) use ($searchTerm) {
                $q->where('name', 'like', '%' . $searchTerm . '%')
                    ->orWhere('description', 'like', '%' . $searchTerm . '%');
            });
        }

        $vastus = $query->orderByDesc('total_bookings')->paginate(10);

        return response()->json($vastus);
    }

    public function show(Vastu $vastu)
    {
        $vastu->load(['categories', 'benefits', 'includes', 'pandits.user']);

        $user = auth('sanctum')->user();
        $vastu->has_booked = false;
        if ($user) {
            $vastu->has_booked = VastuBooking::where('user_id', $user->id)
                ->where('vastu_id', $vastu->id)
                ->where('status', '!=', 'cancelled')
                ->exists();
        }

        return response()->json($vastu);
    }

    // ─────────────── RATE VASTU ───────────────

    public function rate(Request $request, Vastu $vastu)
    {
        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $newRating    = (int) $request->rating;
        $oldAvg       = $vastu->rating_avg ?? 0;
        $oldCount     = $vastu->rating_count ?? 0;

        // Incremental average
        $newCount = $oldCount + 1;
        $newAvg   = (($oldAvg * $oldCount) + $newRating) / $newCount;

        $vastu->update([
            'rating_avg'   => round($newAvg, 2),
            'rating_count' => $newCount,
        ]);

        return response()->json([
            'message'    => 'Rating submitted successfully.',
            'rating_avg' => number_format($newAvg, 1),
        ]);
    }

    // ─────────────── BOOK SESSION (Wallet Deduction) ───────────────

    public function book(Request $request, Vastu $vastu)
    {
        $request->validate([
            'booking_date'    => 'nullable|date|after_or_equal:today',
            'creator_id'      => 'nullable|exists:creators,id',
            'service_slot_id' => 'required|exists:service_slots,id',
            'status'          => 'nullable|string|in:pending,confirmed',
        ]);

        $user = $request->user();

        // 1. Validate Service Slot
        $slot = \App\Models\ServiceSlot::with('availability')->find($request->service_slot_id);
        if (!$slot || $slot->is_booked) {
            return response()->json(['message' => 'This time slot is no longer available.'], 422);
        }

        // Verify slot belongs to this vastu service
        if ($slot->availability->service_type !== 'vastu' || $slot->availability->service_id != $vastu->id) {
            return response()->json(['message' => 'Invalid slot for this service.'], 422);
        }

        // Check wallet balance
        $price = $vastu->price;
        if ($user->balanceInt < $price) {
            return response()->json([
                'message' => 'Insufficient wallet balance. Please top up your account.',
                'required' => $price,
                'available' => $user->balanceInt,
            ], 422);
        }

        DB::beginTransaction();
        try {
            // Deduct from wallet
            $user->withdraw($price, [
                'description' => "Vastu booking: {$vastu->name}",
                'vastu_id'    => $vastu->id,
                'slot_id'     => $slot->id,
            ]);

            // Determine pandit
            $creatorId = $request->creator_id ?? $slot->availability->creator_id;

            // Create booking record
            $booking = VastuBooking::create([
                'user_id'         => $user->id,
                'vastu_id'        => $vastu->id,
                'creator_id'      => $creatorId,
                'service_slot_id' => $slot->id,
                'booking_date'    => $slot->availability->date->format('Y-m-d') . ' ' . $slot->start_time,
                'status'          => $request->status ?? 'pending',
                'amount'          => $price,
            ]);

            // 3. Mark slot as booked
            $slot->update(['is_booked' => true]);

            // Increment total_bookings counter
            $vastu->increment('total_bookings');

            DB::commit();

            return response()->json([
                'message'    => 'Vastu booked successfully!',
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
        $bookings = VastuBooking::with(['vastu', 'pandit.astrologer.user'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json($bookings);
    }

    // ─────────────── CATEGORIES ───────────────

    public function categories()
    {
        $categories = VastuCategory::orderBy('name')->get();
        return response()->json($categories);
    }

    // ─────────────── RULES ───────────────

    public function getRules(Request $request)
    {
        $query = \App\Models\VastuRule::query();
        if ($request->has('search')) {
            $query->where('room_type', 'like', '%' . $request->search . '%');
        }
        $rules = $query->get();
        // optionally structure by room_type
        return response()->json($rules);
    }
}
