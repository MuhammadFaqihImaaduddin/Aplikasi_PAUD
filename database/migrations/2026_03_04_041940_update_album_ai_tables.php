<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Revisi tabel gambar_laporan
        Schema::table('gambar_laporan', function (Blueprint $table) {
            // Mengizinkan foto diupload tanpa harus terikat laporan
            $table->unsignedBigInteger('laporan_id')->nullable()->change();
        });

        // 2. Revisi tabel tag_wajah_siswa
        Schema::table('tag_wajah_siswa', function (Blueprint $table) {
            // Mengizinkan wajah tersimpan meski belum tahu itu siswa siapa
            $table->unsignedBigInteger('siswa_id')->nullable()->change();

            // Kolom baru untuk menampung nama grup sementara dari AI (Misal: "Grup Wajah #1")
            // Hanya terisi jika siswa_id masih null
            $table->string('temp_cluster_name')->nullable()->after('siswa_id');
        });
    }

    public function down(): void
    {
        Schema::table('gambar_laporan', function (Blueprint $table) {
            $table->unsignedBigInteger('laporan_id')->nullable(false)->change();
        });

        Schema::table('tag_wajah_siswa', function (Blueprint $table) {
            $table->unsignedBigInteger('siswa_id')->nullable(false)->change();
            $table->dropColumn('temp_cluster_name');
        });
    }
};
