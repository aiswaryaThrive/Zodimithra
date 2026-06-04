<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Delete all records from shared tables that belong to AI Astrologers 
        // (ID ranges of AI astrologers would clash if we just re-enable FKs now, 
        // so we clean up based on what's NOT in the astrologers table)

        DB::table('astrologer_pricing')->whereNotIn('astrologer_id', function ($query) {
            $query->select('id')->from('astrologers');
        })->delete();

        DB::table('astrologer_languages')->whereNotIn('astrologer_id', function ($query) {
            $query->select('id')->from('astrologers');
        })->delete();

        DB::table('astrologer_specialization')->whereNotIn('astrologer_id', function ($query) {
            $query->select('id')->from('astrologers');
        })->delete();

        // 2. Re-apply the Foreign Key constraints to the shared tables
        // This ensures data integrity for regular astrologers
        Schema::table('astrologer_pricing', function (Blueprint $table) {
            $table->foreign('astrologer_id')->references('id')->on('astrologers')->onDelete('cascade');
        });

        Schema::table('astrologer_languages', function (Blueprint $table) {
            $table->foreign('astrologer_id')->references('id')->on('astrologers')->onDelete('cascade');
        });

        Schema::table('astrologer_specialization', function (Blueprint $table) {
            $table->foreign('astrologer_id')->references('id')->on('astrologers')->onDelete('cascade');
        });

        // 3. Drop the ai_astrologers table
        Schema::dropIfExists('ai_astrologers');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Re-create the table if needed (mirroring astrologers again)
        Schema::create('ai_astrologers', function (Blueprint $table) {
            $table->id();
            $table->boolean('is_verified')->default(false);
            $table->boolean('is_online')->default(false);
            $table->unsignedBigInteger('user_id')->nullable();
            $table->text('bio')->nullable();
            $table->string('gender')->nullable();
            $table->string('experience')->nullable();
            $table->boolean('verified')->default(false);
            $table->decimal('rating', 3, 2)->default(0.00);
            $table->decimal('commission_rate', 5, 2)->default(0.00);
            $table->string('availability_status')->default('offline');
            $table->integer('total_sessions')->default(0);
            $table->decimal('price_per_minute', 8, 2)->default(0.00);
            $table->boolean('onboarding_completed')->default(false);
            $table->timestamps();
        });

        // Drop foreign keys to allow reverse of the main drop_fk migration
        Schema::table('astrologer_pricing', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
        });
        Schema::table('astrologer_languages', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
        });
        Schema::table('astrologer_specialization', function (Blueprint $table) {
            $table->dropForeign(['astrologer_id']);
        });
    }
};
