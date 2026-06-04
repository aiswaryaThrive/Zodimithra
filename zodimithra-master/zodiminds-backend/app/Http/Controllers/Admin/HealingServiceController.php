<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HealingService;
use Illuminate\Http\Request;

class HealingServiceController extends Controller
{
    public function index()
    {
        $services = HealingService::latest()->paginate(10);
        return view('admin.healing-services.index', compact('services'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:healing_services,name|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $data = $request->except('image');
        $data['is_active'] = $request->has('is_active');

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('healing-services', 'public');
        }

        HealingService::create($data);
        return back()->with('success', 'Healing Service created successfully.');
    }

    public function update(Request $request, HealingService $healing_service)
    {
        $request->validate([
            'name' => 'required|max:255|unique:healing_services,name,' . $healing_service->id,
            'description' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $data = $request->except('image');
        $data['is_active'] = $request->has('is_active');

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('healing-services', 'public');
        }

        $healing_service->update($data);
        return back()->with('success', 'Healing Service updated successfully.');
    }

    public function destroy(HealingService $healing_service)
    {
        $healing_service->delete();
        return back()->with('success', 'Healing Service deleted successfully.');
    }

    public function bookings()
    {
        $bookings = \App\Models\HealingSessionBooking::with(['user', 'healingService', 'creator', 'slot'])
            ->latest()->paginate(15);
        return view('admin.healing-services.bookings', compact('bookings'));
    }

    public function updateBookingStatus(Request $request, \App\Models\HealingSessionBooking $booking)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,completed,cancelled',
        ]);

        $booking->update(['status' => $request->status]);
        return back()->with('success', 'Booking status updated.');
    }
}
