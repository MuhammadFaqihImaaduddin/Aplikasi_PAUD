import React from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardAdmin from './DashboardAdmin';
import DashboardPenilaian from './DashboardPenilaian';

const DashboardPage = () => {
  const { currentUser } = useAuth();

  // --- PERBAIKAN LOGIKA ROLE ---
  // Jika role adalah 'teacher', TAMPILKAN Dashboard Penilaian (Guru)
  if (currentUser?.role === 'teacher') {
    return <DashboardPenilaian />;
  }

  // Selain itu (termasuk admin), TAMPILKAN Dashboard Admin
  return <DashboardAdmin />;
};

export default DashboardPage;
