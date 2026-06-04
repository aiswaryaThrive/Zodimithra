<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::table('creators', function (Blueprint $table) {
            $table->integer('experience')->nullable();
            $table->integer('total_sessions')->default(0);
            $table->text('bio')->nullable();
            $table->decimal('rating_avg', 3, 2)->default(0.00);
            $table->integer('rating_count')->default(0);
        });
    }

    public function down(): void {
        Schema::table('creators', function (Blueprint $table) {
            $table->dropColumn(['experience', 'total_sessions', 'bio', 'rating_avg', 'rating_count']);
        });
    }
};
