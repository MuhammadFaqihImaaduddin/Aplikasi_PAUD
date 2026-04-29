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
        // 1. Menambahkan kolom face_embedding di tabel 'siswa'
        Schema::table('siswa', function (Blueprint $table) {
            // Kita gunakan jsonb untuk menyimpan array desimal dari FaceNet
            // Boleh nullable() dulu agar data siswa lama tidak error
            $table->jsonb('face_embedding')->nullable()->after('foto_profil');
        });

        // 2. Menghapus tabel logika lama yang salah
        Schema::dropIfExists('tag_objek_siswa');

        // 3. Membuat tabel logika baru untuk objek YOLO
        Schema::create('tag_objek_gambar', function (Blueprint $table) {
            $table->id();

            // Relasi HANYA ke gambar, bukan ke siswa
            $table->foreignId('gambar_laporan_id')
                  ->constrained('gambar_laporan')
                  ->cascadeOnDelete(); // Jika gambar dihapus, tag otomatis hilang

            $table->foreignId('kategori_objek_id')
                  ->constrained('kategori_objek')
                  ->cascadeOnDelete();

            // Menyimpan koordinat kotak dari YOLO
            $table->jsonb('json_koordinat')->nullable();

            // Menyimpan persentase tingkat keyakinan AI (contoh: 0.85)
            $table->float('skor_keyakinan')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Rollback untuk tabel objek baru
        Schema::dropIfExists('tag_objek_gambar');

        // Rollback untuk mengembalikan tabel lama (jika terjadi kesalahan)
        Schema::create('tag_objek_siswa', function (Blueprint $table) {
            $table->id();
            $table->foreignId('siswa_id');
            $table->foreignId('gambar_laporan_id');
            $table->foreignId('kategori_objek_id');
            $table->float('skor_keyakinan')->nullable();
            $table->jsonb('json_koordinat')->nullable();
            $table->timestamps();
        });

        // Rollback untuk menghapus kolom embedding di siswa
        Schema::table('siswa', function (Blueprint $table) {
            $table->dropColumn('face_embedding');
        });
    }
};
