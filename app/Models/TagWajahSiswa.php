<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TagWajahSiswa extends Model
{
    protected $table = 'tag_wajah_siswa';
    public $timestamps = false;
    protected $fillable = [
        'siswa_id',
        'temp_cluster_name', // Kolom baru kita
        'gambar_laporan_id',
        'skor_keyakinan',
        'json_koordinat'
    ];

    public function siswa()
    {
        return $this->belongsTo(Siswa::class, 'siswa_id');
    }

    public function gambarLaporan()
    {
        return $this->belongsTo(ReportImage::class, 'gambar_laporan_id');
    }
}
