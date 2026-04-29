<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('siswa', function (Blueprint $table) {
            // Kita RENAME kolom bahasa Inggris jadi bahasa Indonesia
            $table->renameColumn('parent_father_job', 'pekerjaan_ayah');
            $table->renameColumn('joined_date', 'tanggal_masuk');

            // Kita TAMBAHKAN kolom pekerjaan untuk ibu dan wali
            $table->string('pekerjaan_ibu')->nullable()->after('agama_ibu');
            $table->string('pekerjaan_wali')->nullable()->after('agama_wali');
        });
    }

    public function down(): void
    {
        Schema::table('siswa', function (Blueprint $table) {
            // Kembalikan ke nama asal kalau di-rollback
            $table->renameColumn('pekerjaan_ayah', 'parent_father_job');
            $table->renameColumn('tanggal_masuk', 'joined_date');

            // Hapus kolom yang baru ditambahkan
            $table->dropColumn('pekerjaan_ibu');
            $table->dropColumn('pekerjaan_wali');
        });
    }
};
