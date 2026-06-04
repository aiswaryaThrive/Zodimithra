<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void {
        // 1. Create speciality column in creators
        Schema::table('creators', function (Blueprint $table) {
            $table->string('speciality')->nullable()->after('role');
        });

        // 2. Create creator_available_roles (master) table to avoid conflict with existing system 'roles' table
        Schema::create('creator_available_roles', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->timestamps();
        });

        // 3. Create creator_roles (pivot) table as requested
        Schema::create('creator_roles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('creator_id')->constrained()->onDelete('cascade');
            $table->foreignId('role_id')->constrained('creator_available_roles')->onDelete('cascade');
            $table->timestamps();
        });

        // 4. Migrate existing data
        $existingCreators = DB::table('creators')->whereNotNull('role')->select('id', 'role')->get();

        foreach ($existingCreators as $creator) {
            $roleName = trim($creator->role);
            if (empty($roleName)) continue;

            $roleId = DB::table('creator_available_roles')->updateOrInsert(
                ['name' => $roleName],
                ['created_at' => now(), 'updated_at' => now()]
            );

            $role = DB::table('creator_available_roles')->where('name', $roleName)->first();

            DB::table('creator_roles')->insert([
                'creator_id' => $creator->id,
                'role_id' => $role->id,
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }
        
        // Note: keeping the original 'role' column for now as a fallback/source of truth during transition, 
        // or we can drop it after verification. The user requested "instead role show creator.speciality" 
        // which implies the new field will be primary UI field.
    }

    public function down(): void {
        Schema::dropIfExists('creator_roles');
        Schema::dropIfExists('creator_available_roles');
        Schema::table('creators', function (Blueprint $table) {
            $table->dropColumn('speciality');
        });
    }
};
