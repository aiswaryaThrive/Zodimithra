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
        Schema::table('tarot_cards', function (Blueprint $table) {
            $table->dropColumn(['type', 'meaning_overall', 'meaning_love', 'meaning_career', 'image_path']);
        });
    }

    public function down(): void
    {
        Schema::table('tarot_cards', function (Blueprint $table) {
            $table->string('type')->default('major');
            $table->text('meaning_overall')->nullable();
            $table->text('meaning_love')->nullable();
            $table->text('meaning_career')->nullable();
            $table->string('image_path')->nullable();
        });
    }
};
