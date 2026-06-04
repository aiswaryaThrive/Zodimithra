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
        Schema::create('healing_session_bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('healing_service_id')->constrained('healing_services')->onDelete('cascade');
            $table->foreignId('creator_id')->constrained('creators')->onDelete('cascade');
            $table->foreignId('service_slot_id')->constrained('service_slots')->onDelete('cascade');
            $table->string('full_name')->nullable();
            $table->string('phone_number')->nullable();
            $table->text('special_wish')->nullable();
            $table->timestamp('booking_date');
            $table->enum('status', ['pending', 'confirmed', 'completed', 'cancelled'])->default('pending');
            $table->decimal('amount', 10, 2)->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('healing_session_bookings');
    }
};
