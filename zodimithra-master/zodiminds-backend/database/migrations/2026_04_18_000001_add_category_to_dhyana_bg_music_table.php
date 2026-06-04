<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('dhyana_bg_music', function (Blueprint $table) {
            $table->enum('category', ['guided', 'unguided'])->default('unguided')->after('is_active');
        });
    }

    public function down(): void
    {
        Schema::table('dhyana_bg_music', function (Blueprint $table) {
            $table->dropColumn('category');
        });
    }
};
