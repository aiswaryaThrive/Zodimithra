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
        // 1. Mantras: astrologer_id exists but foreign key failed
        // \DB::table('mantras')->update(['astrologer_id' => null]);
        // Schema::table('mantras', function (Blueprint $table) {
        //     $table->unsignedBigInteger('astrologer_id')->nullable()->change();
        //     $table->foreign('astrologer_id', 'fk_mantras_astrologer')->references('id')->on('astrologers')->cascadeOnDelete();
        // });

        // 2. Pooja Pandits: drop creator_id -> add astrologer_id
        Schema::table('pooja_pandits', function (Blueprint $table) {
            // $table->index('pooja_id'); // create index for pooja_id so we can drop the unique index
            $table->dropUnique(['pooja_id', 'creator_id']);
            $table->dropColumn('creator_id');
            $table->foreignId('astrologer_id')->nullable()->after('pooja_id')->constrained('astrologers', 'id', 'fk_pooja_pandits_astrologer')->cascadeOnDelete();
            $table->unique(['pooja_id', 'astrologer_id']);
        });
        
        // 3. Pooja Bookings: drop creator_id -> add astrologer_id
        Schema::table('pooja_bookings', function (Blueprint $table) {
            $table->dropForeign(['creator_id']);
            $table->dropColumn('creator_id');
            $table->foreignId('astrologer_id')->nullable()->after('pooja_id')->constrained('astrologers', 'id', 'fk_pooja_bookings_astrologer')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('mantras', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
            $table->dropColumn('astrologer_id');
            $table->foreignId('creator_id')->constrained('creators')->cascadeOnDelete();
        });

        Schema::table('pooja_pandits', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
            $table->dropUnique(['pooja_id', 'astrologer_id']);
            $table->dropColumn('astrologer_id');
            $table->foreignId('creator_id')->constrained('creators')->cascadeOnDelete();
            $table->unique(['pooja_id', 'creator_id']);
        });
        
        Schema::table('pooja_bookings', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
            $table->dropColumn('astrologer_id');
            $table->foreignId('creator_id')->nullable()->constrained('creators')->onDelete('set null');
        });
    }
};
