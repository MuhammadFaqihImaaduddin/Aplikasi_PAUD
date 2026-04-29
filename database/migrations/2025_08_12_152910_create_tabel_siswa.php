<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('siswa', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('nickname')->nullable();
            $table->string('nis')->nullable();
            $table->string('place_of_birth')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('gender')->nullable();
            $table->string('religion')->nullable();
            $table->text('address')->nullable();
            $table->string('parent_father_name')->nullable();
            $table->string('parent_mother_name')->nullable();
            $table->string('parent_guardian_name')->nullable();
            $table->string('parent_father_job')->nullable();
            $table->string('parent_father_religion')->nullable();
            $table->string('parent_mother_religion')->nullable();
            $table->string('parent_guardian_religion')->nullable();
            $table->date('joined_date')->nullable();
            $table->string('profile_picture')->nullable();

            $table->foreignId('kelas_id')->nullable()->constrained('kelas')->onDelete('set null');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('siswa');
    }
};
