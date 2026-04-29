<?php
// Lokasi: app/Http/Controllers/Api/ArtworkReportController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;

// --- TAMBAHAN IMPORT UNTUK AI ---
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

// --- Impor 3 Model yang kita butuhkan ---
use App\Models\Report;
use App\Models\ArtworkReport;
use App\Models\ReportImage;

class ArtworkReportController extends Controller
{
    /**
     * Menyimpan Laporan Hasil Karya baru.
     * Ini adalah endpoint untuk POST /api/reports/karya
     */
    public function store(Request $request): Response
    {
        // 1. Validasi data
        $validatedData = $request->validate([
            'siswa_id' => 'required|exists:siswa,id',
            'kelas_id' => 'required|exists:kelas,id',
            'user_id' => 'required|exists:user,id', // Pastikan tabelnya 'users'
            'tanggal_laporan' => 'required|date',
            'judul_karya' => 'required|string|max:255',
            'deskripsi_karya' => 'required|string',
            'capaian' => 'required|string',
            'foto' => 'required|image|mimes:jpeg,png,jpg,gif|max:4048',
        ]);

        // 2. Gunakan Transaksi Database
        try {
            DB::beginTransaction();

            // 3. Buat Laporan Induk
            $laporan = Report::create([
                'siswa_id' => $validatedData['siswa_id'],
                'kelas_id' => $validatedData['kelas_id'],
                'user_id' => $validatedData['user_id'],
                'tanggal_laporan' => Carbon::parse($validatedData['tanggal_laporan']),
                'jenis_laporan' => 'artwork',
                'semester' => 1,
                'tahun_ajaran' => '2025/2026',
            ]);

            // 4. Buat Laporan Hasil Karya
            $artworkReport = ArtworkReport::create([
                'laporan_id' => $laporan->id,
                'judul_karya' => $validatedData['judul_karya'],
                'deskripsi_karya' => $validatedData['deskripsi_karya'],
                'capaian_perkembangan' => $validatedData['capaian'],
            ]);

            // 5. Simpan Foto
            $path = $request->file('foto')->store('gambar_laporan', 'public');

            $reportImage = ReportImage::create([
                'laporan_id' => $laporan->id,
                'file_path' => $path,
                'keterangan_gambar' => $validatedData['judul_karya'],
            ]);

            // =========================================================
            // 6. PROSES AI YOLO (MENGIRIM FOTO KE PYTHON)
            // =========================================================
            try {
                Log::info('Mencoba mengirim foto karya ke AI YOLO...');
                $imageFile = $request->file('foto');

                $response = Http::attach(
                    'foto',
                    file_get_contents($imageFile->getRealPath()),
                    $imageFile->getClientOriginalName()
                )->post('http://127.0.0.1:5000/api/deteksi');

                Log::info('Balasan AI YOLO (Karya): ' . $response->body());

                if ($response->successful()) {
                    $aiResult = $response->json();

                    if ($aiResult['status'] === 'success' && !empty($aiResult['data'])) {

                        foreach ($aiResult['data'] as $objek) {

                            // LANGSUNG SIMPAN KE TAG_OBJEK_GAMBAR!
                            // Tanpa perlu cari atau insert ke tabel kategori_objek lagi.
                            // Kita percaya penuh pada 'class_id' yang dikirim Python.

                            DB::table('tag_objek_gambar')->insert([
                                'gambar_laporan_id' => $reportImage->id,
                                'kategori_objek_id' => $objek['class_id'], // <--- Pakai ID dari Python
                                'json_koordinat'    => json_encode($objek['koordinat']),
                                'skor_keyakinan'    => $objek['confidence'],
                                'created_at'        => now(),
                                'updated_at'        => now(),
                            ]);
                        }
                    }
                }
            } catch (\Exception $e) {
                Log::error('AI Deteksi YOLO Gagal (Karya): ' . $e->getMessage());
            }
            // =========================================================

            // 7. Konfirmasi transaksi
            DB::commit();

            return response(['message' => 'Laporan hasil karya berhasil disimpan.'], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response([
                'message' => 'Gagal menyimpan laporan.',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
