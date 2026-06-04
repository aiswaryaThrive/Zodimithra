<?php

namespace Database\Seeders;

use App\Models\DhyanaBgMusic;
use Illuminate\Database\Seeder;

class DhyanaSeeder extends Seeder
{
    public function run(): void
    {
        $tracks = [
            ['name' => 'Rain Drops',    'slug' => 'rain-drops',    'sort_order' => 1],
            ['name' => 'Ocean Waves',   'slug' => 'ocean-waves',   'sort_order' => 2],
            ['name' => 'Forest Birds',  'slug' => 'forest-birds',  'sort_order' => 3],
            ['name' => 'Bamboo Flute',  'slug' => 'bamboo-flute',  'sort_order' => 4],
            ['name' => 'Singing Bowls', 'slug' => 'singing-bowls', 'sort_order' => 5],
            ['name' => 'Om Chanting',   'slug' => 'om-chanting',   'sort_order' => 6],
        ];

        foreach ($tracks as $track) {
            DhyanaBgMusic::firstOrCreate(['slug' => $track['slug']], array_merge($track, ['is_active' => true]));
        }
    }
}
