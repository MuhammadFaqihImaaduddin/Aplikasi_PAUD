<?php
// database/migrations/...._fix_foreign_key_in_checklist_ratings_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('checklist_ratings', function (Blueprint $table) {
            // 1. Hapus Foreign Key lama (ke developmental_indicators)
            // Ganti 'checklist_ratings_indicator_id_foreign' jika nama constraint Anda berbeda
            $table->dropForeign(['indicator_id']);

            // 2. Ganti nama kolom (opsional tapi sangat disarankan)
            $table->renameColumn('indicator_id', 'tujuan_pembelajaran_id');

            // 3. Tambahkan Foreign Key baru ke tabel yang benar
            $table->foreign('tujuan_pembelajaran_id')
                  ->references('id')
                  ->on('tujuan_pembelajaran')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::table('checklist_ratings', function (Blueprint $table) {
            // Logika untuk membatalkan (rollback)
            $table->dropForeign(['tujuan_pembelajaran_id']);
            $table->renameColumn('tujuan_pembelajaran_id', 'indicator_id');
            $table->foreign('indicator_id')
                  ->references('id')
                  ->on('developmental_indicators')
                  ->onDelete('cascade');
        });
    }
};
