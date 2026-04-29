// Lokasi: src/context/AuthContext.js

import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api'; // Pastikan ini mengarah ke file api.js Anda

// 1. Buat Context (Sama)
const AuthContext = createContext();

// 2. Buat Provider
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Helper untuk mendapatkan CSRF cookie (sudah benar)
  const getCsrfCookie = async () => {
    try {
      await api.get('/sanctum/csrf-cookie');
    } catch (error) {
      console.error('Gagal mendapatkan CSRF cookie:', error);
    }
  };

  // 3. useEffect untuk mengecek SESSION saat aplikasi dimuat
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Panggil endpoint /api/user (default Breeze)
        // baseURL (http://localhost:8000) + '/api/user'
        const response = await api.get('/api/user'); // <-- UBAH INI

        setCurrentUser(response.data);
        setIsAuthenticated(true);
      } catch (error) {
        setCurrentUser(null);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // 4. Fungsi Login (BARU)
  const login = async (email, password) => {
    setIsLoading(true);
    try {
      // 1. Dapatkan CSRF cookie dulu
      await getCsrfCookie();

      // 2. Panggil API /login (Breeze TIDAK pakai /api/login)
      // baseURL (http://localhost:8000) + '/login'
      const response = await api.post('/login', { email, password }, { headers: { 'Accept': 'application/json' } }); // <-- UBAH INI

      // 3. Ambil data user yang baru login
      const userResponse = await api.get('/api/user'); // Panggil /api/user lagi
      setCurrentUser(userResponse.data);
      setIsAuthenticated(true);

      // (Kita hapus navigate('/dasbor') dari sini,
      // karena LoginPage.js sudah menanganinya dengan lebih baik)

      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error('Login gagal:', error);
      throw error; // Lempar error agar LoginPage bisa menampilkannya
    }
  };

  // 5. Fungsi Logout (BARU)
  const logout = async () => {
    try {
      // Panggil API /logout (Breeze TIDAK pakai /api/logout)
      // baseURL (http://localhost:8000) + '/logout'
      await api.post('/logout'); // <-- UBAH INI
    } catch (error) {
      console.error('Logout gagal di server:', error);
    } finally {
      // Hapus data dari state
      localStorage.clear();
      sessionStorage.clear();
      setCurrentUser(null);
      setIsAuthenticated(false);
      window.location.href = '/login';
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, isLoading, login, logout }}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

// 6. Hook kustom (Sama)
export const useAuth = () => {
  return useContext(AuthContext);
};
