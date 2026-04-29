<?php
// database/migrations/...._fix_foreign_key_in_report_images_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Jalankan migrasi.
     */
    public function up(): void
    {
        Schema::table('report_images', function (Blueprint $table) {
            // 1. Hapus Foreign Key lama (ke anecdotal_reports)
            // Ganti 'report_images_anecdotal_report_id_foreign' jika nama constraint Anda berbeda
            $table->dropForeign(['anecdotal_report_id']);

            // 2. Ganti nama kolomnya
            $table->renameColumn('anecdotal_report_id', 'laporan_id');

            // 3. Tambahkan Foreign Key baru ke tabel 'laporan' (induk)
            $table->foreign('laporan_id')
                  ->references('id')
                  ->on('laporan')
                  ->onDelete('cascade');
        });
    }

    /**
     * Batalkan migrasi.
     */
    public function down(): void
    {
        Schema::table('report_images', function (Blueprint $table) {
            // Logika untuk membatalkan (rollback)
            $table->dropForeign(['laporan_id']);
            $table->renameColumn('laporan_id', 'anecdotal_report_id');
            $table->foreign('anecdotal_report_id')
                  ->references('id')
                  ->on('anecdotal_reports')
                  ->onDelete('cascade');
        });
    }
};
