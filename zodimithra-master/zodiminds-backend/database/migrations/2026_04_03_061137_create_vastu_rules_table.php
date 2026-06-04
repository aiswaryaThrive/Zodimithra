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
        Schema::create('vastu_rules', function (Blueprint $table) {
            $table->id();
            $table->string('room_type')->index();
            $table->string('direction', 10);
            $table->float('min_degree');
            $table->float('max_degree');
            $table->enum('type', ['auspicious', 'neutral', 'avoid']);
            $table->text('message')->nullable();
            $table->text('tip')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vastu_rules');
    }
};
