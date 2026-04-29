<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ChecklistRating extends Model
{
    use HasFactory;
    protected $table = 'penilaian_checklist';
    protected $fillable = ['laporan_id', 'tujuan_pembelajaran_id', 'penilaian'];

    // public function report()
    // {
    //     return $this->belongsTo(Report::class);
    // }
    // public function indicator()
    // {
    //     return $this->belongsTo(DevelopmentalIndicator::class);
    // }
}
