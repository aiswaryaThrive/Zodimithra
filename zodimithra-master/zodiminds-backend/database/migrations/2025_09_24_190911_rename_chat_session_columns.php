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
        Schema::table('chat_sessions', function (Blueprint $table) {
             $table->renameColumn('customer_id', 'customer_user_id');
            $table->renameColumn('astrologer_id', 'astrologer_user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('chat_sessions', function (Blueprint $table) {
             $table->renameColumn('customer_user_id', 'customer_id');
            $table->renameColumn('astrologer_user_id', 'astrologer_id');
        });
    }
};
