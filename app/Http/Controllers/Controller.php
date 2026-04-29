<?php // app/Http/Controllers/Controller.php

namespace App\Http\Controllers;

// --- 1. TAMBAHKAN IMPOR-IMPOR INI ---
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;

// --- 2. UBAH BARIS "CLASS" DI BAWAH INI ---
abstract class Controller extends BaseController
{
    use AuthorizesRequests, ValidatesRequests;
}
