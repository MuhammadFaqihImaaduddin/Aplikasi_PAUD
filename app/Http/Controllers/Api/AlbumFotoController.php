<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ReportImage;
use App\Models\TagWajahSiswa;
// use App\Models\Siswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

class AlbumFotoController extends Controller
{
    // --- KONSTANTA UNTUK MENGHILANGKAN DUPLIKASI STRING ---
    private const WAJAH_BARU = 'Wajah Baru ';
    private const DIR_STORAGE = 'storage/';
    private const DIR_STORAGE_SLASH = '/storage/';
    // -----------------------------------------------------

    public function show($id)
    {
        if (str_starts_with($id, 'c_')) {
            $tempName = substr($id, 2);
            $tags = TagWajahSiswa::where('temp_cluster_name', $tempName)->get();
        } else {
            $tags = TagWajahSiswa::where('siswa_id', $id)->get();
        }

        $gambarIds = $tags->pluck('gambar_laporan_id')->unique();

        $fotos = ReportImage::whereIn('id', $gambarIds)
            ->with(['laporan', 'tags.kategori', 'tagwajah.siswa'])
            ->latest()
            ->get()
            ->map(function ($foto) {
                // --- A. AMBIL HASIL AI YOLO (BENDA) ---
                $objekData = $foto->tags->map(function ($tag) {
                    return [
                        'tipe' => 'objek',
                        'kategori_id' => $tag->kategori_objek_id,
                        'skor' => $tag->skor_keyakinan,
                        'kategori' => $tag->kategori,
                        'koordinat' => is_string($tag->json_koordinat) ? json_decode($tag->json_koordinat) : $tag->json_koordinat,
                    ];
                })->toArray();

                // --- B. AMBIL HASIL AI FACENET (WAJAH) ---
                $wajahData = [];
                if ($foto->relationLoaded('tagwajah')) {
                    $wajahData = $foto->tagwajah->map(function ($wajah) {
                        return [
                            'tipe' => 'wajah',
                            'skor' => $wajah->skor_keyakinan,
                            'koordinat' => is_string($wajah->json_koordinat) ? json_decode($wajah->json_koordinat) : $wajah->json_koordinat,
                            'kategori' => [
                                'nama_kategori' => $wajah->siswa_id
                                    ? ($wajah->siswa->nama_siswa ?? 'Siswa')
                                    : self::WAJAH_BARU . substr($wajah->temp_cluster_name, 0, 4)
                            ]
                        ];
                    })->toArray();
                }

                $aiBoxesMerged = array_merge($objekData, $wajahData);

                return [
                    'id' => $foto->id,
                    'url' => asset(self::DIR_STORAGE . $foto->file_path),
                    'thumbnail' => asset(self::DIR_STORAGE . $foto->file_path),
                    'laporanTitle' => $foto->laporan ? ($foto->laporan->jenis_laporan ?? 'Laporan Kegiatan') : 'Foto Lepas',
                    'date' => $foto->created_at->format('d M Y'),
                    'aiBoxes' => $aiBoxesMerged
                ];
            });

        return response()->json($fotos);
    }

    /**
     * Mengambil semua foto untuk Tab "Galeri Utama" beserta data AI YOLO
     */
    public function getGaleri(Request $request)
    {
        $query = ReportImage::with(['laporan', 'tags.kategori', 'tagwajah.siswa'])->latest();

        $fotos = $query->get()->map(function ($foto) {

            // --- A. AMBIL HASIL AI YOLO (BENDA) ---
            $objekData = $foto->tags->map(function ($tag) {
                return [
                    'tipe' => 'objek',
                    'kategori_id' => $tag->kategori_objek_id,
                    'skor' => $tag->skor_keyakinan,
                    'kategori' => $tag->kategori,
                    'koordinat' => is_string($tag->json_koordinat) ? json_decode($tag->json_koordinat) : $tag->json_koordinat,
                ];
            })->toArray();

            // --- B. AMBIL HASIL AI FACENET (WAJAH) ---
            $wajahData = [];
            if ($foto->relationLoaded('tagwajah')) {
                $wajahData = $foto->tagwajah->map(function ($wajah) {
                    return [
                        'tipe' => 'wajah',
                        'skor' => $wajah->skor_keyakinan,
                        'koordinat' => is_string($wajah->json_koordinat) ? json_decode($wajah->json_koordinat) : $wajah->json_koordinat,
                        'kategori' => [
                            'nama_kategori' => $wajah->siswa_id
                                ? ($wajah->siswa->nama_siswa ?? 'Siswa')
                                : self::WAJAH_BARU . substr($wajah->temp_cluster_name, 0, 4) // <-- Gunakan konstanta
                        ]
                    ];
                })->toArray();
            }

            // --- C. GABUNGKAN SEMUA DETEKSI ---
            $aiBoxesMerged = array_merge($objekData, $wajahData);

            return [
                'id' => $foto->id,
                'url' => asset(self::DIR_STORAGE . $foto->file_path), // <-- Gunakan konstanta
                'thumbnail' => asset(self::DIR_STORAGE . $foto->file_path), // <-- Gunakan konstanta
                'laporanTitle' => $foto->laporan ? ($foto->laporan->jenis_laporan ?? 'Laporan Kegiatan') : 'Foto Lepas (Tanpa Laporan)',
                'date' => $foto->created_at->format('d M Y'),
                'aiBoxes' => $aiBoxesMerged
            ];
        });

        return response()->json($fotos);
    }

    /**
     * Mengambil daftar Album (Grouping)
     */
    public function getAlbumAI()
    {
        // 1. Ambil album yang SUDAH dikenali
        $assignedAlbums = TagWajahSiswa::whereNotNull('siswa_id')
            ->with('siswa')
            ->select('siswa_id')
            ->distinct()
            ->get()
            ->map(function ($tag) {
                $photoCount = TagWajahSiswa::where('siswa_id', $tag->siswa_id)->count();
                $cover = TagWajahSiswa::where('siswa_id', $tag->siswa_id)->first();

                return [
                    'id' => $tag->siswa_id,
                    'name' => $tag->siswa->nama_siswa ?? 'Siswa Tidak Diketahui',
                    'siswa_id' => $tag->siswa_id,
                    'photoCount' => $photoCount,
                    'coverUrl' => $cover ? asset(self::DIR_STORAGE . $cover->gambarLaporan->file_path) : null, // <-- Gunakan konstanta
                ];
            })->toArray();

        // 2. Ambil album yang BELUM dikenali
        $unassignedAlbums = TagWajahSiswa::whereNull('siswa_id')
            ->whereNotNull('temp_cluster_name')
            ->select('temp_cluster_name')
            ->distinct()
            ->get()
            ->map(function ($tag) {
                $photoCount = TagWajahSiswa::where('temp_cluster_name', $tag->temp_cluster_name)->count();
                $cover = TagWajahSiswa::where('temp_cluster_name', $tag->temp_cluster_name)->first();

                return [
                    'id' => 'c_' . $tag->temp_cluster_name,
                    'name' => self::WAJAH_BARU . substr($tag->temp_cluster_name, 0, 4), // <-- Gunakan konstanta
                    'siswa_id' => null,
                    'photoCount' => $photoCount,
                    'coverUrl' => $cover ? asset(self::DIR_STORAGE . $cover->gambarLaporan->file_path) : null, // <-- Gunakan konstanta
                ];
            })->toArray();

        // 3. Gabungkan
        $allAlbums = array_merge($unassignedAlbums, $assignedAlbums);

        return response()->json($allAlbums);
    }

    public function assignSiswaToCluster(Request $request)
    {
        $request->validate([
            'temp_cluster_name' => 'required|string',
            'siswa_id' => 'required|exists:siswa,id'
        ]);

        TagWajahSiswa::where('temp_cluster_name', $request->temp_cluster_name)
            ->whereNull('siswa_id')
            ->update([
                'siswa_id' => $request->siswa_id,
            ]);

        return response()->json(['message' => 'Wajah berhasil dikaitkan ke siswa!']);
    }

    // --- REFAKTOR FUNGSI SCAN FACES (MENGURANGI COGNITIVE COMPLEXITY) ---

    public function scanFaces()
    {
        try {
            $fotos = ReportImage::doesntHave('tagwajah')->get();
            $scanCount = 0;
            $newFacesFound = 0;

            // Loop utama lebih bersih, detail dilempar ke fungsi pembantu
            foreach ($fotos as $foto) {
                $facesDetected = $this->processSinglePhoto($foto);

                // Jika processSinglePhoto mengembalikan angka (bukan false), tambahkan ke counter
                if ($facesDetected !== false) {
                    $scanCount++;
                    $newFacesFound += $facesDetected;
                }
            }

            return response()->json([
                'status' => 'success',
                'message' => "Scan selesai! Memindai $scanCount foto dan menemukan $newFacesFound wajah."
            ]);

        } catch (\Exception $e) {
            return response()->json(['status' => 'error', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Memproses satu foto: mengecek file fisik dan menembak API.
     * Return: false jika gagal/skip, atau (int) jumlah wajah jika berhasil.
     */
    private function processSinglePhoto($foto)
    {
        $filePath = storage_path('app/public/' . str_replace(self::DIR_STORAGE_SLASH, '', $foto->file_path));

        // Early return jika file tidak ada
        if (!file_exists($filePath)) {
            return false;
        }

        $response = Http::attach(
            'foto',
            file_get_contents($filePath),
            basename($filePath)
        )->post('http://127.0.0.1:5000/api/wajah');

        // Early return jika API gagal
        if (!$response->successful()) {
            return false;
        }

        $result = $response->json();

        // Jika ada wajah terdeteksi, simpan ke database
        if (isset($result['faces']) && count($result['faces']) > 0) {
            return $this->saveDetectedFaces($result['faces'], $foto->id);
        }

        return 0; // Berhasil di-scan, tapi tidak ada wajah
    }

    /**
     * Menyimpan data wajah hasil deteksi ke database.
     * Return: (int) jumlah wajah yang disimpan.
     */
    private function saveDetectedFaces(array $faces, $fotoId)
    {
        $savedCount = 0;
        foreach ($faces as $face) {
            $siswa = DB::table('siswa')->where('nama_siswa', $face['name'])->first();

            $tempClusterName = ($face['name'] === "Tidak Dikenal")
                ? substr(md5(uniqid()), 0, 4) // <-- Gunakan konstanta
                : $face['name'];

            TagWajahSiswa::create([
                'gambar_laporan_id' => $fotoId,
                'siswa_id' => $siswa ? $siswa->id : null,
                'temp_cluster_name' => !$siswa ? $tempClusterName : null,
                'json_koordinat' => json_encode($face['koordinat']),
                'skor_keyakinan' => $face['percentage']
            ]);
            $savedCount++;
        }
        return $savedCount;
    }

    // ------------------------------------------------------------------

    public function destroy($id)
    {
        if (str_starts_with($id, 'c_')) {
            $tempCluster = substr($id, 2);
            TagWajahSiswa::where('temp_cluster_name', $tempCluster)->delete();
        } else {
            TagWajahSiswa::where('siswa_id', $id)->delete();
        }

        return response()->json(['message' => 'Tag wajah berhasil dihapus']);
    }

    public function bulkDelete(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
        ]);

        $tempClusters = [];
        $siswaIds = [];

        foreach ($request->ids as $id) {
            if (str_starts_with($id, 'c_')) {
                $tempClusters[] = substr($id, 2);
            } else {
                $siswaIds[] = $id;
            }
        }

        if (!empty($tempClusters)) {
            TagWajahSiswa::whereIn('temp_cluster_name', $tempClusters)->delete();
        }

        if (!empty($siswaIds)) {
            TagWajahSiswa::whereIn('siswa_id', $siswaIds)->delete();
        }

        return response()->json(['message' => 'Album massal berhasil dibersihkan']);
    }
}
