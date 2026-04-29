import React from 'react';
import { useAuth } from '../context/AuthContext'; // Impor 'otak' login kita
import { Navigate, useLocation } from 'react-router-dom';

/**
 * Komponen ini bertindak sebagai penjaga gerbang.
 * Ia membungkus rute-rute yang memerlukan login.
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // 1. Tampilkan loading jika kita sedang memverifikasi token
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Memeriksa autentikasi...
      </div>
    );
  }

  // 2. Jika tidak login (setelah selesai loading), "tendang" ke halaman login
  if (!isAuthenticated) {
    // 'state={{ from: location }}' berguna agar setelah login,
    // pengguna bisa dikembalikan ke halaman yang tadinya ia tuju.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. Jika lolos (sudah login), tampilkan halaman yang diminta
  return children;
};

export default ProtectedRoute;
