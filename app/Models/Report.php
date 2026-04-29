<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Report extends Model
{
    use HasFactory;
    protected $table = 'laporan';
    protected $fillable = ['siswa_id', 'kelas_id', 'user_id', 'jenis_laporan', 'tanggal_laporan', 'semester', 'tahun_ajaran'];

    // --- Relasi "Dimiliki Oleh" (BelongsTo) ---

    public function student(): BelongsTo
    {
        // Menambahkan foreign key 'student_id' secara eksplisit
        return $this->belongsTo(Siswa::class, 'siswa_id');
    }

    // KESALAHAN KRITIS: Nama fungsi tidak boleh 'class()'
    // KOREKSI: Ubah menjadi 'kelas()'
    public function kelas(): BelongsTo
    {
        return $this->belongsTo(Kelas::class, 'kelas_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }


    // --- PENAMBAHAN PENTING: Relasi "Memiliki" (HasOne / HasMany) ---

    /**
     * Setiap laporan memiliki SATU detail catatan anekdot.
     */
    public function anecdotalReport(): HasOne
    {
        return $this->hasOne(AnecdotalReport::class, 'laporan_id');
    }

    /**
     * Setiap laporan memiliki SATU detail penilaian hasil karya.
     * (Asumsi nama modelnya ArtworkReport)
     */
    public function artworkReport(): HasOne
    {
        // Anda perlu membuat model ArtworkReport.php
        return $this->hasOne(ArtworkReport::class, 'laporan_id');
    }

    /**
     * Setiap laporan memiliki BANYAK item penilaian ceklis.
     */
    public function checklistRatings(): HasMany
    {
        return $this->hasMany(ChecklistRating::class, 'laporan_id');
    }

    /**
     * Setiap laporan bisa memiliki BANYAK gambar.
     */
    public function images(): HasMany
    {
        return $this->hasMany(ReportImage::class, 'laporan_id');
    }
}

