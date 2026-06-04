<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Astrologer;
use App\Models\AstrologerPricing;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AstrologerSeeder extends Seeder
{
    public function run(): void
    {
        // Resolve actual IDs from DB — avoids hardcoding IDs
        $english = \App\Models\Language::where('name', 'English')->value('id');
        $tamil = \App\Models\Language::where('name', 'Tamil')->value('id');
        $sanskrit = \App\Models\Language::where('name', 'Sanskrit')->value('id');

        $tarot = \App\Models\Specialization::whereRaw("LOWER(name) LIKE '%tarot%' OR LOWER(name) LIKE '%tarrot%'")->value('id');
        $vedic = \App\Models\Specialization::whereRaw("LOWER(name) LIKE '%vedic%'")->value('id');
        $numerology = \App\Models\Specialization::whereRaw("LOWER(name) LIKE '%numerology%'")->value('id');

        $langE = array_values(array_filter([$english]));
        $langET = array_values(array_filter([$english, $tamil]));
        $langETS = array_values(array_filter([$english, $tamil, $sanskrit]));
        $langTS = array_values(array_filter([$tamil, $sanskrit]));
        $langES = array_values(array_filter([$english, $sanskrit]));

        $specTV = array_values(array_filter([$tarot, $vedic]));
        $specVN = array_values(array_filter([$vedic, $numerology]));
        $specTN = array_values(array_filter([$tarot, $numerology]));
        $specAll = array_values(array_filter([$tarot, $vedic, $numerology]));
        $specT = array_values(array_filter([$tarot]));
        $specV = array_values(array_filter([$vedic]));

        $astrologerData = [
            [
                'name' => 'Priya Nair',
                'phone' => '9000000001',
                'bio' => 'Experienced Vedic astrologer with deep knowledge of Jyotish Shastra.',
                'gender' => 'female',
                'experience' => '8',
                'rating' => 4.8,
                'commission_rate' => 10.00,
                'availability_status' => 'online',
                'total_sessions' => 340,
                'price_per_minute' => 25.00,
                'is_verified' => true,
                'is_online' => true,
                'verified' => true,
                'onboarding_completed' => true,
                'specializations' => $specVN,
                'languages' => $langET,
                'chat_price' => 25.00,
                'call_price' => 35.00,
                'video_price' => 50.00,
            ],
            [
                'name' => 'Arjun Sharma',
                'phone' => '9000000002',
                'bio' => 'Tarot reader and numerologist helping people find clarity and direction.',
                'gender' => 'male',
                'experience' => '5',
                'rating' => 4.5,
                'commission_rate' => 12.00,
                'availability_status' => 'online',
                'total_sessions' => 220,
                'price_per_minute' => 20.00,
                'is_verified' => true,
                'is_online' => true,
                'verified' => true,
                'onboarding_completed' => true,
                'specializations' => $specTN,
                'languages' => $langES,
                'chat_price' => 20.00,
                'call_price' => 30.00,
                'video_price' => 45.00,
            ],
            [
                'name' => 'Meera Pillai',
                'phone' => '9000000003',
                'bio' => 'Specializes in palm reading and Vedic horoscope analysis.',
                'gender' => 'female',
                'experience' => '12',
                'rating' => 4.9,
                'commission_rate' => 8.00,
                'availability_status' => 'offline',
                'total_sessions' => 580,
                'price_per_minute' => 30.00,
                'is_verified' => true,
                'is_online' => false,
                'verified' => true,
                'onboarding_completed' => true,
                'specializations' => $specV,
                'languages' => $langETS,
                'chat_price' => 30.00,
                'call_price' => 40.00,
                'video_price' => 55.00,
            ],
            [
                'name' => 'Rajan Iyer',
                'phone' => '9000000004',
                'bio' => 'Numerologist and Tarot expert with a focus on career and relationships.',
                'gender' => 'male',
                'experience' => '6',
                'rating' => 4.3,
                'commission_rate' => 15.00,
                'availability_status' => 'online',
                'total_sessions' => 150,
                'price_per_minute' => 18.00,
                'is_verified' => false,
                'is_online' => true,
                'verified' => false,
                'onboarding_completed' => true,
                'specializations' => $specAll,
                'languages' => $langE,
                'chat_price' => 18.00,
                'call_price' => 25.00,
                'video_price' => 38.00,
            ],
            [
                'name' => 'Sunita Devi',
                'phone' => '9000000005',
                'bio' => 'Vedic astrologer and spiritual healer offering profound cosmic guidance.',
                'gender' => 'female',
                'experience' => '15',
                'rating' => 5.0,
                'commission_rate' => 5.00,
                'availability_status' => 'online',
                'total_sessions' => 900,
                'price_per_minute' => 40.00,
                'is_verified' => true,
                'is_online' => true,
                'verified' => true,
                'onboarding_completed' => true,
                'specializations' => $specVN,
                'languages' => $langTS,
                'chat_price' => 40.00,
                'call_price' => 55.00,
                'video_price' => 70.00,
            ],
            [
                'name' => 'Karthik Menon',
                'phone' => '9000000006',
                'bio' => 'Young and intuitive Tarot reader passionate about empowering others.',
                'gender' => 'male',
                'experience' => '3',
                'rating' => 4.1,
                'commission_rate' => 18.00,
                'availability_status' => 'offline',
                'total_sessions' => 75,
                'price_per_minute' => 15.00,
                'is_verified' => false,
                'is_online' => false,
                'verified' => false,
                'onboarding_completed' => true,
                'specializations' => $specT,
                'languages' => $langET,
                'chat_price' => 15.00,
                'call_price' => 20.00,
                'video_price' => 30.00,
            ],
        ];

        foreach ($astrologerData as $data) {
            // Create or find user
            $user = User::firstOrCreate(
                ['phone' => $data['phone']],
                [
                    'name' => $data['name'],
                    'email' => strtolower(str_replace(' ', '.', $data['name'])) . '@zodimithra.com',
                    'password' => Hash::make('password'),
                ]
            );

            // Assign Astrologer role
            try {
                $user->syncRoles(['Astrologer']);
            } catch (\Throwable $e) {
            }

            // ── Regular Astrologer ──────────────────────────────────────
            $astrologer = Astrologer::updateOrCreate(
                ['user_id' => $user->id],
                [
                    'bio' => $data['bio'],
                    'gender' => $data['gender'],
                    'experience' => $data['experience'],
                    'rating' => $data['rating'],
                    'commission_rate' => $data['commission_rate'],
                    'availability_status' => $data['availability_status'],
                    'total_sessions' => $data['total_sessions'],
                    'price_per_minute' => $data['price_per_minute'],
                    'is_verified' => $data['is_verified'],
                    'is_online' => $data['is_online'],
                    'verified' => $data['verified'],
                    'onboarding_completed' => $data['onboarding_completed'],
                ]
            );

            $astrologer->specializations()->sync($data['specializations']);
            $astrologer->languages()->sync($data['languages']);

            AstrologerPricing::updateOrCreate(
                ['astrologer_id' => $astrologer->id],
                [
                    'chat_price' => $data['chat_price'],
                    'call_price' => $data['call_price'],
                    'video_price' => $data['video_price'],
                ]
            );
        }

        $this->command->info('✅ Seeded 6 astrologers with pricing, specializations, and languages.');
    }
}
