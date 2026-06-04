<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Safely add astrologer_id column if it doesn't exist
        try {
            \DB::statement("ALTER TABLE `mantras` ADD `astrologer_id` bigint(20) unsigned NULL");
        } catch (\Exception $e) {}

        // Safely add foreign key if it hasn't been added
        try {
            \DB::statement("ALTER TABLE `mantras` ADD CONSTRAINT `mantras_astrologer_id_foreign` FOREIGN KEY (`astrologer_id`) REFERENCES `astrologers` (`id`) ON DELETE CASCADE");
        } catch (\Exception $e) {}

        // Safely drop old keys if any
        try {
            \DB::statement("ALTER TABLE `mantras` DROP FOREIGN KEY `mantras_creator_id_foreign`");
        } catch (\Exception $e) {}

        try {
            \DB::statement("ALTER TABLE `mantras` DROP COLUMN `creator_id`");
        } catch (\Exception $e) {}
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('mantras', function (Blueprint $table) {
            // Nothing to comfortably reverse reliably
        });
    }
};
