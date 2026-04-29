import React from 'react';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { currentUser } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dasbor</h1>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-xl font-semibold mb-2">Selamat Datang, {currentUser?.name}!</h2>
        <p className="text-gray-600">Selamat beraktivitas kembali di aplikasi manajemen PAUD.</p>
      </div>

    </div>
  );
};

export default DashboardPage;
