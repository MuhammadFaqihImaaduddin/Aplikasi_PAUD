<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TujuanPembelajaran extends Model
{
    use HasFactory;

    // Tentukan nama tabel jika tidak standar
    protected $table = 'tujuan_pembelajaran';

    // Kolom yang boleh diisi
    protected $fillable = ['elemen_silabus_id', 'deskripsi'];

    /**
     * Definisikan relasi: Satu Tujuan Pembelajaran dimiliki OLEH SATU Elemen
     */
    public function elemen_silabus(): BelongsTo
    {
        return $this->belongsTo(ElemenSilabus::class, 'elemen_silabus_id');
    }
}
