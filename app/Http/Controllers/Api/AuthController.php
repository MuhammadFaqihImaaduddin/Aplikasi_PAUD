<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
// --- IMPORT BARU ---
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use App\Models\User;

// class AuthController extends Controller
// {
//     /**
//      * Menangani permintaan login (autentikasi stateful).
//      */
//     public function login(Request $request): Response
//     {
//         $request->validate([
//             'email' => 'required|string|email',
//             'password' => 'required|string',
//         ]);

//         // Coba autentikasi pengguna
//         if (!Auth::attempt($request->only('email', 'password'), $request->boolean('remember'))) {
//             // Jika gagal, lempar exception
//             throw ValidationException::withMessages([
//                 'email' => ['Email atau password salah.'],
//             ]);
//         }

//         // Buat ulang session untuk keamanan
//         $request->session()->regenerate();

//         // Kembalikan data user yang sudah login (session cookie sudah ter-set otomatis)
//         return response(Auth::user(), 200);
//     }

//     /**
//      * Menangani permintaan logout.
//      */
//     public function logout(Request $request): Response
//     {
//         // Gunakan guard 'web' untuk logout session
//         Auth::guard('web')->logout();

//         // Invalidate session
//         $request->session()->invalidate();

//         // Regenerasi token CSRF
//         $request->session()->regenerateToken();

//         // Kembalikan respons sukses tanpa konten
//         return response()->noContent();
//     }

//     /**
//      * Mendapatkan data user yang sedang login.
//      * (Fungsi ini sudah benar, tidak perlu diubah)
//      */
//     public function me(Request $request): Response
//     {
//         // Laravel otomatis mendapatkan user dari session cookie
//         return response($request->user(), 200);
//     }
// }
