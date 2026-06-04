<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('live_sessions', function (Blueprint $table) {
            $table->string('author')->nullable()->after('title');
            $table->string('author_role')->nullable()->after('author');
        });
    }

    public function down(): void
    {
        Schema::table('live_sessions', function (Blueprint $table) {
            $table->dropColumn(['author', 'author_role']);
        });
    }
};
