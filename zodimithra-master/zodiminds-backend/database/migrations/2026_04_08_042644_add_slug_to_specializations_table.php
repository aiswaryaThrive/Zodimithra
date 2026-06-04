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
        Schema::table('specializations', function (Blueprint $table) {
            $table->string('slug')->nullable()->after('name');
        });

        // Set default slugs for existing specializations
        $specializations = \Illuminate\Support\Facades\DB::table('specializations')->get();
        foreach ($specializations as $spec) {
            if (empty($spec->slug) && !empty($spec->name)) {
                \Illuminate\Support\Facades\DB::table('specializations')
                    ->where('id', $spec->id)
                    ->update(['slug' => \Illuminate\Support\Str::slug($spec->name)]);
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('specializations', function (Blueprint $table) {
            $table->dropColumn('slug');
        });
    }
};
