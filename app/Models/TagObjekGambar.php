<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TagObjekGambar extends Model
{
    use HasFactory;

    // Beri tahu Laravel nama tabel aslinya
    protected $table = 'tag_objek_gambar';

    protected $fillable = [
        'gambar_laporan_id',
        'kategori_objek_id',
        'json_koordinat',
        'skor_keyakinan'
    ];

    // Beri tahu Laravel bahwa json_koordinat itu bentuknya array/JSON, bukan teks biasa
    protected $casts = [
        'json_koordinat' => 'array',
        'skor_keyakinan' => 'float',
    ];

    public function kategori()
    {
        // Asumsi: Model untuk tabel kategori_objek bernama KategoriObjek.
        // Sesuaikan jika namanya berbeda (misal: Kategori).
        return $this->belongsTo(KategoriObjek::class, 'kategori_objek_id', 'id');
    }
}
