<?php

namespace Database\Factories;

use App\Models\Content;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Role;

class ContentFactory extends Factory
{
    protected $model = Content::class;

    public function definition(): array
    {
        $title = $this->faker->sentence(5);

        // Get a random astrologer
        $astrologer = Role::where('name', 'Astrologer')
            ->first()?->users()->inRandomOrder()->first();

        return [
            'user_id'     => $astrologer ? $astrologer->id : 1, // fallback to 1
            'type'        => $this->faker->randomElement(['blog', 'article', 'video']),
            'title'       => $title,
            'description' => $this->faker->paragraph(4),
            'thumbnail'   => $this->faker->imageUrl(640, 480, 'astrology', true),
            'is_paid'     => $this->faker->boolean(40), // 40% chance paid
            'price'       => $this->faker->randomElement([null, 4.99, 9.99, 14.99]),
            'slug'        => Str::slug($title) . '-' . $this->faker->unique()->numberBetween(1, 9999),
            'status'      => $this->faker->randomElement(['draft', 'published']),
            'views'       => $this->faker->numberBetween(0, 500),
            'file_url'    => $this->faker->url(),
        ];
    }
}
