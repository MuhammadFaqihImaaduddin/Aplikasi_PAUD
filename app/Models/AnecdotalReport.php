<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AnecdotalReport extends Model
{
    use HasFactory;
    protected $table = 'laporan_anekdot';
    protected $fillable = ['laporan_id', 'nama_peristiwa', 'deskripsi_peristiwa', 'capaian_perkembangan'];

    /**
     * Relasi ke laporan utama sudah benar.
     */
    public function report(): BelongsTo
    {
        return $this->belongsTo(Report::class, 'laporan_id');
    }

    // KOREKSI: Sebaiknya relasi 'images' ada di model Report utama
    // agar semua jenis laporan bisa memiliki gambar dengan cara yang sama.
    // Fungsi ini bisa dihapus dari sini jika Anda memindahkannya ke Report.php
}
