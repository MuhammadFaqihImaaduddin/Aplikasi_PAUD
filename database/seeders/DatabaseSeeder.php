<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash; // <-- Impor Hash
use App\Models\User; // <-- Impor Model User

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // \App\Models\User::factory(10)->create();

        // --- INI KODE BARU KITA ---

        // 1. Buat atau Update Akun Admin
        // 'updateOrCreate' aman: jika sudah ada, di-update. Jika belum, dibuat.
        User::updateOrCreate(
            ['email' => 'admin@paudceria.com'], // Kunci pencarian
            [
                'name' => 'Admin PAUD',
                'email' => 'admin@paudceria.com',
                'password' => Hash::make('password'), // Kita set passwordnya ke 'password'
                'role' => 'admin' // Pastikan rolenya 'admin'
            ]
        );

        // 2. Reset Password Akun Guru yang Ada
        // Ganti 'guru@paudceria.com' dengan email guru Anda yang lupa password
        $guru = User::where('email', 'guru@paudceria.com')->first();

        if ($guru) {
            $guru->password = Hash::make('password'); // Set password baru ke 'password'
            $guru->save();
            $this->command->info('Password guru berhasil di-reset.');
        } else {
            $this->command->warn('Akun guru "guru@paudceria.com" tidak ditemukan.');
        }

        $this->command->info('Akun Admin "admin@paudceria.com" (password: "password") telah siap.');
    }
}
