<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('admin_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique()->comment('Setting key e.g., allow_custom_chat_time');
            $table->string('value')->nullable()->comment('Setting value');
            $table->text('description')->nullable()->comment('Optional description of the setting');
            $table->timestamps();
        });

        // Insert default settings
        DB::table('admin_settings')->insert([
            [
                'key' => 'allow_custom_chat_time',
                'value' => '1',
                'description' => 'Enable users to select custom chat time with astrologers',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'default_chat_minutes',
                'value' => '1',
                'description' => 'Default chat time if custom time is disabled',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'extra_minutes',
                'value' => '0',
                'description' => 'Extra minutes given after chat ends, configurable by admin',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'popup_before_end_minutes',
                'value' => '1',
                'description' => 'Minutes before chat end to show recharge popup',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'key' => 'minimum_wallet_balance',
                'value' => '100',
                'description' => 'Minimum wallet balance required to start a chat',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('admin_settings');
    }
};
