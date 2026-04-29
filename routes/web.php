<?php

use Illuminate\Support\Facades\Route;

// 1. Definisikan rute untuk halaman Login (GET) SECARA EKSPLISIT
// Ini penting agar tidak bentrok dengan POST login milik auth.php
Route::get('/login', function () {
    return view('app');
})->name('login.view');

// 2. Load rute autentikasi bawaan (ini berisi POST /login, POST /logout, dll)
require __DIR__.'/auth.php';

// 3. Rute Wildcard (Catch-all) untuk menangani semua halaman React lainnya
// Taruh ini PALING BAWAH
Route::get('/{any?}', function () {
    return view('app');
})->where('any', '.*');
