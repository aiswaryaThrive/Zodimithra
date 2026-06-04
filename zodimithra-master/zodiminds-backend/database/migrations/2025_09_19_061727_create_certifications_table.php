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
        Schema::create('certifications', function (Blueprint $table) {
                $table->id();
    $table->foreignId('astrologer_id')->constrained()->onDelete('cascade');
    $table->string('type')->nullable();       // e.g. Vedic Astrology, Tarot
    $table->string('name')->nullable();       // certificate title
    $table->string('file')->nullable();       // file path or URL
    $table->string('issued_by')->nullable();  // who issued the certificate
    $table->date('issued_at')->nullable();
    $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('certifications');
    }
};
