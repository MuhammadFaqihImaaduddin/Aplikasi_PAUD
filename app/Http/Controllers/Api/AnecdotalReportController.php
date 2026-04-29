<?php
// Lokasi: app/Http/Controllers/Api/AnecdotalReportController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB; // <-- Penting untuk Transaksi
use Illuminate\Support\Facades\Storage; // <-- Penting untuk File Upload
use Illuminate\Support\Carbon; // <-- Penting untuk Tanggal

// --- Impor 3 Model yang kita butuhkan ---
use App\Models\Report;
use App\Models\AnecdotalReport;
use App\Models\ReportImage;

class AnecdotalReportController extends Controller
{
    /**
     * Menyimpan Laporan Anekdot baru.
     * Ini adalah endpoint untuk POST /api/laporan/anekdot
     */
    public function store(Request $request): Response
    {
        // 1. Validasi data yang dikirim dari FormData React
        // (Nama field harus sama dengan yang di 'BuatLaporanModal.js')
        $validatedData = $request->validate([
            'siswa_id' => 'required|exists:siswa,id',
            'kelas_id' => 'required|exists:kelas,id',
            'user_id' => 'required|exists:user,id',
            'tanggal_laporan' => 'required|date',
            'peristiwa' => 'required|string',
            'capaian' => 'required|string',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048', // Opsional, maks 2MB
        ]);

        // 2. Gunakan Transaksi Database
        // Ini memastikan jika salah satu query gagal, semua akan dibatalkan (rollback).
        try {
            DB::beginTransaction();

            // 3. Buat Laporan Induk (tabel 'laporan')
            $laporan = Report::create([
                'siswa_id' => $validatedData['siswa_id'],
                'kelas_id' => $validatedData['kelas_id'],
                'user_id' => $validatedData['user_id'],
                'tanggal_laporan' => Carbon::parse($validatedData['tanggal_laporan']),
                'jenis_laporan' => 'anecdotal', // Tentukan tipe laporannya

                // (Sesuaikan field lain jika ada, misal 'semester', 'academic_year')
                'semester' => 1, // Contoh: Ganti dengan data dinamis jika ada
                'tahun_ajaran' => '2025/2026', // Contoh: Ganti dengan data dinamis jika ada
            ]);

            // 4. Buat Laporan Anekdot (tabel 'anecdotal_reports')
            $anecdotalReport = AnecdotalReport::create([
                'laporan_id' => $laporan->id,
                'judul_peristiwa' => 'Peristiwa Harian', // ERD Anda punya ini, kita isi default
                'deskripsi_peristiwa' => $validatedData['peristiwa'],
                'capaian_perkembangan' => $validatedData['capaian'],
            ]);

            // 5. Simpan Foto (jika ada)
            if ($request->hasFile('foto')) {
                // Simpan file ke storage/app/public/report_images
                // 'report_images' adalah nama foldernya
                $path = $request->file('foto')->store('report_images', 'public');

                // Simpan path-nya ke tabel 'report_images'
                ReportImage::create([
                    'laporan_id' => $laporan->id,
                    'file_path' => $path,
                    'keterangan_gambar' => 'Foto Laporan Anekdot', // Anda bisa tambahkan field caption di form
                ]);
            }

            // 6. Jika semua berhasil, konfirmasi transaksi
            DB::commit();

            // 7. Kembalikan respons sukses
            return response(['message' => 'Laporan anekdot berhasil disimpan.'], 201);

        } catch (\Exception $e) {
            // 8. Jika ada error, batalkan semua
            DB::rollBack();

            // Kirim respons error
            return response([
                'message' => 'Gagal menyimpan laporan.',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
