import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, Users, GraduationCap, School, BookOpen, ClipboardList, Camera, LogOut, Menu, X } from 'lucide-react';


const DashboardLayout = ({ children }) => {
  const { logout, currentUser } = useAuth();
  const location = useLocation();

  // Secara default, sidebar tertutup jika dibuka di HP, dan terbuka di Laptop
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 768);


// --- LOGIKA MENU ---
  const isAdmin = currentUser?.role === 'admin';
  const isGuru = currentUser?.role === 'teacher';

  const menus = [
    { name: 'Dashboard', path: '/dasbor', icon: <Home size={20} /> },
    ...(isAdmin ? [
        { name: 'Manajemen Guru', path: '/guru', icon: <GraduationCap size={20} /> },
        { name: 'Manajemen Siswa', path: '/siswa', icon: <Users size={20} /> },
        { name: 'Manajemen Kelas', path: '/kelas', icon: <School size={20} /> },
        { name: 'Silabus', path: '/silabus', icon: <BookOpen size={20} /> },
        { name: 'Riwayat Laporan', path: '/laporan', icon: <ClipboardList size={20} /> },
        { name: 'Album Foto', path: '/album', icon: <Camera size={20} /> },
    ] : []),
    ...(isGuru ? [
        { name: 'Laporan', path: '/laporan', icon: <ClipboardList size={20} /> },
        { name: 'Album Foto', path: '/album', icon: <Camera size={20} /> },
    ] : []),
  ];

  // Fungsi untuk menutup otomatis saat link diklik (khusus di HP)
  const handleNavClick = () => {
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden relative">

      {/* 1. BACKDROP GELAP KHUSUS HP (Tampil saat sidebar HP terbuka) */}
      {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
            role="button"
            tabIndex={0}
            aria-label="Tutup sidebar"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setIsSidebarOpen(false);
            }}
          />
        )}

      {/* 2. SIDEBAR UTAMA */}
      <aside className={`fixed inset-y-0 left-0 z-30 flex flex-col bg-white border-r border-gray-200 shadow-xl transition-all duration-300
        ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0 md:w-20'}
      `}>

        {/* Header Sidebar */}
        <div className={`flex items-center h-16 shrink-0 border-b border-gray-100 transition-all duration-300 ${isSidebarOpen ? 'px-6 justify-between' : 'justify-center'}`}>
          {isSidebarOpen && (
            <h1 className="font-extrabold text-2xl text-blue-600 tracking-tight whitespace-nowrap">PAUD Ceria</h1>
          )}

          {/* Tombol Toggle untuk Laptop */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600 transition-colors focus:outline-none hidden md:block"
          >
            {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Tombol Close khusus HP (Di dalam sidebar) */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600 transition-colors focus:outline-none md:hidden block"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigasi Menu */}
        <nav className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
          {menus.map((menu) => {
            const isActive = location.pathname.startsWith(menu.path);
            return (
              <Link
                key={menu.path}
                to={menu.path}
                title={!isSidebarOpen ? menu.name : ""}
                onClick={handleNavClick} // <-- Tutup sidebar otomatis di HP
                className={`flex items-center rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium'
                } ${isSidebarOpen ? 'justify-start px-3 py-3' : 'justify-center py-3'}`}
              >
                <div className={`${isActive ? 'text-blue-600' : 'text-gray-400'} ${isSidebarOpen ? 'mr-3' : 'mr-0'}`}>
                    {menu.icon}
                </div>
                {isSidebarOpen && <span className="text-sm whitespace-nowrap">{menu.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer User */}
        <div className={`border-t border-gray-100 bg-gray-50 shrink-0 transition-all duration-300 ${isSidebarOpen ? 'p-5' : 'p-3'}`}>
           <div className={`flex items-center ${isSidebarOpen ? 'gap-3 mb-4' : 'justify-center mb-3'}`}>
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 shadow-sm border-2 border-white">
                    {currentUser?.name?.charAt(0) || 'U'}
                </div>
                {isSidebarOpen && (
                  <div className="overflow-hidden">
                      <p className="text-sm font-bold text-gray-800 truncate">{currentUser?.name}</p>
                      <p className="text-xs text-gray-500 capitalize font-medium mt-0.5">{currentUser?.role === 'teacher' ? 'Guru' : 'Admin'}</p>
                  </div>
                )}
           </div>
          <button
            onClick={logout}
            title="Keluar"
            className={`flex items-center text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors font-medium w-full ${isSidebarOpen ? 'justify-start gap-3 px-3 py-2.5' : 'justify-center p-2.5'}`}
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-sm whitespace-nowrap">Keluar</span>}
          </button>
        </div>
      </aside>

      {/* 3. KONTEN UTAMA & HEADER HP */}
      <div className={`flex-1 flex flex-col h-screen transition-all duration-300 w-full md:w-auto ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'}`}>

          {/* Top Navigation Bar Khusus HP */}
          <div className="md:hidden flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3 shrink-0 relative z-10 shadow-sm">
             <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-700 focus:outline-none"
                >
                  <Menu size={24} />
                </button>
                <h1 className="font-extrabold text-xl text-blue-600 tracking-tight">PAUD Ceria</h1>
             </div>
             {/* Avatar Kecil di Kanan Atas (Opsional) */}
             <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs border border-blue-200">
                {currentUser?.name?.charAt(0) || 'U'}
             </div>
          </div>

          <main className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-8">
            {children}
          </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
