<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    /**
     * Menampilkan daftar semua user/guru.
     */
    public function index(): Response
    {
        $users = User::all();
        return response($users, 200);
    }

    private const MSG_NOT_FOUND = 'User tidak ditemukan.';

    /**
     * Menyimpan data user/guru baru.
     */
    public function store(Request $request): Response
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:user',
            'password' => 'required|string|min:8',
            'role' => 'required|in:admin,teacher',
        ]);

        if ($validator->fails()) {
            return response(['errors' => $validator->errors()], 422);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
        ]);

        return response($user, 201);
    }

    /**
     * Menampilkan detail satu user/teacher.
     */
    public function show(string $id): Response
    {
        $user = User::find($id);
        if (!$user) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }
        return response($user, 200);
    }

    /**
     * Memperbarui data user/guru.
     */
    public function update(Request $request, string $id): Response
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:user,email,' . $id,
            'password' => 'nullable|string|min:8',
            'role' => 'required|in:admin,teacher',
        ]);

        if ($validator->fails()) {
            return response(['errors' => $validator->errors()], 422);
        }

        $user = User::find($id);
        if (!$user) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        $userData = $request->all();
        if ($request->filled('password')) {
            $userData['password'] = Hash::make($request->password);
        } else {
            unset($userData['password']);
        }

        $user->update($userData);
        return response($user, 200);
    }

    /**
     * Menghapus data user/guru.
     */
    public function destroy(string $id): Response
    {
        $user = User::find($id);
        if (!$user) {
            return response(['message' => self::MSG_NOT_FOUND], 404);
        }

        $user->delete();
        return response(['message' => 'User berhasil dihapus.'], 200);
    }
}
