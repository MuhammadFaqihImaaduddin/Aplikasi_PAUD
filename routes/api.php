<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// --- Impor semua Controller data Anda ---
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\KelasController;
use App\Http\Controllers\Api\SiswaController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\SilabusController;
use App\Http\Controllers\Api\TujuanPembelajaranController;
use App\Http\Controllers\Api\AnecdotalReportController;
use App\Http\Controllers\Api\ArtworkReportController;
use App\Http\Controllers\Api\ChecklistReportController;
use App\Http\Controllers\Api\AlbumFotoController;

// Grup ini memproteksi SEMUA rute API Anda
Route::middleware('auth:sanctum')->group(function () {

    // Rute /api/user bawaan Breeze
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // --- TAMBAHKAN SEMUA RUTE LAMA ANDA DI SINI ---

    // Rute Dashboard Khusus
    Route::get('/dashboard/penilaian', [DashboardController::class, 'getPenilaianData']);
    Route::get('/dashboard/stats', [DashboardController::class, 'getStats']);

    // Rute CRUD Standar
    Route::apiResource('kelas', KelasController::class);
    Route::apiResource('siswa', SiswaController::class);
    Route::apiResource('users', UserController::class);
    Route::apiResource('reports', ReportController::class);
    Route::apiResource('silabus', SilabusController::class);
    Route::apiResource('tujuan-pembelajaran', TujuanPembelajaranController::class);


    // Route untuk Elemen
    Route::post('/silabus/elemen', [SilabusController::class, 'storeElemen']);
    Route::delete('/silabus/elemen/{id}', [SilabusController::class, 'destroyElemen']);

    // Route untuk Tujuan
    Route::post('/silabus/tujuan', [SilabusController::class, 'storeTujuan']);
    Route::delete('/silabus/tujuan/{id}', [SilabusController::class, 'destroyTujuan']);

    Route::post('/reports/anekdot', [AnecdotalReportController::class, 'store']);
    Route::post('/reports/karya', [ArtworkReportController::class, 'store']);
    Route::post('/reports/checklist', [ChecklistReportController::class, 'store']);

    // Rute Custom Rombel
    Route::post('kelas/assign-siswa', [KelasController::class, 'assignSiswa']);
    Route::post('kelas/bulk-unassign-siswa', [KelasController::class, 'bulkUnassignSiswa']);

    Route::get('/album-ai/{id}', [AlbumFotoController::class, 'show']);
    Route::get('/galeri', [AlbumFotoController::class, 'getGaleri']);
    Route::get('/album-ai', [AlbumFotoController::class, 'getAlbumAI']);
    Route::post('/album-ai/assign', [AlbumFotoController::class, 'assignSiswaToCluster']);
    Route::post('/album-ai/scan', [AlbumFotoController::class, 'scanFaces']);
    Route::delete('/album-ai/{id}', [AlbumFotoController::class, 'destroy']);
    Route::post('/album-ai/bulk-delete', [AlbumFotoController::class, 'bulkDelete']);
});


// Rute Auth (login, logout, dll) ada di file ini
// Biarkan ini di luar grup auth:sanctum
require __DIR__.'/auth.php';
