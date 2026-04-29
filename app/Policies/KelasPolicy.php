<?php

// app/Policies/KelasPolicy.php
namespace App\Policies;

use App\Models\Kelas;
use App\Models\User;

class KelasPolicy
{
    /**
     * Tentukan apakah user bisa melihat SEMUA kelas.
     */
    public function viewAny(User $user): bool
    {
        // Admin DAN Guru boleh melihat daftar kelas
        return $user->role === 'admin' || $user->role === 'teacher';
    }

    /**
     * Tentukan apakah user bisa melihat SATU kelas.
     */
    public function view(User $user, Kelas $kelas): bool
    {
        // Admin DAN Guru boleh melihat detail kelas
        return $user->role === 'admin' || $user->role === 'teacher';
    }

    /**
     * Tentukan apakah user bisa MEMBUAT kelas.
     */
    public function create(User $user): bool
    {
        // HANYA Admin yang boleh
        return $user->role === 'admin' || $user->role === 'teacher';
    }

    /**
     * Tentukan apakah user bisa MEMPERBARUI kelas.
     */
    public function update(User $user, Kelas $kelas): bool
    {
        // HANYA Admin yang boleh
        return $user->role === 'admin' || $user->role === 'teacher';
    }

    /**
     * Tentukan apakah user bisa MENGHAPUS kelas.
     */
    public function delete(User $user, Kelas $kelas): bool
    {
        // HANYA Admin yang boleh
        return $user->role === 'admin' || $user->role === 'teacher';
    }
}
