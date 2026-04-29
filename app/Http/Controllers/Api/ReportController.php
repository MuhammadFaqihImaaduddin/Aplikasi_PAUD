<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Response;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\Report;
use App\Models\AnecdotalReport;
use App\Models\ArtworkReport;
use App\Models\ChecklistRating;
use App\Models\ReportImage;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException; // <-- Import untuk menangani error validasi
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

class ReportController extends Controller
{
    /**
     * Menampilkan daftar semua laporan dengan data relasi terkait.
     */
/**
     * Menampilkan daftar laporan (sekarang dengan filter).
     */

/**
     * Menampilkan daftar laporan (sekarang dengan filter hak akses Guru vs Admin).
     */
    public function index(Request $request): Response
    {
        // Mulai query
        $query = Report::query();

        // 1. Muat relasi (agar data siswa & guru ikut terkirim)
        $query->with([
            'student',
            'user',
            'kelas',
            'anecdotalReport',
            'artworkReport',
            'checklistRatings',
            'images.tags.kategori'
        ]);

        // =========================================================
        // LOGIKA SATPAM (FILTER HAK AKSES) DIMULAI
        // =========================================================
        $user = $request->user(); // Cek KTP siapa yang sedang request data ini

        // Pastikan user ada, dan cek apakah dia admin atau bukan.
        // PENTING: Ganti kata 'role' di bawah ini jika di databasemu namanya 'level' atau lainnya.
        if ($user && $user->role !== 'admin') {
            // Jika bukan admin (berarti dia guru), kunci datanya HANYA untuk user_id miliknya
            $query->where('user_id', $user->id);
        }
        // =========================================================

        // 2. Terapkan Filter Tipe/Jenis
        if ($request->has('jenis') && $request->jenis != '') {
            $query->where('jenis_laporan', $request->jenis);
        }

        // 3. Terapkan Filter Tanggal
        if ($request->has('tanggal') && $request->tanggal != '') {
            $query->whereDate('tanggal_laporan', $request->tanggal);
        }

        // 4. Terapkan Filter Guru (Hanya berguna untuk Admin yang mau memfilter nama guru tertentu)
        if ($request->has('guruId') && $request->guruId != '') {
            $query->where('user_id', $request->guruId);
        }

        // 5. Terapkan Filter Pencarian (Search)
        if ($request->has('search') && $request->search != '') {
            $search = $request->search;
            // Cari berdasarkan nama siswa
            $query->whereHas('siswa', function ($q) use ($search) {
                $q->where('nama_siswa', 'like', '%' . $search . '%');
            });
        }

        // 6. Urutkan berdasarkan yang terbaru
        $query->orderBy('tanggal_laporan', 'desc');

        // 7. Ambil data
        $reports = $query->get();

        return response($reports, 200);
    }

    /**
     * Menyimpan data laporan baru.
     */
    public function store(Request $request)
    {
        try {
            // Validasi data utama dan data spesifik (tambahkan 'nullable' jika opsional)
            $validatedData = $request->validate([
                'siswa_id' => 'required|exists:siswa,id',
                'kelas_id' => 'required|exists:kelas,id',
                'user_id' => 'required|exists:users,id',
                'jenis_laporan' => 'required|in:checklist,anecdotal,artwork',
                'tanggal_laporan' => 'required|date',
                // Validasi tambahan (sesuaikan aturan jika perlu)
                'deskripsi_peristiwa' => 'required_if:jenis_laporan,anecdotal|nullable|string',
                'capaian_perkembangan' => 'required_if:jenis_laporan,anecdotal|required_if:jenis_laporan,artwork|nullable|string',
                'judul_karya' => 'required_if:jenis_laporan,artwork|nullable|string',
                'deskripsi_karya' => 'required_if:jenis_laporan,artwork|nullable|string',
                'checklist_results' => 'required_if:jenis_laporan,checklist|nullable|json',
                'notes' => 'nullable|string',
                'images.*' => 'nullable|image|max:2048' // Validasi untuk setiap file gambar
            ]);

            // Buat laporan utama
            $report = Report::create($validatedData);

            // Simpan detail berdasarkan tipe (sudah benar)
            $this->saveReportDetails($request, $report);

            // Simpan gambar (sudah benar)
            $this->saveReportImages($request, $report);

            // Muat kembali relasi untuk response
            $newReport = $report->load(['student', 'user', 'anecdotalReport', 'artworkReport', 'checklistRatings', 'images']);
            return response()->json(['message' => 'Laporan berhasil disimpan.', 'report' => $newReport], 201);

        } catch (ValidationException $e) {
             // Tangkap error validasi secara spesifik
             Log::error('Gagal validasi laporan: ' . $e->getMessage(), $e->errors());
             return response()->json(['message' => 'Data tidak valid.', 'errors' => $e->errors()], 422); // Kirim status 422
        } catch (\Exception $e) {
            Log::error('Gagal menyimpan laporan: ' . $e->getMessage() . ' Trace: ' . $e->getTraceAsString());
            return response()->json(['message' => 'Terjadi kesalahan pada server saat menyimpan laporan.'], 500);
        }
    }

    /**
     * Menampilkan satu laporan spesifik (sudah benar).
     */
    public function show(Report $report)
    {
        return response($report->load(['student', 'user', 'anecdotalReport', 'artworkReport', 'checklistRatings', 'images.tags.kategori']), 200);
    }

    /**
     * Memperbarui laporan yang ada.
     */
    public function update(Request $request, Report $report)
    {
         try {
            // Validasi data utama (sama seperti store, tapi ID unik bisa diabaikan jika ada)
            $validatedData = $request->validate([
                'siswa_id' => 'required|exists:siswa,id',
                'kelas_id' => 'required|exists:kelas,id',
                'user_id' => 'required|exists:users,id',
                'jenis_laporan' => 'required|in:checklist,anecdotal,artwork',
                'tanggal_laporan' => 'required|date',
                // Validasi tambahan
                'deskripsi_peristiwa' => 'required_if:jenis_laporan,anecdotal|nullable|string',
                'capaian_perkembangan' => 'required_if:jenis_laporan,anecdotal|required_if:jenis_laporan,artwork|nullable|string',
                'judul_karya' => 'required_if:jenis_laporan,artwork|nullable|string',
                'deskripsi_karya' => 'required_if:jenis_laporan,artwork|nullable|string',
                'checklist_results' => 'required_if:jenis_laporan,checklist|nullable|json',
                'notes' => 'nullable|string',
                'images.*' => 'nullable|image|max:2048'
            ]);

            // Update laporan utama
            $report->update($validatedData);

            // --- Logika Update Detail yang Diperbaiki ---
            // Hapus detail lama SEBELUM menyimpan yang baru
            if ($report->anecdotalReport) {
                $report->anecdotalReport->delete();
            }
            if ($report->artworkReport) {
                $report->artworkReport->delete();
            }
            $report->checklistRatings()->delete(); // Hapus semua rating ceklis lama

            // Simpan detail baru (gunakan fungsi helper yang sama dengan store)
            $this->saveReportDetails($request, $report);

            // Hapus gambar lama (jika perlu, bisa ditambahkan logika memilih gambar mana yg dihapus)
            // $report->images()->delete(); // Hati-hati, ini hapus semua record gambar
            // Storage::delete(...); // Hapus file fisiknya

            // Simpan gambar baru
            $this->saveReportImages($request, $report);

            // Muat kembali relasi untuk response
            $updatedReport = $report->load(['student', 'user', 'anecdotalReport', 'artworkReport', 'checklistRatings', 'images']);
            return response()->json(['message' => 'Laporan berhasil diperbarui.', 'report' => $updatedReport], 200);

         } catch (ValidationException $e) {
             Log::error('Gagal validasi update laporan: ' . $e->getMessage(), $e->errors());
             return response()->json(['message' => 'Data tidak valid.', 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            Log::error('Gagal memperbarui laporan: ' . $e->getMessage() . ' Trace: ' . $e->getTraceAsString());
            return response()->json(['message' => 'Terjadi kesalahan pada server saat memperbarui laporan.'], 500);
        }
    }

    /**
     * Menghapus laporan (sudah benar).
     */
    public function destroy(Report $report)
    {
        try {
            // Hapus gambar dari storage
            foreach($report->images as $image) {
                // Konversi URL ke path storage
                $path = str_replace(Storage::url(''), 'public/', $image->file_path);
                Storage::delete($path);
            }
            // Hapus laporan (relasi akan terhapus otomatis jika onDelete('cascade') diatur di migration)
            $report->delete();
            return response()->json(['message' => 'Laporan berhasil dihapus.'], 200);
        } catch (\Exception $e) {
             Log::error('Gagal menghapus laporan: ' . $e->getMessage());
            return response()->json(['message' => 'Terjadi kesalahan saat menghapus laporan.'], 500);
        }
    }

    // --- Fungsi Helper untuk Menyimpan Detail & Gambar ---

    /**
     * Menyimpan detail laporan berdasarkan tipe.
     */
    /**
     * Menyimpan detail laporan berdasarkan tipe.
     */
    private function saveReportDetails(Request $request, Report $report)
    {
        if ($request->jenis_laporan === 'anecdotal') {
            AnecdotalReport::create([
                'laporan_id' => $report->id,
                'deskripsi_peristiwa' => $request->deskripsi_peristiwa,
                'capaian_perkembangan' => $request->capaian_perkembangan,
            ]);
            return; // Hentikan fungsi di sini jika sudah selesai
        }

        if ($request->jenis_laporan === 'artwork' && class_exists(ArtworkReport::class)) {
            ArtworkReport::create([
                'laporan_id' => $report->id,
                'judul_karya' => $request->judul_karya,
                'deskripsi_karya' => $request->deskripsi_karya,
                'capaian_perkembangan' => $request->capaian_perkembangan,
            ]);
            return; // Hentikan fungsi di sini jika sudah selesai
        }

        if ($request->jenis_laporan === 'checklist') {
            // Pindahkan logika checklist yang panjang ke fungsi terpisah di bawah
            $this->processChecklistDetail($request, $report);
        }
    }

    /**
     * Fungsi khusus untuk memproses detail laporan berjenis checklist.
     * Ini dipisahkan agar fungsi utama tidak terlalu rumit (Mengurangi Cognitive Complexity).
     */
    private function processChecklistDetail(Request $request, Report $report)
    {
        $checklistResults = json_decode($request->checklist_results, true);

        // Jika data bukan array atau class tidak ada, hentikan proses (Early return)
        if (!is_array($checklistResults) || !class_exists(ChecklistRating::class)) {
            return;
        }

        foreach ($checklistResults as $indicatorId => $isChecked) {
            if ($isChecked) {
                ChecklistRating::create([
                    'laporan_id' => $report->id,
                    'tujuan_pembelajaran_id' => $indicatorId,
                    'penilaian' => true,
                ]);
            }
        }

        // Simpan notes jika ada
        if ($request->filled('notes')) {
            $report->update(['notes' => $request->notes]);
        }
    }

    /**
     * Menyimpan gambar laporan secara lokal dan memicu proses deteksi AI.
     */
    private function saveReportImages(Request $request, Report $report)
    {
        Log::info('--- FUNGSI SAVE IMAGES DIPANGGIL UNTUK LAPORAN ID: ' . $report->id . ' ---');

        if (!$request->hasFile('images') || !class_exists(ReportImage::class)) {
            return; // Early return jika tidak ada gambar
        }

        Log::info('Bagus! Laravel menerima ' . count($request->file('images')) . ' file gambar.');

        foreach ($request->file('images') as $image) {
            // 1. Simpan foto ke folder storage Laravel dan Database
            $path = $image->store('public/reports');
            $reportImage = ReportImage::create([
                'laporan_id' => $report->id,
                'file_path' => Storage::url($path),
            ]);

            // 2. Panggil fungsi terpisah untuk mengirim ke AI
            $this->processAiDetection($image, $reportImage);
        }
    }

    /**
     * Mengirim gambar ke server AI Python (YOLO) dan memproses responsnya.
     */
    private function processAiDetection($image, ReportImage $reportImage)
    {
        try {
            Log::info('Mencoba mengirim foto ke AI YOLO...');

            $response = Http::attach(
                'foto',
                file_get_contents($image->getRealPath()),
                $image->getClientOriginalName()
            )->post('http://127.0.0.1:5000/api/deteksi');

            Log::info('Balasan dari AI YOLO: ' . $response->body());

            if ($response->successful()) {
                $aiResult = $response->json();

                // Jika sukses dan ada wajah/objek yang terdeteksi
                if (isset($aiResult['status']) && $aiResult['status'] === 'success' && $aiResult['jumlah_wajah'] > 0) {
                    $this->saveAiDetectionResults($aiResult['data'], $reportImage->id);
                }
            }
        } catch (\Exception $e) {
            Log::error('AI Deteksi YOLO Gagal: ' . $e->getMessage());
        }
    }

    /**
     * Menyimpan hasil koordinat dan kategori objek dari AI ke Database.
     */
    private function saveAiDetectionResults(array $detectedObjects, int $reportImageId)
    {
        foreach ($detectedObjects as $objek) {
            // --- LOGIKA PINTAR MENCARI/MEMBUAT ID KATEGORI ---
            $kategori = DB::table('kategori_objek')
                        ->where('nama_kategori', $objek['nama_objek_asli'])
                        ->first();

            // Gunakan ID yang ada, atau buat baru jika belum ada
            $kategoriId = $kategori ? $kategori->id : DB::table('kategori_objek')->insertGetId([
                'nama_kategori' => $objek['nama_objek_asli'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            // Simpan tag objek ke database
            DB::table('tag_objek_gambar')->insert([
                'gambar_laporan_id' => $reportImageId,
                'kategori_objek_id' => $kategoriId,
                'json_koordinat'    => json_encode($objek['koordinat']),
                'skor_keyakinan'    => $objek['confidence'],
                'created_at'        => now(),
                'updated_at'        => now(),
            ]);
        }
    }
}

