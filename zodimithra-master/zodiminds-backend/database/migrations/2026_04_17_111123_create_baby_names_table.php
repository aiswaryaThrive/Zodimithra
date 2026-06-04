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
        Schema::create('baby_names', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('meaning');
            $table->string('nakshatra');
            $table->string('rashi');
            $table->enum('gender', ['male', 'female', 'neutral']);
            $table->string('language')->default('Sanskrit');
            $table->timestamps();

            $table->index(['nakshatra', 'gender']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('baby_names');
    }
};
