<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AstrologerResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  Request  $request
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $token = $request->bearerToken();
        
        // Only generate/manage tokens for the authenticated user themselves
        if (auth()->check() && auth()->id() === $this->id && !$token) {
             $this->tokens()->delete();
             $token = $this->createToken($this->phone ?? 'user-token')->plainTextToken;
        }

        $astrologerProfile = $this->astrologer;

        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'image' => $this->image,
            'image_url' => $this->image_url,
            'current_location' => $this->current_location,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,

            'role' => 'astrologer',

            // Astrologer specific fields
            'bio' => $astrologerProfile?->bio,
            'gender' => $astrologerProfile?->gender,
            'experience' => $astrologerProfile?->experience,
            'verified' => $astrologerProfile?->verified ?? 0,
            'rating' => $astrologerProfile?->rating ?? '0.00',
            'commission_rate' => $astrologerProfile?->commission_rate ?? '0.00',
            'availability_status' => $astrologerProfile?->availability_status ?? 'offline',
            'total_sessions' => $astrologerProfile?->total_sessions ?? 0,
            'price_per_minute' => $astrologerProfile?->price_per_minute ?? '0.00',
            'onboarding_completed' => (bool) $astrologerProfile?->onboarding_completed,
            'is_popular' => (bool) $astrologerProfile?->is_popular,
            'is_verified' => (bool) $astrologerProfile?->is_verified,
            'is_online' => (bool) $astrologerProfile?->is_online,
            'is_ai' => (bool) $astrologerProfile?->is_ai,

            // Nested Relationships
            'specializations' => $astrologerProfile?->specializations->pluck('name') ?? [],
            'languages' => $astrologerProfile?->languages->pluck('name') ?? [],
            'pricing' => $astrologerProfile?->pricing,

            'token' => $token,
        ];
    }
}
