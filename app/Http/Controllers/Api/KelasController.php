<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kelas;
use App\Models\Siswa; // <-- Pastikan ini di-import
use Illuminate\Http\Request;
use Illuminate\Http\Response;
// use Illuminate\Support\Facades\Validator;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
// use Illuminate\Validation\Rule; // <-- TAMBAHKAN BARIS INI

class KelasController extends Controller
{
    /**
     * Menampilkan daftar semua kelas, dimuat dengan relasi guru dan siswa.
     */
    use AuthorizesRequests;

    private const MSG_NOT_FOUND = 'Kelas tidak ditemukan.';

    public function __construct()
    {
        // 'kelas' adalah nama parameter di apiResource
        // $this->authorizeResource(Kelas::class, 'kelas');
    }

    public function index(): Response
    {
        // Ganti 'user' menjadi 'guru' jika Anda mengubah nama relasi di Model
        $kelas = Kelas::with(['user', 'siswa'])
                ->orderBy('nama_kelas', 'asc')
                ->get();
        return response($kelas, 200);
    }

    /**
     * Menyimpan data kelas baru.
     */
    public function store(Request $request): Response
    {
        // Mengubah "" (string kosong) dari form menjadi null
        $input = $request->all();
        $input['user_id'] = $input['user_id'] === "" ? null : $input['user_id'];

        $request->validate([
            'nama_kelas' => 'required|string|max:255',
            'tingkat' => 'required|string|max:5',
            'user_id' => 'nullable|exists:user,id' // Pastikan tabel 'user'
        ]);

        $kelas = Kelas::create($input);

        // Muat relasi user (wali kelas) agar bisa langsung tampil di frontend
        return response($kelas->load('user'), 201);
    }

    /**
     * Menampilkan detail satu kelas.
     */
    public function show(string $id): Response
    {
        // Muat relasi juga saat menampilkan detail
        $kelas = Kelas::with(['user', 'siswa'])->find($id);
        if (!$kelas) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }
        return response($kelas, 200);
    }

    /**
     * Memperbarui data kelas yang ada.
     */
    public function update(Request $request, string $id): Response
    {
        $kelas = Kelas::find($id);
        if (!$kelas) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        // Mengubah "" (string kosong) dari form menjadi null
        $input = $request->all();
        $input['user_id'] = $input['user_id'] === "" ? null : $input['user_id'];

        $request->validate([
            'nama_kelas' => 'required|string|max:255',
            'tingkat' => 'required|string|max:5',
            'user_id' => 'nullable|exists:user,id' // Pastikan tabel 'user'
        ]);

        $kelas->update($input);

        // Muat relasi user (wali kelas) agar bisa langsung tampil di frontend
        return response($kelas->load('user'), 200);
    }

    /**
     * Menghapus data kelas.
     */
    public function destroy(string $id): Response
    {
        $kelas = Kelas::find($id);
        if (!$kelas) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        // Hapus relasi siswa (set 'kelas_id' siswa menjadi null)
        // Ini penting jika Anda tidak punya onDelete('set null') di migrasi siswa
        $kelas->siswa()->update(['kelas_id' => null]);

        $kelas->delete();
        return response(['message' => 'Kelas berhasil dihapus.'], 200);
    }

    // --- INI FUNGSI YANG HILANG ---
    /**
     * Menugaskan sekumpulan siswa ke satu kelas.
     * Ini adalah method yang dipanggil oleh POST /api/kelas/assign-siswa
     */
    public function assignSiswa(Request $request): Response
    {
        $request->validate([
            'kelas_id' => 'required|exists:kelas,id',
            'siswa_ids' => 'required|array',
            'siswa_ids.*' => 'exists:siswa,id' // Pastikan semua ID siswa ada
        ]);

        try {
            // Update semua siswa yang ID-nya ada di array
            // Set 'kelas_id' mereka ke 'kelas_id' yang baru
            Siswa::whereIn('id', $request->siswa_ids)
                 ->update(['kelas_id' => $request->kelas_id]);

            // Ambil data kelas yang baru diupdate, lengkap dengan siswanya
            $updatedKelas = Kelas::with('siswa')->find($request->kelas_id);

            return response($updatedKelas, 200);

        } catch (\Exception $e) {
            // Tangkap jika ada error database
            return response(['message' => 'Gagal memperbarui data siswa.', 'error' => $e->getMessage()], 500);
        }
    }

    public function bulkUnassignSiswa(Request $request): Response
    {
        $request->validate([
            // Validasi bahwa ini adalah array
            'siswa_ids' => 'required|array',
            // Validasi setiap item di dalam array
            'siswa_ids.*' => 'exists:siswa,id'
        ]);

        // Set 'kelas_id' menjadi null untuk semua siswa dalam array
        Siswa::whereIn('id', $request->siswa_ids)
            ->update(['kelas_id' => null]);

        return response(['message' => 'Siswa berhasil dikeluarkan dari kelas.'], 200);
    }
}

