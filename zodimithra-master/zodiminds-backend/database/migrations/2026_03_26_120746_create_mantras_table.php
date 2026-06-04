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
        Schema::create('mantras', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('subtitle')->nullable();
            $table->integer('duration')->default(0); // Assuming seconds
            $table->string('audio_file');
            $table->string('thumbnail')->nullable();
            $table->integer('play_count')->default(0);
            $table->string('language')->nullable();
            $table->boolean('is_popular')->default(false);
            $table->boolean('status')->default(true); // active = 1 or 0
            $table->foreignId('creator_id')->constrained()->cascadeOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mantras');
    }
};
