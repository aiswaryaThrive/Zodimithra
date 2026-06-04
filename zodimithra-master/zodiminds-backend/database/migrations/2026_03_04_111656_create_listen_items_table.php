<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('listen_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('listen_categories')->onDelete('cascade');
            $table->string('title');
            $table->string('subtitle')->nullable();
            $table->string('author')->nullable();
            $table->string('thumbnail')->nullable();
            $table->string('audio_file')->nullable();
            $table->integer('duration')->default(0); // in seconds
            $table->integer('play_count')->default(0);
            $table->string('language')->nullable();
            $table->string('type')->nullable(); // e.g., mantra, healing
            $table->boolean('is_popular')->default(false);
            $table->boolean('status')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('listen_items');
    }
};
