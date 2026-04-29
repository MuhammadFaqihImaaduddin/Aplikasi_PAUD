<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ElemenSilabus extends Model
{
    use HasFactory;

    // Tentukan nama tabel jika tidak standar
    protected $table = 'elemen_silabus';

    // Kolom yang boleh diisi
    protected $fillable = ['nama_elemen', 'deskripsi'];

    /**
     * Definisikan relasi: Satu Elemen punya BANYAK Tujuan Pembelajaran
     * * PENTING: Nama fungsi 'tujuan_pembelajaran' (snake_case)
     * agar otomatis cocok dengan JSON 'tujuan_pembelajaran'
     * yang diharapkan oleh frontend React Anda.
     */
    public function tujuan_pembelajaran(): HasMany
    {
        return $this->hasMany(TujuanPembelajaran::class, 'elemen_silabus_id');
    }
}
