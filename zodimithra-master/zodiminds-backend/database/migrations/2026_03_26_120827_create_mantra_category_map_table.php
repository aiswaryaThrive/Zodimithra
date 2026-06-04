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
        Schema::create('mantra_category_map', function (Blueprint $table) {
            $table->foreignId('mantra_id')->constrained()->cascadeOnDelete();
            $table->foreignId('category_id')->constrained('mantra_categories')->cascadeOnDelete();
            $table->primary(['mantra_id', 'category_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mantra_category_map');
    }
};
