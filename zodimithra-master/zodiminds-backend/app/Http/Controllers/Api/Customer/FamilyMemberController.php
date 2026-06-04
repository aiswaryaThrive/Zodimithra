<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\FamilyMember;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use App\Traits\AstrologyTrait;

class FamilyMemberController extends Controller
{
    use AstrologyTrait;

    public function index()
    {
        $familyMembers = Auth::user()->familyMembers;
        return response()->json([
            'status' => 'success',
            'data' => $familyMembers
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'date_of_birth' => 'required|date',
            'birth_time' => 'required|string',
            'birth_place' => 'required|string',
            'current_location' => 'nullable|string',
            'current_latitude' => 'nullable|string',
            'current_longitude' => 'nullable|string',
            'latitude' => 'nullable|string',
            'longitude' => 'nullable|string',
            'zodiac_sign' => 'nullable|string',
        ]);

        if (empty($validated['zodiac_sign'])) {
            $validated['zodiac_sign'] = $this->getZodiacSign($validated['date_of_birth']);
        }

        $familyMember = Auth::user()->familyMembers()->create($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Family member added successfully',
            'data' => $familyMember
        ], 201);
    }
}
