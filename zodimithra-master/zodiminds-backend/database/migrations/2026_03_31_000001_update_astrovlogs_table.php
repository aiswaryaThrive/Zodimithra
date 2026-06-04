<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('astrovlogs', function (Blueprint $table) {
            $table->string('video_path')->nullable()->after('video_url');
            $table->integer('duration')->nullable()->after('video_path')->comment('Duration in seconds');
            $table->bigInteger('file_size')->nullable()->after('duration')->comment('File size in bytes');
            $table->string('video_format')->nullable()->after('file_size')->comment('e.g., mp4, webm, avi');
            $table->string('resolution')->nullable()->after('video_format')->comment('e.g., 1920x1080');
            $table->boolean('is_live')->default(false)->after('is_premium');
            $table->bigInteger('views_count')->default(0)->after('is_live');
            $table->bigInteger('likes_count')->default(0)->after('views_count');
            $table->dropColumn('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('astrovlogs', function (Blueprint $table) {
            $table->dropColumn(['video_path', 'duration', 'file_size', 'video_format', 'resolution', 'is_live', 'views_count', 'likes_count']);
            $table->boolean('status')->default(true)->after('video_url');
        });
    }
};
