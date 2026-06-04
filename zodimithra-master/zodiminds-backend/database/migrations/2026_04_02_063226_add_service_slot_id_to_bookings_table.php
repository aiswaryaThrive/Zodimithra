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
        // Fix pooja_bookings if it has astrologer_id instead of creator_id
        if (Schema::hasColumn('pooja_bookings', 'astrologer_id')) {
            Schema::table('pooja_bookings', function (Blueprint $table) {
                $table->renameColumn('astrologer_id', 'creator_id');
            });
        }

        Schema::table('pooja_bookings', function (Blueprint $table) {
            $table->foreignId('service_slot_id')->nullable()->after('creator_id')->constrained('service_slots')->nullOnDelete();
        });

        Schema::table('vastu_bookings', function (Blueprint $table) {
            $table->foreignId('service_slot_id')->nullable()->after('creator_id')->constrained('service_slots')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pooja_bookings', function (Blueprint $table) {
            $table->dropConstrainedForeignId('service_slot_id');
            if (Schema::hasColumn('pooja_bookings', 'creator_id')) {
                $table->renameColumn('creator_id', 'astrologer_id');
            }
        });

        Schema::table('vastu_bookings', function (Blueprint $table) {
            $table->dropConstrainedForeignId('service_slot_id');
        });
    }
};
