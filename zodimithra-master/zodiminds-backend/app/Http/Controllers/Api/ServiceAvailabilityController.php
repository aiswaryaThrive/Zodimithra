<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ServiceAvailability;
use App\Models\ServiceSlot;
use Illuminate\Http\Request;

class ServiceAvailabilityController extends Controller
{
    /**
     * Admin: Return Blade view for Availability Master Management.
     */
    public function indexPage(Request $request)
    {
        $availabilities = ServiceAvailability::with(['creator'])
            ->withCount(['slots', 'slots as booked_slots_count' => function($q) {
                $q->where('is_booked', true);
            }])
            ->orderByDesc('date')
            ->paginate(50);

        // Ensure all assigned Pandits have a Creator record so they can be selected.
        $allPoojas = \App\Models\Pooja::with('pandits')->get();
        $allVastus = \App\Models\Vastu::with('pandits')->get();
        foreach ([$allPoojas, $allVastus] as $collection) {
            foreach ($collection as $service) {
                foreach ($service->pandits as $astrologer) {
                    \App\Models\Creator::firstOrCreate(
                        ['astrologer_id' => $astrologer->id],
                        ['name' => $astrologer->name, 'type' => 'astrologer']
                    );
                }
            }
        }

        // Fetch Poojas with their Creators
        $poojas = \App\Models\Pooja::with('pandits.creator')->get()->map(function($p) {
            return [
                'id' => $p->id,
                'name' => $p->name,
                'hosts' => $p->pandits->map(fn($ast) => [
                    'id' => $ast->creator->id ?? null,
                    'name' => $ast->name
                ])->filter(fn($h) => !is_null($h['id']))->values()
            ];
        });

        // Fetch Vastus with their Creators
        $vastus = \App\Models\Vastu::with('pandits.creator')->get()->map(function($v) {
            return [
                'id' => $v->id,
                'name' => $v->name,
                'hosts' => $v->pandits->map(fn($ast) => [
                    'id' => $ast->creator->id ?? null,
                    'name' => $ast->name
                ])->filter(fn($h) => !is_null($h['id']))->values()
            ];
        });

        // Fetch Healing Services with their Creators
        $healingServices = \App\Models\HealingService::with('creators')->get()->map(function($h) {
            return [
                'id' => $h->id,
                'name' => $h->name,
                'hosts' => $h->creators->map(fn($creator) => [
                    'id' => $creator->id,
                    'name' => $creator->name
                ])
            ];
        });

        // Fetch Numerology Services
        $numerologyServices = \App\Models\NumerologyService::where('is_active', true)->get();

        return view('admin.availabilities.index', compact('availabilities', 'poojas', 'vastus', 'healingServices', 'numerologyServices'));
    }

    /**
     * Get available slots for a given service and date.
     * GET /api/service-slots?service_type=vastu&service_id=1&date=2026-04-05
     */
    public function index(Request $request)
    {
        $request->validate([
            'service_type' => 'required|string|in:pooja,vastu,healing,numerology',
            'service_id'   => 'required_unless:service_type,healing|nullable|integer',
            'creator_id'   => 'required_if:service_type,healing|nullable|integer',
            'date'         => 'required|date',
        ]);

        $slots = ServiceSlot::with('availability')->whereHas('availability', function ($query) use ($request) {
            $query->where('service_type', $request->service_type)
                  ->where('date', $request->date)
                  ->where('is_active', true);

            if ($request->service_type === 'healing') {
                // For healing, service_id in the table stores the healer's creator_id
                $query->where('creator_id', $request->creator_id);
            } else {
                $query->where('service_id', $request->service_id);
                if ($request->filled('creator_id')) {
                    $query->where('creator_id', $request->creator_id);
                }
            }
        })
        ->orderBy('start_time')
        ->get();

        return response()->json($slots);
    }

    /**
     * Get all dates that have availability for a service.
     * GET /api/service-available-dates?service_type=vastu&service_id=1
     */
    public function availableDates(Request $request)
    {
        $request->validate([
            'service_type' => 'required|string|in:pooja,vastu,healing,numerology',
            'service_id'   => 'required_unless:service_type,healing|nullable|integer',
            'creator_id'   => 'required_if:service_type,healing|nullable|integer',
        ]);

        $query = ServiceAvailability::where('service_type', $request->service_type)
            ->where('is_active', true)
            ->where('date', '>=', now()->toDateString());

        if ($request->service_type === 'healing') {
            // For healing, service_id in the table stores the healer's creator_id
            $query->where('creator_id', $request->creator_id);
        } else {
            $query->where('service_id', $request->service_id);
            if ($request->filled('creator_id')) {
                $query->where('creator_id', $request->creator_id);
            }
        }

        $dates = $query->whereHas('slots', function($q) {
                $q->where('is_booked', false);
            })
            ->distinct()
            ->pluck('date');

        return response()->json($dates);
    }

    /**
     * Admin: List all availabilities for a specific service.
     * GET /api/admin/service-availabilities?service_type=vastu&service_id=1
     */
    public function indexAdmin(Request $request)
    {
        $query = ServiceAvailability::withCount(['slots', 'slots as booked_slots_count' => function($q) {
            $q->where('is_booked', true);
        }]);

        if ($request->filled('service_type')) {
            $query->where('service_type', $request->service_type);
        }
        if ($request->filled('service_id')) {
            $query->where('service_id', $request->service_id);
        }
        if ($request->filled('creator_id')) {
            $query->where('creator_id', $request->creator_id);
        }

        $availabilities = $query->orderByDesc('date')->get();

        return response()->json($availabilities);
    }

    /**
     * Admin: Create availability and generate slots.
     * POST /api/admin/service-availabilities
     */
    public function store(Request $request)
    {
        $request->validate([
            'creator_id'            => 'required',
            'service_type'          => 'required|string|in:pooja,vastu,healing,numerology',
            'service_id'            => 'required|integer',
            'date'                  => 'required|date|after_or_equal:today',
            'start_time'            => 'required|date_format:H:i',
            'end_time'              => 'required|date_format:H:i|after:start_time',
        ]);

        // Find creator or resolve from astrologer ID
        $creatorId = $request->creator_id;
        $creator = \App\Models\Creator::find($creatorId);

        if (!$creator) {
            // Check if passed ID is actually an astrologer_id
            $astrologer = \App\Models\Astrologer::find($creatorId);
            if ($astrologer) {
                $creator = \App\Models\Creator::firstOrCreate(
                    ['astrologer_id' => $astrologer->id],
                    ['name' => $astrologer->name, 'type' => 'astrologer']
                );
            }
        }

        if (!$creator) {
            return response()->json(['message' => 'The selected creator id is invalid.'], 422);
        }

        // Use the actual creator ID for the record
        $creatorId = $creator->id;

        if ($request->service_type === 'pooja') {
            $service = \App\Models\Pooja::findOrFail($request->service_id);
        } elseif ($request->service_type === 'vastu') {
            $service = \App\Models\Vastu::findOrFail($request->service_id);
        } elseif ($request->service_type === 'numerology') {
            $service = \App\Models\NumerologyService::findOrFail($request->service_id);
        } else {
            $service = \App\Models\HealingService::findOrFail($request->service_id);
        }
            
        // Prioritize slot_duration_minutes from request if provided and it's a healing service
        if ($request->service_type === 'healing' && $request->filled('slot_duration_minutes')) {
            $slotDuration = (int) $request->slot_duration_minutes;
        } else {
            $slotDuration = (int) ($service->duration ?? 60);
        }

        if ($slotDuration <= 0) $slotDuration = 60; // fallback

        $data = $request->all();
        $data['creator_id'] = $creatorId;
        $data['slot_duration_minutes'] = $slotDuration;

        // Prevent overlapping availabilities for the same creator and date
        $exists = ServiceAvailability::where('creator_id', $creatorId)
            ->where('date', $request->date)
            ->where(function ($q) use ($request) {
                $q->whereBetween('start_time', [$request->start_time, $request->end_time])
                  ->orWhereBetween('end_time', [$request->start_time, $request->end_time]);
            })
            ->exists();

        if ($exists) {
            if (!$request->wantsJson() && !$request->ajax()) {
                return redirect()->back()->with('error', 'Availability already exists for this timeframe.');
            }
            return response()->json(['message' => 'Availability already exists for this timeframe.'], 422);
        }

        $availability = ServiceAvailability::create($data);

        if (!$request->wantsJson() && !$request->ajax()) {
            return redirect()->back()->with('success', "Availability created and {$slotDuration}-min slots generated.");
        }

        return response()->json([
            'message' => "Availability created and {$slotDuration}-min slots generated.",
            'availability' => $availability->load('slots'),
        ], 201);
    }

    public function update(Request $request, ServiceAvailability $availability)
    {
        // Check if any slot is booked before editing
        if ($availability->slots()->where('is_booked', true)->exists()) {
            if (!$request->wantsJson() && !$request->ajax()) {
                return redirect()->back()->with('error', 'Cannot edit availability with booked slots. Delete and recreate instead.');
            }
            return response()->json(['message' => 'Cannot edit availability with booked slots.'], 422);
        }

        $request->validate([
            'date'       => 'required|date',
            'start_time' => 'required|date_format:H:i',
            'end_time'   => 'required|date_format:H:i|after:start_time',
        ]);

        $exists = ServiceAvailability::where('creator_id', $availability->creator_id)
            ->where('date', $request->date)
            ->where('id', '!=', $availability->id)
            ->where(function ($q) use ($request) {
                $q->whereBetween('start_time', [$request->start_time, $request->end_time])
                  ->orWhereBetween('end_time', [$request->start_time, $request->end_time]);
            })
            ->exists();

        if ($exists) {
            if (!$request->wantsJson() && !$request->ajax()) {
                return redirect()->back()->with('error', 'Availability timeframe overlaps with an existing schedule.');
            }
            return response()->json(['message' => 'Availability timeframe overlaps with an existing schedule.'], 422);
        }

        $availability->update($request->only(['date', 'start_time', 'end_time']));
        
        $availability->slots()->delete();
        $availability->generateSlots();

        if (!$request->wantsJson() && !$request->ajax()) {
            return redirect()->back()->with('success', 'Availability updated successfully.');
        }

        return response()->json(['message' => 'Availability updated successfully.']);
    }

    /**
     * Admin: Delete availability and its slots.
     * DELETE /api/admin/service-availabilities/{availability}
     */
    public function destroy(ServiceAvailability $availability)
    {
        $request = request();
        // Check if any slot is booked before deleting
        if ($availability->slots()->where('is_booked', true)->exists()) {
            if (!$request->wantsJson() && !$request->ajax()) {
                return redirect()->back()->with('error', 'Cannot delete availability with booked slots.');
            }
            return response()->json(['message' => 'Cannot delete availability with booked slots.'], 422);
        }

        $availability->delete();

        if (!$request->wantsJson() && !$request->ajax()) {
            return redirect()->back()->with('success', 'Availability deleted successfully.');
        }

        return response()->json(['message' => 'Availability deleted successfully.']);
    }
}
