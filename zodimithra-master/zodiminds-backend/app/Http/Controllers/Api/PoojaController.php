<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pooja;
use App\Models\PoojaBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PoojaController extends Controller
{
    // ─────────────── LIST / DETAIL ───────────────

    public function index(Request $request)
    {
        $query = Pooja::with(['categories', 'pandits.user'])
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

        $poojas = $query->orderByDesc('total_bookings')->paginate(10);

        return response()->json($poojas);
    }

    public function show(Pooja $pooja)
    {
        $pooja->load(['categories', 'benefits', 'includes', 'pandits.user']);
        
        $user = auth('sanctum')->user();
        $pooja->has_booked = false;
        if ($user) {
            $pooja->has_booked = PoojaBooking::where('user_id', $user->id)
                ->where('pooja_id', $pooja->id)
                ->where('status', '!=', 'cancelled')
                ->exists();
        }

        return response()->json($pooja);
    }

    // ─────────────── RATE POOJA ───────────────

    public function rate(Request $request, Pooja $pooja)
    {
        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $newRating    = (int) $request->rating;
        $oldAvg       = $pooja->rating_avg ?? 0;
        $oldCount     = $pooja->rating_count ?? 0;

        // Incremental average: no need to store all individual ratings
        $newCount = $oldCount + 1;
        $newAvg   = (($oldAvg * $oldCount) + $newRating) / $newCount;

        $pooja->update([
            'rating_avg'   => round($newAvg, 2),
            'rating_count' => $newCount,
        ]);

        return response()->json([
            'message'    => 'Rating submitted successfully.',
            'rating_avg' => number_format($newAvg, 1),
        ]);
    }

    // ─────────────── BOOK SESSION (Wallet Deduction) ───────────────

    public function book(Request $request, Pooja $pooja)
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

        // Verify slot belongs to this pooja (optional but good)
        if ($slot->availability->service_type !== 'pooja' || $slot->availability->service_id != $pooja->id) {
            return response()->json(['message' => 'Invalid slot for this service.'], 422);
        }

        // Check wallet balance
        $price = $pooja->price;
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
                'description' => "E-Pooja booking: {$pooja->name}",
                'pooja_id'    => $pooja->id,
                'slot_id'     => $slot->id,
            ]);

            // Determine pandit
            $creatorId = $request->creator_id ?? $slot->availability->creator_id;

            // Create booking record
            $booking = PoojaBooking::create([
                'user_id'         => $user->id,
                'pooja_id'        => $pooja->id,
                'creator_id'      => $creatorId,
                'service_slot_id' => $slot->id,
                'booking_date'    => $slot->availability->date->format('Y-m-d') . ' ' . $slot->start_time,
                'status'          => $request->status ?? 'pending',
                'amount'          => $price,
            ]);

            // 3. Mark slot as booked
            $slot->update(['is_booked' => true]);

            // Increment total_bookings counter
            $pooja->increment('total_bookings');

            DB::commit();

            return response()->json([
                'message'    => 'Pooja booked successfully!',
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
        $bookings = PoojaBooking::with(['pooja', 'pandit.astrologer.user'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json($bookings);
    }

    // ─────────────── CATEGORIES ───────────────

    public function categories()
    {
        $categories = \App\Models\PoojaCategory::orderBy('name')->get();
        return response()->json($categories);
    }
}
