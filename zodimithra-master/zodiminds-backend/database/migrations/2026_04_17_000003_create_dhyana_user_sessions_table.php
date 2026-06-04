<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dhyana_user_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->enum('session_type', ['guided', 'unguided']);
            $table->foreignId('bg_music_id')->constrained('dhyana_bg_music');
            $table->foreignId('vocal_guide_id')->nullable()->constrained('dhyana_vocal_guides')->nullOnDelete();
            $table->tinyInteger('duration_minutes');
            $table->timestamp('started_at');
            $table->timestamp('ended_at')->nullable();
            $table->boolean('is_completed')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dhyana_user_sessions');
    }
};
