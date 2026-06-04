<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // astrologer_languages — drop FK so AI astrologer IDs can be stored too
        Schema::table('astrologer_languages', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
        });

        // astrologer_specialization — drop FK
        Schema::table('astrologer_specialization', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
        });

        // astrologer_pricing — drop FK
        Schema::table('astrologer_pricing', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
        });
    }

    public function down(): void
    {
        Schema::table('astrologer_languages', function (Blueprint $table) {
            $table->foreign('astrologer_id')->references('id')->on('astrologers')->onDelete('cascade');
        });

        Schema::table('astrologer_specialization', function (Blueprint $table) {
            $table->foreign('astrologer_id')->references('id')->on('astrologers')->onDelete('cascade');
        });

        Schema::table('astrologer_pricing', function (Blueprint $table) {
            $table->foreign('astrologer_id')->references('id')->on('astrologers')->onDelete('cascade');
        });
    }
};
