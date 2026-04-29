<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Models\TagWajahSiswa;


class ReportImage extends Model
{
    use HasFactory;
    protected $table = 'gambar_laporan';
    // KOREKSI: Ubah 'anecdotal_report_id' menjadi 'report_id'
    protected $fillable = ['laporan_id', 'file_path', 'keterangan_gambar'];

    /**
     * Setiap gambar 'milik' satu laporan utama.
     */
    public function report(): BelongsTo
    {
        // KOREKSI: Hubungkan ke Report::class
        return $this->belongsTo(Report::class, 'laporan_id', 'id');
    }

    public function laporan()
    {
        // Sesuaikan 'Report::class' jika nama model laporanmu adalah 'Laporan::class'
        return $this->belongsTo(Report::class, 'laporan_id', 'id');
    }

    public function tags()
    {
        return $this->hasMany(TagObjekGambar::class, 'gambar_laporan_id', 'id');
    }

    public function tagwajah()
    {
        return $this->hasMany(TagWajahSiswa::class, 'gambar_laporan_id');
    }
}
