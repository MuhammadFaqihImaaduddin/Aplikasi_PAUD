<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ArtworkReport extends Model
{
    use HasFactory;

    protected $table = 'laporan_karya';

    // Izinkan pengisian massal untuk kolom-kolom ini
    protected $fillable = [
        'laporan_id',
        'judul_karya',
        'deskripsi_karya',
        'capaian_perkembangan',
        'foto',
    ];

    /**
     * Relasi kembali ke laporan induk
     */
    public function laporan()
    {
        return $this->belongsTo(Report::class, 'laporan_id');
    }
}
