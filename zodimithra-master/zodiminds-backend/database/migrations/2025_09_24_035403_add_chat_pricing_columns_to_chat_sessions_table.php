<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('chat_sessions', function (Blueprint $table) {
            $table->decimal('price_per_minute', 8,2)->nullable()->after('astrologer_id');
            $table->integer('purchased_minutes')->default(1)->after('duration');
            $table->integer('used_minutes')->default(0)->after('purchased_minutes');
            $table->integer('extra_minutes_used')->default(0)->after('used_minutes');
            $table->decimal('total_amount', 10,2)->default(0)->after('extra_minutes_used');
        });
    }

    public function down(): void
    {
        Schema::table('chat_sessions', function (Blueprint $table) {
            $table->dropColumn(['price_per_minute', 'purchased_minutes', 'used_minutes', 'extra_minutes_used', 'total_amount']);
        });
    }
};