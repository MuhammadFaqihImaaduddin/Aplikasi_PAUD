<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('developmental_indicators', function (Blueprint $table) {
            $table->id();
            $table->string('category');
            $table->text('indicator');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('developmental_indicators');
    }
};
