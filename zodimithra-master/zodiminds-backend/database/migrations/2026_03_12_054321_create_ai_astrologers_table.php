<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('ai_astrologers', function (Blueprint $table) {
            $table->id();
            $table->boolean('is_verified')->default(false);
            $table->boolean('is_online')->default(false);
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('cascade');
            $table->text('bio')->nullable();
            $table->enum('gender', ['male', 'female', 'other'])->nullable();
            $table->string('experience')->nullable();
            $table->boolean('verified')->default(false);
            $table->decimal('rating', 3, 2)->default(0.00);
            $table->decimal('commission_rate', 5, 2)->default(0.00);
            $table->string('availability_status')->default('offline');
            $table->integer('total_sessions')->default(0);
            $table->decimal('price_per_minute', 8, 2)->default(0.00);
            $table->boolean('onboarding_completed')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ai_astrologers');
    }
};
