<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AstrologerResource;
use App\Services\AiHelperService;
use Illuminate\Http\Request;
use App\Http\Resources\CustomerResource;

class OnboardingController extends Controller
{




    public function getNakshatra(Request $request)
    {

        $request->validate([
            'date_of_birth' => 'required|date',
            'time' => 'required',
            'place' => 'required|string',

        ]);

        $jsonSchema = [
            "type" => "object",
            "properties" => [
                "nakshatra" => ["type" => "string"],
                "rashi" => ["type" => "string"],
                "description" => ["type" => "string"],
            ],
            "required" => ["nakshatra"]
        ];


        // $command = "Based on the user's date of birth, time, place of birth, and name, return their Nakshatra, Rashi, and a short description in JSON.";

        $command = "{
 Calculate the Vedic astrological Nakshatra, its Pada, and Rashi based on the user's date of birth, time of birth, place of birth, and name. Use precise astronomical calculations for the Moon's position at the given time and location. Return the results in JSON format, including:
  - Nakshatra name and its Pada (1-4)
  - Rashi (Vedic Moon sign)
  - A short description of the Nakshatra's characteristics
  - A short description of the Rashi's characteristics
  Ensure the place of birth is resolved to exact coordinates (latitude and longitude) for accuracy, and account for timezone differences based on the location and date. If the location is ambiguous, clarify or use the most likely coordinates. If precise calculations require external tools, note any assumptions made.}";


        $content = [
            'date_of_birth' => $request->date_of_birth,
            'time' => $request->time,
            'place' => $request->place,

        ];


        $result = AiHelperService::callAiApi($jsonSchema, $command, $content);

        return response()->json($result);
    }









    public function completeRegistration(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'current_location' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
            'experience' => 'nullable|string',
            'price_per_minute' => 'nullable|numeric',
            'gender' => 'nullable|string',
            'date_of_birth' => 'nullable|date',
            'birth_time' => 'nullable|string',
            'birth_place' => 'nullable|string',
            // 'palm_left' => 'nullable|file|mimes:png,jpg,jpeg',
            // 'palm_right' => 'nullable|file|mimes:png,jpg,jpeg',
            'marital_status' => 'nullable|string',
            'specialization_ids' => 'nullable|array',
            'specialization_ids.*' => 'exists:specializations,id',
            'onboarding_completed' => 'required|boolean',
            'role' => 'nullable|string|in:customer,astrologer', // Added role field as optional
            'app_language' => 'nullable|string',
        ]);

        $user = $request->user();

        // Determine role: prioritize request, then existing role, then default to 'customer'
        $requestRole = $request->input('role');
        if ($requestRole) {
            $user->syncRoles([ucfirst($requestRole)]);
        }
        elseif (!$user->roles()->exists()) {
            $user->syncRoles(['Customer']);
        }

        $userRole = strtolower($user->getRoleNames()->first() ?? 'customer');

        // Normalize gender and marital status
        $normalizedGender = $request->gender ? strtolower($request->gender) : null;
        if (!in_array($normalizedGender, ['male', 'female', 'other'])) {
            $normalizedGender = null;
        }

        $normalizedMaritalStatus = $request->marital_status ? strtolower($request->marital_status) : null;
        if ($normalizedMaritalStatus === 'unmarried') {
            $normalizedMaritalStatus = 'single';
        }
        if (!in_array($normalizedMaritalStatus, ['single', 'married', 'divorced', 'widowed'])) {
            $normalizedMaritalStatus = null;
        }

        $userData = ['name' => $request->name];
        if ($request->has('phone')) {
            $userData['phone'] = $request->phone;
        }
        if ($request->has('current_location')) {
            $userData['current_location'] = $request->current_location;
        }


        if ($request->hasFile('profile_image')) {
            $userData['image'] = $request->file('profile_image')->store('users', 'public');
        }
        elseif ($request->hasFile('image')) {
            $userData['image'] = $request->file('image')->store('users', 'public');
        }

        if ($request->has('app_language')) {
            $userData['app_language'] = $request->app_language;
        }

        $user->update($userData);

        if ($userRole === 'customer') {
            $birthTime = $request->birth_time ? date('H:i:s', strtotime($request->birth_time)) : null;
            $palmLeftPath = $request->hasFile('palm_left') ? $request->file('palm_left')->store('palms', 'public') : null;
            $palmRightPath = $request->hasFile('palm_right') ? $request->file('palm_right')->store('palms', 'public') : null;

            $user->customer()->updateOrCreate(
            ['user_id' => $user->id],
            [
                'gender' => $normalizedGender,
                'date_of_birth' => $request->date_of_birth,
                'birth_time' => $birthTime,
                'birth_place' => $request->birth_place,
                'palm_left' => $palmLeftPath,
                'palm_right' => $palmRightPath,
                'marital_status' => $normalizedMaritalStatus,
                'onboarding_completed' => $request->onboarding_completed,
            ]
            );

            // Create wallet if not exists
            if (!$user->wallet()->where('slug', 'main')->exists()) {
                $user->wallet()->create([
                    'name' => 'Main Wallet',
                    'slug' => 'main',
                    'decimal_places' => 2,
                    'balance' => 0,
                    'uuid' => (string)\Illuminate\Support\Str::uuid(),
                ]);
            }

            return CustomerResource::make($user->fresh(['customer', 'roles']))->additional([
                'token' => $request->bearerToken(),
                'message' => 'Customer registration completed successfully',
            ]);
        }

        // Astrologer
        $request->validate([
            'language_ids' => 'nullable|array',
            'language_ids.*' => 'exists:languages,id',
            'chat_price' => 'nullable|numeric|min:0',
            'call_price' => 'nullable|numeric|min:0',
            'video_price' => 'nullable|numeric|min:0',
        ]);

        $astrologer = $user->astrologer()->updateOrCreate(
        ['user_id' => $user->id],
        [
            'bio' => $request->bio,
            'gender' => $normalizedGender,
            'experience' => $request->experience,
            'price_per_minute' => $request->chat_price ?? $request->price_per_minute,
            'onboarding_completed' => $request->onboarding_completed,
        ]
        );

        // Sync specializations
        $astrologer->specializations()->sync($request->specialization_ids ?? []);

        // Sync languages
        if ($request->has('language_ids')) {
            $astrologer->languages()->sync($request->language_ids);
        }

        // Save to astrologer_pricing table
        \App\Models\AstrologerPricing::updateOrCreate(
        ['astrologer_id' => $astrologer->id],
        [
            'chat_price' => $request->chat_price ?? $request->price_per_minute ?? 0,
            'call_price' => $request->call_price ?? 0,
            'video_price' => $request->video_price ?? 0,
        ]
        );

        return AstrologerResource::make($user->fresh(['astrologer.specializations', 'astrologer.languages', 'roles']))->additional([
            'token' => $request->bearerToken(),
            'message' => 'Astrologer registration completed successfully',
        ]);
    }

}