<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class KategoriObjek extends Model
{
    use HasFactory;

    protected $table = 'kategori_objek'; // Sesuaikan dengan nama tabel aslimu
    protected $fillable = ['nama_kategori'];
}
