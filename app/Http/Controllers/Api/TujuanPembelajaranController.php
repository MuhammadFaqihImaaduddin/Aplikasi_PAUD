<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\TujuanPembelajaran;
use Illuminate\Http\Response;




class TujuanPembelajaranController extends Controller
{
    public function index(): Response
    {
        return response(TujuanPembelajaran::all(), 200);
    }

    private const MSG_NOT_FOUND = 'Tujuan tidak ditemukan.';

    /**
     * Menyimpan Tujuan Pembelajaran baru.
     */
    public function store(Request $request): Response
    {
        $request->validate([
            'elemen_silabus_id' => 'required|exists:elemen_silabus,id',
            'deskripsi' => 'required|string',
        ]);

        $tujuan = TujuanPembelajaran::create($request->all());

        return response($tujuan, 201);
    }

    /**
     * Menampilkan satu Tujuan Pembelajaran.
     */
    public function show(string $id): Response
    {
        $tujuan = TujuanPembelajaran::find($id);
        if (!$tujuan) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }
        return response($tujuan, 200);
    }

    /**
     * Memperbarui Tujuan Pembelajaran.
     */
    public function update(Request $request, string $id): Response
    {
        $tujuan = TujuanPembelajaran::find($id);
        if (!$tujuan) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        $request->validate([
            // elemen_silabus_id biasanya tidak diubah, tapi deskripsi bisa
            'deskripsi' => 'required|string',
        ]);

        $tujuan->update($request->all());
        return response($tujuan, 200);
    }

    /**
     * Menghapus Tujuan Pembelajaran.
     */
    public function destroy(string $id): Response
    {
        $tujuan = TujuanPembelajaran::find($id);
        if (!$tujuan) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        $tujuan->delete();
        return response(['message' => 'Tujuan berhasil dihapus.'], 200);
    }
}
