<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('astrologers', function (Blueprint $table) {
            $table->boolean('is_verified')->default(false)->after('id');
            $table->boolean('is_online')->default(false)->after('is_verified');
        });
    }

    public function down(): void
    {
        Schema::table('astrologers', function (Blueprint $table) {
            $table->dropColumn(['is_verified', 'is_online']);
        });
    }
};
