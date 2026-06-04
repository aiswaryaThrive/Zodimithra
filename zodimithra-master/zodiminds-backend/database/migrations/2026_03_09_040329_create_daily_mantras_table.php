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
        Schema::create('daily_mantras', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('audio_url');
            $table->text('transcript')->nullable();
            $table->string('duration')->nullable();
            $table->date('mantra_date')->unique();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('daily_mantras');
    }
};
