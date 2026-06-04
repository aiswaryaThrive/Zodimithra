<?php


namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Content;
use App\Models\Tag;
use Spatie\Permission\Models\Role;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure roles exist
        $astrologerRole = Role::firstOrCreate(['name' => 'Astrologer']);
        $adminRole      = Role::firstOrCreate(['name' => 'Admin']);
        $customerRole   = Role::firstOrCreate(['name' => 'Customer']);

        // Create some astrologers
        $astrologers = User::factory()->count(5)->create()->each(function ($user) use ($astrologerRole) {
            $user->assignRole($astrologerRole);
        });

        // Create some tags
        $tags = Tag::factory()->count(8)->create();

        // Create contents and attach random tags
        Content::factory()->count(20)->create([
            'user_id' => $astrologers->random()->id,
        ])->each(function ($content) use ($tags) {
            $content->tags()->attach(
                $tags->random(rand(1, 3))->pluck('id')->toArray()
            );
        });
    }
}
