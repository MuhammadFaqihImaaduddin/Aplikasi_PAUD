<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

use App\Models\Siswa;
use App\Models\Kelas;
use App\Models\Report;
use Carbon\Carbon;

class DashboardController extends Controller
{
    // ========================================================
    // 1. FUNGSI UNTUK ADMIN (Yang tadi kita buat)
    // ========================================================
    public function getStats(Request $request)
    {
        try {
            $totalSiswa = Siswa::count();
            $totalKelas = Kelas::count();
            $laporanBulanIni = Report::whereMonth('tanggal_laporan', Carbon::now()->month)
                                     ->whereYear('tanggal_laporan', Carbon::now()->year)
                                     ->count();

            return response()->json([
                'totalSiswa' => $totalSiswa,
                'laporanBulanIni' => $laporanBulanIni,
                'totalKelas' => $totalKelas
            ], 200);

        } catch (\Exception $e) {
            Log::error('Error di Dashboard Stats: ' . $e->getMessage());
            return response()->json(['message' => 'Terjadi kesalahan pada server.'], 500);
        }
    }


    // ========================================================
    // 2. FUNGSI UNTUK GURU (Sudah Difilter Berdasarkan Kelas)
    // ========================================================
    public function getPenilaianData(Request $request)
    {
        try {
            // 1. Siapa guru yang sedang login?
            $user = $request->user();

            // 2. Cari kelas di mana guru ini menjadi wali kelas.
            // CATATAN PENTING: Sesuaikan 'user_id' dengan nama kolom di tabel 'kelas' kamu.
            // (Kadang namanya 'guru_id' atau 'wali_kelas_id')
            $kelas = Kelas::where('user_id', $user->id)->first();

            // Jika guru ini belum punya kelas, tampilkan data kosong
            if (!$kelas) {
                return response()->json([
                    'kelas_id' => null,
                    'nama_kelas' => 'Belum ada kelas',
                    'target_laporan_mingguan' => 3,
                    'belum_selesai' => [],
                    'sudah_selesai' => [],
                    'total_siswa' => 0
                ], 200);
            }

            // 3. Ambil HANYA siswa yang berada di kelas guru tersebut
            $siswas = Siswa::where('kelas_id', $kelas->id)->get();
            $namaKelas = $kelas->nama_kelas;
            $kelasId = $kelas->id;

            $startOfWeek = Carbon::now()->startOfWeek();
            $endOfWeek = Carbon::now()->endOfWeek();
            $targetLaporan = 3;

            $belumSelesai = [];
            $sudahSelesai = [];

            foreach ($siswas as $siswa) {
                // Hitung laporan khusus untuk siswa di kelas ini
                $jumlahLaporan = Report::where('siswa_id', $siswa->id)
                    ->where('user_id', $user->id)
                    ->whereBetween('tanggal_laporan', [$startOfWeek, $endOfWeek])
                    ->count();

                $siswaData = [
                    'id' => $siswa->id,
                    'nama_siswa' => $siswa->nama_siswa ?? 'Tanpa Nama',
                    'reports_count' => $jumlahLaporan
                ];

                if ($jumlahLaporan >= $targetLaporan) {
                    $sudahSelesai[] = $siswaData;
                } else {
                    $belumSelesai[] = $siswaData;
                }
            }

            return response()->json([
                'kelas_id' => $kelasId,
                'nama_kelas' => $namaKelas,
                'target_laporan_mingguan' => $targetLaporan,
                'belum_selesai' => $belumSelesai,
                'sudah_selesai' => $sudahSelesai,
                'total_siswa' => count($siswas)
            ], 200);

        } catch (\Exception $e) {
            Log::error('Error getPenilaianData: ' . $e->getMessage());
            return response()->json(['message' => 'Terjadi kesalahan sistem', 'error' => $e->getMessage()], 500);
        }
    }
}
