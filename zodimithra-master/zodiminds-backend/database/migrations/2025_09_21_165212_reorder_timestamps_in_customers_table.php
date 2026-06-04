<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Ensure you have doctrine/dbal installed for column modification
        // composer require doctrine/dbal

        Schema::table('customers', function (Blueprint $table) {
            // Move created_at and updated_at to the bottom
            $table->timestamp('created_at')->nullable()->after('marital_status')->change();
            $table->timestamp('updated_at')->nullable()->after('created_at')->change();
        });
    }

    public function down(): void
    {
        Schema::table('customers', function (Blueprint $table) {
            // Optional: move timestamps back to original position (after id)
            $table->timestamp('created_at')->nullable()->after('id')->change();
            $table->timestamp('updated_at')->nullable()->after('created_at')->change();
        });
    }
};
