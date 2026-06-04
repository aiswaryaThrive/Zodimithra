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
        Schema::create('vastu_category_mapping', function (Blueprint $table) {
            $table->foreignId('vastu_id')->constrained('vastus')->onDelete('cascade');
            $table->foreignId('category_id')->constrained('vastu_categories')->onDelete('cascade');
            $table->primary(['vastu_id', 'category_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vastu_category_mapping');
    }
};
