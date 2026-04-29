<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ElemenSilabus; // Import model
use Illuminate\Http\Request;
use Illuminate\Http\Response;




class SilabusController extends Controller
{
    public function index(): Response
    {
        // Kode Anda ini sudah benar
        $silabus = ElemenSilabus::with('tujuan_pembelajaran')->get();
        return response($silabus, 200);
    }

    private const MSG_NOT_FOUND = 'Elemen tidak ditemukan.';

    /**
     * Menyimpan Elemen Silabus baru.
     */
    public function store(Request $request): Response
    {
        $request->validate([
            'nama_elemen' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
        ]);

        $elemen = ElemenSilabus::create($request->all());

        // Kembalikan elemen baru (termasuk relasi kosong)
        return response($elemen->load('tujuan_pembelajaran'), 201);
    }

    /**
     * Menampilkan satu Elemen Silabus.
     */
    public function show(string $id): Response
    {
        $elemen = ElemenSilabus::with('tujuan_pembelajaran')->find($id);
        if (!$elemen) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }
        return response($elemen, 200);
    }

    /**
     * Memperbarui Elemen Silabus.
     */
    public function update(Request $request, string $id): Response
    {
        $elemen = ElemenSilabus::find($id);
        if (!$elemen) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        $request->validate([
            'nama_elemen' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
        ]);

        $elemen->update($request->all());

        return response($elemen->load('tujuan_pembelajaran'), 200);
    }

    /**
     * Menghapus Elemen Silabus.
     * (Relasi di tabel tujuan_pembelajaran akan terhapus otomatis
     * karena kita memakai onDelete('cascade') di migrasi).
     */
    public function destroy(string $id): Response
    {
        $elemen = ElemenSilabus::find($id);
        if (!$elemen) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        $elemen->delete();
        return response(['message' => 'Elemen berhasil dihapus.'], 200);
    }
}
