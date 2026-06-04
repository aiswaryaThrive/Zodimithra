<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Vastu;
use App\Models\VastuCategory;
use App\Models\VastuBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class VastuController extends Controller
{
    // ─────────────── CRUD ───────────────

    public function index()
    {
        $vastus = Vastu::with(['categories', 'pandits'])->latest()->paginate(10);
        $categories = VastuCategory::orderBy('name')->get();
        $pandits = \App\Models\Astrologer::with('user')->get();

        return view('admin.vastus.index', compact('vastus', 'categories', 'pandits'));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'duration'        => 'nullable|string|max:100',
            'price'           => 'required|numeric|min:0',
            'image'           => 'nullable|image|mimes:jpeg,png,jpg,webp',
            'is_active'       => 'nullable|boolean',
            'category_ids'    => 'nullable|array',
            'category_ids.*'  => 'exists:vastu_categories,id',
            'pandit_ids'      => 'nullable|array',
            'pandit_ids.*'    => 'exists:astrologers,id',
            'benefits'        => 'nullable|array',
            'benefits.*'      => 'string|max:255',
            'includes'        => 'nullable|array',
            'includes.*'      => 'string|max:255',
        ]);

        $data['slug'] = Str::slug($request->name) . '-' . Str::random(5);
        $data['is_active'] = $request->boolean('is_active', true);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('vastus', 'public');
        }

        $vastu = Vastu::create($data);

        // Sync categories
        if ($request->filled('category_ids')) {
            $vastu->categories()->sync($request->category_ids);
        }

        // Sync pandits
        if ($request->filled('pandit_ids')) {
            $vastu->pandits()->sync($request->pandit_ids);
        }

        // Store benefits
        if ($request->filled('benefits')) {
            foreach (array_filter($request->benefits) as $title) {
                $vastu->benefits()->create(['title' => $title]);
            }
        }

        // Store includes
        if ($request->filled('includes')) {
            foreach (array_filter($request->includes) as $title) {
                $vastu->includes()->create(['title' => $title]);
            }
        }

        return back()->with('success', 'Vastu created successfully.');
    }

    public function update(Request $request, Vastu $vastu)
    {
        $data = $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'duration'        => 'nullable|string|max:100',
            'price'           => 'required|numeric|min:0',
            'image'           => 'nullable|image|mimes:jpeg,png,jpg,webp',
            'is_active'       => 'nullable|boolean',
            'category_ids'    => 'nullable|array',
            'category_ids.*'  => 'exists:vastu_categories,id',
            'pandit_ids'      => 'nullable|array',
            'pandit_ids.*'    => 'exists:astrologers,id',
            'benefits'        => 'nullable|array',
            'benefits.*'      => 'string|max:255',
            'includes'        => 'nullable|array',
            'includes.*'      => 'string|max:255',
        ]);

        $data['is_active'] = $request->boolean('is_active', true);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('vastus', 'public');
        }

        $vastu->update($data);

        $vastu->categories()->sync($request->category_ids ?? []);

        if ($request->filled('pandit_ids')) {
            $vastu->pandits()->sync($request->pandit_ids);
        } else {
            $vastu->pandits()->detach();
        }

        // Update benefits and includes (replace all)
        $vastu->benefits()->delete();
        if ($request->filled('benefits')) {
            foreach (array_filter($request->benefits) as $title) {
                $vastu->benefits()->create(['title' => $title]);
            }
        }

        $vastu->includes()->delete();
        if ($request->filled('includes')) {
            foreach (array_filter($request->includes) as $title) {
                $vastu->includes()->create(['title' => $title]);
            }
        }

        return back()->with('success', 'Vastu updated successfully.');
    }

    public function destroy(Vastu $vastu)
    {
        $vastu->delete();
        return back()->with('success', 'Vastu deleted successfully.');
    }

    // ─────────────── BOOKINGS MANAGEMENT ───────────────

    public function bookings()
    {
        $bookings = VastuBooking::with(['user', 'vastu', 'pandit'])
            ->latest()->paginate(15);
        return view('admin.vastus.bookings', compact('bookings'));
    }

    public function updateBookingStatus(Request $request, VastuBooking $booking)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,completed,cancelled',
        ]);

        $booking->update(['status' => $request->status]);
        return back()->with('success', 'Booking status updated.');
    }
}
