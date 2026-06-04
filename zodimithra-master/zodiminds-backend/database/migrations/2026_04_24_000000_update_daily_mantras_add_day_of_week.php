<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('daily_mantras', function (Blueprint $table) {
            $table->tinyInteger('day_of_week')->nullable()->unique()->after('title');
            $table->dropUnique(['mantra_date']);
            $table->dropColumn('mantra_date');
        });
    }

    public function down(): void
    {
        Schema::table('daily_mantras', function (Blueprint $table) {
            $table->dropUnique(['day_of_week']);
            $table->dropColumn('day_of_week');
            $table->date('mantra_date')->nullable()->after('title');
        });
    }
};
