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
        Schema::create('poojas', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('duration')->nullable(); // e.g., "2-3 hours"
            $table->decimal('price', 10, 2);
            $table->string('temple_location')->nullable();
            $table->string('image')->nullable();
            $table->string('banner_image')->nullable();
            $table->float('rating_avg')->default(0);
            $table->integer('rating_count')->default(0);
            $table->integer('total_bookings')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('poojas');
    }
};
