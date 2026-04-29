<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Siswa;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule; // Diperlukan untuk validasi 'unique' saat update

class SiswaController extends Controller
{
    /**
     * Menampilkan daftar semua siswa.
     */
    public function index(): Response
    {
        // Tampilkan siswa, muat juga data kelas terkait
        $siswa = Siswa::with('kelas')->get();
        return response($siswa, 200);
    }

    private const MSG_NOT_FOUND = 'Siswa tidak ditemukan.';

    /**
     * Menyimpan data siswa baru.
     */
    public function store(Request $request): Response
    {
        $validator = Validator::make($request->all(), [
            'nama_siswa' => 'required|string|max:255',
            'nama_panggilan' => 'nullable|string|max:255',
            'nis' => 'nullable|string|max:100|unique:siswa',
            'tempat_lahir' => 'nullable|string|max:255',
            'tanggal_lahir' => 'nullable|date',
            'jenis_kelamin' => 'nullable|string|max:50',
            'agama' => 'nullable|string|max:50',
            'alamat' => 'nullable|string',
            'nama_ayah' => 'nullable|string|max:255',
            'nama_ibu' => 'nullable|string|max:255',
            'nama_wali' => 'nullable|string|max:255',
            'pekerjaan_ayah' => 'nullable|string|max:255',
            'pekerjaan_ibu' => 'nullable|string|max:255',
            'pekerjaan_wali' => 'nullable|string|max:255',
            'agama_ayah' => 'nullable|string|max:50',
            'agama_ibu' => 'nullable|string|max:50',
            'agama_wali' => 'nullable|string|max:50',
            'tanggal_masuk' => 'nullable|date',
            'kelas_id' => 'nullable|exists:kelas,id'
        ]);

        if ($validator->fails()) {
            return response(['errors' => $validator->errors()], 422);
        }

        // Ambil hanya data yang tervalidasi (tanpa 'class_id')
        $data = $validator->validated();

        $siswa = Siswa::create($data);

        return response($siswa, 201);
    }

    /**
     * Menampilkan detail satu siswa.
     */
    public function show(string $id): Response
    {
        $siswa = Siswa::with('kelas')->find($id);
        if (!$siswa) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }
        return response($siswa, 200);
    }

    /**
     * Memperbarui data siswa yang ada.
     */
    public function update(Request $request, string $id): Response
    {
        $siswa = Siswa::find($id);
        if (!$siswa) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

    $validator = Validator::make($request->all(), [
        'nama_siswa' => 'required|string|max:255',
        'nama_panggilan' => 'nullable|string|max:255',
        'nis' => ['nullable', 'string', 'max:100', Rule::unique('siswa')->ignore($id)],
        'tempat_lahir' => 'nullable|string|max:255',
        'tanggal_lahir' => 'nullable|date',
        'jenis_kelamin' => 'nullable|string|max:50',
        'agama' => 'nullable|string|max:50',
        'alamat' => 'nullable|string',
        'nama_ayah' => 'nullable|string|max:255',
        'nama_ibu' => 'nullable|string|max:255',
        'nama_wali' => 'nullable|string|max:255',
        'pekerjaan_ayah' => 'nullable|string|max:255',
        'pekerjaan_ibu' => 'nullable|string|max:255',
        'pekerjaan_wali' => 'nullable|string|max:255',
        'agama_ayah' => 'nullable|string|max:50',
        'agama_ibu' => 'nullable|string|max:50',
        'agama_wali' => 'nullable|string|max:50',
        'tanggal_masuk' => 'nullable|date',
        'kelas_id' => 'nullable|exists:kelas,id'
    ]);
        if ($validator->fails()) {
            return response(['errors' => $validator->errors()], 422);
        }

        $data = $validator->validated();

        // Catatan: Anda mengirim FormData dari React, yang mungkin
        // membuat 'axios.post' diperlukan, bukan 'axios.put'.
        // Logika di App.js Anda (menggunakan POST untuk update) sudah benar.
        // Di sini kita hanya perlu 'update'.

        $siswa->update($data);
        return response($siswa, 200);
    }

    /**
     * Menghapus data siswa.
     */
    public function destroy(string $id): Response
    {
        $siswa = Siswa::find($id);
        if (!$siswa) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        $siswa->delete();
        return response(['message' => 'Siswa berhasil dihapus.'], 200);
    }
}
