<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pooja;
use App\Models\PoojaCategory;
use App\Models\PoojaBooking;
use App\Models\Creator;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PoojaController extends Controller
{
    // ─────────────── CRUD ───────────────

    public function index()
    {
        $poojas = Pooja::with(['categories', 'pandits'])->latest()->paginate(10);
        $categories = PoojaCategory::orderBy('name')->get();
        $pandits = \App\Models\Astrologer::with(['user', 'creator'])->get();

        // Ensure creators exist for selection
        foreach ($pandits as $astrologer) {
            if (!$astrologer->creator) {
                \App\Models\Creator::updateOrCreate(
                    ['astrologer_id' => $astrologer->id],
                    ['name' => $astrologer->name, 'type' => 'astrologer']
                );
            }
        }
        
        // Refresh pandits with creator
        $pandits = \App\Models\Astrologer::with(['user', 'creator'])->get();

        return view('admin.poojas.index', compact('poojas', 'categories', 'pandits'));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'duration'        => 'nullable|string|max:100',
            'price'           => 'required|numeric|min:0',
            'temple_location' => 'nullable|string|max:255',
            'image'           => 'nullable|image|mimes:jpeg,png,jpg,webp',
            'is_active'       => 'nullable|boolean',
            'category_ids'    => 'nullable|array',
            'category_ids.*'  => 'exists:pooja_categories,id',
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
            $data['image'] = $request->file('image')->store('poojas', 'public');
        }

        $pooja = Pooja::create($data);

        // Sync categories
        if ($request->filled('category_ids')) {
            $pooja->categories()->sync($request->category_ids);
        }

        // Sync pandits
        if ($request->filled('pandit_ids')) {
            $pooja->pandits()->sync($request->pandit_ids);
        }

        // Store benefits
        if ($request->filled('benefits')) {
            foreach (array_filter($request->benefits) as $title) {
                $pooja->benefits()->create(['title' => $title]);
            }
        }

        // Store includes
        if ($request->filled('includes')) {
            foreach (array_filter($request->includes) as $title) {
                $pooja->includes()->create(['title' => $title]);
            }
        }

        return $request->ajax() 
            ? response()->json(['success' => true, 'message' => 'Pooja created successfully.', 'pooja' => $pooja])
            : back()->with('success', 'Pooja created successfully.');
    }

    public function update(Request $request, Pooja $pooja)
    {
        $data = $request->validate([
            'name'            => 'required|string|max:255',
            'description'     => 'nullable|string',
            'duration'        => 'nullable|string|max:100',
            'price'           => 'required|numeric|min:0',
            'temple_location' => 'nullable|string|max:255',
            'image'           => 'nullable|image|mimes:jpeg,png,jpg,webp',
            'is_active'       => 'nullable|boolean',
            'category_ids'    => 'nullable|array',
            'category_ids.*'  => 'exists:pooja_categories,id',
            'pandit_ids'      => 'nullable|array',
            'pandit_ids.*'    => 'exists:astrologers,id',
            'benefits'        => 'nullable|array',
            'benefits.*'      => 'string|max:255',
            'includes'        => 'nullable|array',
            'includes.*'      => 'string|max:255',
        ]);

        $data['is_active'] = $request->boolean('is_active', true);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('poojas', 'public');
        }

        $pooja->update($data);

        $pooja->categories()->sync($request->category_ids ?? []);

        if ($request->filled('pandit_ids')) {
            $pooja->pandits()->sync($request->pandit_ids);
        } else {
            $pooja->pandits()->detach();
        }

        // Update benefits and includes (replace all)
        $pooja->benefits()->delete();
        if ($request->filled('benefits')) {
            foreach (array_filter($request->benefits) as $title) {
                $pooja->benefits()->create(['title' => $title]);
            }
        }

        $pooja->includes()->delete();
        if ($request->filled('includes')) {
            foreach (array_filter($request->includes) as $title) {
                $pooja->includes()->create(['title' => $title]);
            }
        }

        return back()->with('success', 'Pooja updated successfully.');
    }

    public function destroy(Pooja $pooja)
    {
        $pooja->delete();
        return back()->with('success', 'Pooja deleted successfully.');
    }

    // ─────────────── BOOKINGS MANAGEMENT ───────────────

    public function bookings()
    {
        $bookings = PoojaBooking::with(['user', 'pooja', 'pandit'])
            ->latest()->paginate(15);
        return view('admin.poojas.bookings', compact('bookings'));
    }

    public function updateBookingStatus(Request $request, PoojaBooking $booking)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,completed,cancelled',
        ]);

        $booking->update(['status' => $request->status]);
        return back()->with('success', 'Booking status updated.');
    }
}
