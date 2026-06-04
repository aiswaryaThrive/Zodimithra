<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('numerology_bookings', function (Blueprint $table) {
            $table->string('full_name')->nullable()->after('service_slot_id');
            $table->string('phone_number')->nullable()->after('full_name');
            $table->text('special_wish')->nullable()->after('phone_number');
        });
    }

    public function down(): void
    {
        Schema::table('numerology_bookings', function (Blueprint $table) {
            $table->dropColumn(['full_name', 'phone_number', 'special_wish']);
        });
    }
};
