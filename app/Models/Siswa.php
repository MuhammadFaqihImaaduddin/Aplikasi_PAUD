<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Siswa extends Model
{
    use HasFactory;

    /**
     * Menghubungkan model ini ke tabel 'siswa' (singular).
     */
    protected $table = 'siswa';

    /**
     * INI ADALAH PERBAIKANNYA.
     * Daftar semua kolom yang BOLEH diisi secara massal (dari form).
     */
    protected $fillable = [
        'nama_siswa',
        'nama_panggilan',
        'nis',
        'tempat_lahir',
        'tanggal_lahir',
        'jenis_kelamin',
        'agama',
        'alamat',
        'nama_ayah',
        'nama_ibu',
        'nama_wali',
        'pekerjaan_ayah',
        'pekerjaan_ibu',
        'pekerjaan_wali',
        'agama_ayah',
        'agama_ibu',
        'agama_wali',
        'tanggal_masuk',
        'foto_profil',
        'kelas_id',
        'face_embedding'
    ];
    /**
     * Relasi "dimiliki oleh" satu Kelas.
     */
    public function kelas(): BelongsTo
    {
        return $this->belongsTo(Kelas::class, 'kelas_id');
    }

    public function reports(): HasMany
    {
        return $this->hasMany(Report::class, 'siswa_id');
    }
}
