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
        Schema::create('live_session_tag', function (Blueprint $table) {
            $table->id();
            
            // Foreign keys
            $table->unsignedBigInteger('live_session_id');
            $table->unsignedBigInteger('tag_id');
            
            $table->timestamps();

            // Foreign key constraints
            $table->foreign('live_session_id')
                ->references('id')
                ->on('live_sessions')
                ->onDelete('cascade');
            
            $table->foreign('tag_id')
                ->references('id')
                ->on('tags')
                ->onDelete('cascade');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('live_session_tag');
    }
};
