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
        Schema::table('astrologers', function (Blueprint $table) {
            if (Schema::hasColumn('astrologers', 'is_live')) {
                $table->dropColumn('is_live');
            }
            if (!Schema::hasColumn('astrologers', 'role')) {
                $table->string('role')->default('scholar')->after('id');
            }
        });

        Schema::table('live_sessions', function (Blueprint $table) {
            if (Schema::hasColumn('live_sessions', 'author')) {
                $table->dropColumn('author');
            }
            if (Schema::hasColumn('live_sessions', 'author_role')) {
                $table->dropColumn('author_role');
            }
            if (Schema::hasColumn('live_sessions', 'author_avatar')) {
                $table->dropColumn('author_avatar');
            }
            if (!Schema::hasColumn('live_sessions', 'author_id')) {
                $table->foreignId('author_id')->nullable()->after('id')->constrained('astrologers')->nullOnDelete();
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('live_sessions', function (Blueprint $table) {
            if (Schema::hasColumn('live_sessions', 'author_id')) {
                $table->dropForeign(['author_id']);
                $table->dropColumn('author_id');
            }
            if (!Schema::hasColumn('live_sessions', 'author')) {
                $table->string('author')->nullable();
            }
            if (!Schema::hasColumn('live_sessions', 'author_role')) {
                $table->string('author_role')->nullable();
            }
            if (!Schema::hasColumn('live_sessions', 'author_avatar')) {
                $table->string('author_avatar')->nullable();
            }
        });

        Schema::table('astrologers', function (Blueprint $table) {
            if (Schema::hasColumn('astrologers', 'role')) {
                $table->dropColumn('role');
            }
            if (!Schema::hasColumn('astrologers', 'is_live')) {
                $table->boolean('is_live')->default(false);
            }
        });
    }
};
