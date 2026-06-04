<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Language;

class LanguageSeeder extends Seeder
{
    public function run(): void
    {
        $languages = ['English', 'Tamil', 'Sanskrit'];

        foreach ($languages as $name) {
            Language::firstOrCreate(['name' => $name]);
        }
    }
}
