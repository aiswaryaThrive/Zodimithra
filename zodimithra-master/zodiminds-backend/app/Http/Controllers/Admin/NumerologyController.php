<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\NumerologyService;
use App\Models\NumerologyBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class NumerologyController extends Controller
{
    // ─────────────── CRUD ───────────────

    public function index()
    {
        $services = NumerologyService::latest()->paginate(10);
        $creators = \App\Models\Creator::orderBy('name')->get();

        return view('admin.numerology.index', compact('services', 'creators'));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'duration'    => 'nullable|string|max:100',
            'price'       => 'required|numeric|min:0',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp',
            'is_popular'  => 'nullable|boolean',
            'is_active'   => 'nullable|boolean',
        ]);

        $data['slug']       = Str::slug($request->name) . '-' . Str::random(5);
        $data['is_popular'] = $request->boolean('is_popular', false);
        $data['is_active']  = $request->boolean('is_active', true);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('numerology', 'public');
        }

        NumerologyService::create($data);

        return back()->with('success', 'Numerology service created successfully.');
    }

    public function update(Request $request, NumerologyService $numerology)
    {
        $data = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'duration'    => 'nullable|string|max:100',
            'price'       => 'required|numeric|min:0',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp',
            'is_popular'  => 'nullable|boolean',
            'is_active'   => 'nullable|boolean',
        ]);

        $data['is_popular'] = $request->boolean('is_popular', false);
        $data['is_active']  = $request->boolean('is_active', true);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('numerology', 'public');
        }

        $numerology->update($data);

        return back()->with('success', 'Numerology service updated successfully.');
    }

    public function destroy(NumerologyService $numerology)
    {
        $numerology->delete();
        return back()->with('success', 'Numerology service deleted successfully.');
    }

    // ─────────────── BOOKINGS MANAGEMENT ───────────────

    public function bookings()
    {
        $bookings = NumerologyBooking::with(['user', 'service', 'expert'])
            ->latest()->paginate(15);
        return view('admin.numerology.bookings', compact('bookings'));
    }

    public function updateBookingStatus(Request $request, NumerologyBooking $booking)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,completed,cancelled',
        ]);

        $booking->update(['status' => $request->status]);
        return back()->with('success', 'Booking status updated.');
    }
}
