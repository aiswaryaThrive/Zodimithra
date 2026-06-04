<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;


use App\Traits\AstrologyTrait;

class CustomerResource extends JsonResource
{
    use AstrologyTrait;

    public function toArray($request): array
    {
        $customer = $this->customer;
        $dob = $customer?->date_of_birth;
        $zodiacSign = $dob ? $this->getZodiacSign($dob) : null;

        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'image' => $this->image,
            'image_url' => $this->image_url,
            'gender' => $customer?->gender,
            'marital_status' => $customer?->marital_status,
            'date_of_birth' => $dob,
            'birth_time' => $customer?->birth_time,
            'birth_place' => $customer?->birth_place,
            'zodiac_sign' => $zodiacSign,
            'current_location' => $this->current_location,
            'country' => $this->country,
            'role' => 'customer',
            'onboarding_completed' => (bool) ($customer?->onboarding_completed ?? false),

        ];
    }
}
