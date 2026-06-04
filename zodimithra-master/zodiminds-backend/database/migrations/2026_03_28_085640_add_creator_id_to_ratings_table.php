<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::table('ratings', function (Blueprint $table) {
            $table->foreignId('creator_id')->nullable()->constrained()->onDelete('cascade');
            $table->unsignedBigInteger('astrologer_id')->nullable()->change();
            // Drop any unique constraints on user/astrologer if they existed
        });
    }

    public function down(): void {
        // Minimal rollback
        Schema::table('ratings', function (Blueprint $table) {
            $table->dropForeign(['creator_id']);
            $table->dropColumn('creator_id');
        });
    }
};
