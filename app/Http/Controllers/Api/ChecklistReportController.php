<?php
// Lokasi: app/Http/Controllers/Api/ChecklistReportController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;

// --- Impor Model yang kita butuhkan ---
use App\Models\Report;
use App\Models\ChecklistRating;
// (Kita asumsikan tabel 'laporan' punya kolom 'notes' untuk catatan tambahan)

class ChecklistReportController extends Controller
{
    /**
     * Menyimpan Laporan Ceklis Perkembangan baru.
     * Ini adalah endpoint untuk POST /api/laporan/checklist
     */
    public function store(Request $request): Response
    {
        // 1. Validasi data (sesuai dengan form FormData React)
        $validatedData = $request->validate([
            'siswa_id' => 'required|exists:siswa,id',
            'kelas_id' => 'required|exists:kelas,id',
            'user_id' => 'required|exists:user,id',
            'tanggal_laporan' => 'required|date',

            // Validasi spesifik ceklis
            'catatan' => 'nullable|string',
            'ratings' => 'required|json', // Data rating dikirim sebagai JSON string
        ]);

        // 2. Decode JSON string dari ratings
        $ratings = json_decode($validatedData['ratings'], true);
        if (json_last_error() !== JSON_ERROR_NONE) {
            return response(['message' => 'Format data ratings tidak valid.'], 422);
        }

        // 3. Gunakan Transaksi Database
        try {
            DB::beginTransaction();

            // 4. Buat Laporan Induk (tabel 'laporan')
            $laporan = Report::create([
                'siswa_id' => $validatedData['siswa_id'],
                'kelas_id' => $validatedData['kelas_id'],
                'user_id' => $validatedData['user_id'],
                'tanggal_laporan' => Carbon::parse($validatedData['tanggal_laporan']),
                'jenis_laporan' => 'checklist', // Tipe laporan: checklist
                'notes' => $validatedData['catatan'], // Simpan catatan tambahan
                'semester' => 1, // (Contoh)
                'tahun_ajaran' => '2025/2026', // (Contoh)
            ]);

            // 5. Looping dan simpan setiap rating
            // Kita asumsikan $ratings berbentuk [ "tujuan_id_1" => "BB", "tujuan_id_2" => "MB" ]

            // Ganti nama tabel/kolom di bawah ini agar sesuai dengan migration Anda
            // (Misal: 'indicator_id' atau 'tujuan_pembelajaran_id')

            foreach ($ratings as $tujuanId => $ratingValue) {
                ChecklistRating::create([
                    'laporan_id' => $laporan->id,
                    'tujuan_pembelajaran_id' => $tujuanId, // ID dari tujuan pembelajaran
                    'penilaian' => $ratingValue, // (BB, MB, BSH, BSB)
                ]);
            }

            // 6. Konfirmasi transaksi
            DB::commit();

            // 7. Kembalikan respons sukses
            return response(['message' => 'Laporan ceklis berhasil disimpan.'], 201);

        } catch (\Exception $e) {
            // 8. Jika ada error, batalkan semua
            DB::rollBack();

            return response([
                'message' => 'Gagal menyimpan laporan.',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
