<?php
// database/migrations/xxxx_xx_xx_xxxxxx_create_ratings_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ratings', function (Blueprint $table) {
            $table->id();

            // Foreign key for the Astrologer being rated
            $table->foreignId('astrologer_id')->constrained('astrologers')->onDelete('cascade');

            // Foreign key for the Customer (User) giving the rating
            $table->foreignId('customer_user_id')->constrained('users')->onDelete('cascade');

            $table->unsignedTinyInteger('rating'); // Stores a value from 1 to 5
            $table->text('review')->nullable();    // The written review, optional
            $table->timestamps();


        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ratings');
    }
};