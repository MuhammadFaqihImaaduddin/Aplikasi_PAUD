import React, { useState, useEffect } from 'react';
// --- IMPOR ROUTING ---
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

// --- IMPOR LOGIKA AUTH & API ---
import { useAuth } from './context/AuthContext'; // <-- Impor "otak" login
import api from './api'; // <-- Impor helper axios

// Impor semua komponen & halaman
import DashboardLayout from './Dashboard/DashboardLayout.js';
import DashboardPage from './Dashboard/DashboardAdmin.js';
import DashboardPenilaian from './Dashboard/DashboardPenilaian';
import KelasPage from './pages/KelasPage';
import SiswaPage from './pages/SiswaPage';
import GuruPage from './pages/GuruPage';
import SilabusPage from './pages/SilabusPage';
import RiwayatLaporanPage from './pages/RiwayatLaporanPage.js';
import ConfirmationModal from './components/ConfirmationModal';
import LoginPage from './pages/LoginPage.js';
import ProtectedRoute from './components/ProtectedRoute';
import AlbumFotoPage from './pages/AlbumFotoPage';

const MainApp = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // --- STATE UNTUK DATA ---
  const [kelas, setKelas] = useState([]);
  const [siswa, setSiswa] = useState([]);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [silabus, setSilabus] = useState([]);

  // --- STATE UNTUK FORM & UI ---
  const [activePage, setActivePage] = useState('dasbor');
  const [currentKelas, setCurrentKelas] = useState(null);
  const [currentSiswa, setCurrentSiswa] = useState(null);
  const [currentUserForm, setCurrentUserForm] = useState(null);

  // --- STATE UNTUK MODAL KONFIRMASI ---
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  // =================================================================
  // PENGAMBILAN DATA (FETCHING)
  // =================================================================

  const fetchData = async () => {
    try {
      // (Ini sudah benar)
      const [kelasRes, siswaRes, usersRes, reportsRes, silabusRes] = await Promise.all([
        api.get('/api/kelas'),
        api.get('/api/siswa'),
        api.get('/api/users'),
        api.get('/api/reports'),
        api.get('/api/silabus'),
      ]);
      setKelas(kelasRes.data);
      setSiswa(siswaRes.data);
      setUsers(usersRes.data);
      setReports(reportsRes.data);
      setSilabus(silabusRes.data);
    } catch (error) {
      console.error('Ada masalah saat mengambil data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // =================================================================
  // HANDLER UNTUK NAVIGASI
  // =================================================================

  const handleMenuClick = (pageId) => {
    navigate(`/${pageId}`);
  };

  useEffect(() => {
    const path = location.pathname;
    const page = path.split('/')[1] || 'dasbor';
    setActivePage(page);
  }, [location]);


  // =================================================================
  // HANDLER UNTUK MODAL KONFIRMASI
  // =================================================================

  const requestConfirmation = (action) => {
    setConfirmAction(action);
    setIsConfirmOpen(true);
  };

  const handleConfirmAction = async () => {
    if (!confirmAction) return;
    const { type, payload } = confirmAction;

    try {
      switch (type) {
        case 'unassign-siswa':
          // TAMBAH /api
          await api.post('/api/kelas/bulk-unassign-siswa', { siswa_ids: payload.siswaIds });
          toast.success(`${payload.siswaIds.length} siswa berhasil dikeluarkan.`);
          break;
        case 'delete-user':
          // TAMBAH /api
          await api.delete(`/api/users/${payload.id}`);
          toast.success('Data guru berhasil dihapus.');
          break;
        case 'delete-siswa':
          // TAMBAH /api
          await api.delete(`/api/siswa/${payload.id}`);
          toast.success('Data siswa berhasil dihapus.');
          break;
        case 'delete-kelas':
          // TAMBAH /api
          await api.delete(`/api/kelas/${payload.id}`);
          toast.success('Data kelas berhasil dihapus.');
          break;
        case 'delete-report':
          // TAMBAH /api
          await api.delete(`/api/reports/${payload.id}`);
          toast.success('Laporan berhasil dihapus.');
          break;
        case 'delete-elemen':
          await api.delete(`/api/silabus/${payload.id}`);
          toast.success('Elemen silabus berhasil dihapus.');
          break;
        case 'delete-tujuan':
          await api.delete(`/api/tujuan-pembelajaran/${payload.id}`);
          toast.success('Tujuan pembelajaran berhasil dihapus.');
          break;
        default:
          throw new Error('Tipe aksi tidak dikenal');
      }
      fetchData(); // Ambil data ulang setelah sukses
    } catch (error) {
      toast.error(`Gagal melakukan aksi: ${error.message}`);
    } finally {
      setIsConfirmOpen(false);
      setConfirmAction(null);
    }
  };

  // =================================================================
  // HANDLER UNTUK KELAS
  // =================================================================

  const handleSaveKelas = async (kelasData) => {
    try {
      if (kelasData.id) {
        // TAMBAH /api
        await api.put(`/api/kelas/${kelasData.id}`, kelasData);
        toast.success('Kelas berhasil diperbarui!');
      } else {
        // TAMBAH /api
        await api.post('/api/kelas', kelasData);
        toast.success('Kelas berhasil ditambahkan!');
      }
      fetchData();
      setCurrentKelas(null);
    } catch (error) {
      toast.error('Gagal menyimpan data kelas.');
    }
  };
  const handleEditKelas = (item) => setCurrentKelas(item);
  const handleDeleteKelas = (id) => requestConfirmation({ type: 'delete-kelas', payload: { id } });

  const handleAssignSiswa = async (kelasId, siswaIds) => {
    try {
      // TAMBAH /api
      await api.post('/api/kelas/assign-siswa', {
        kelas_id: kelasId,
        siswa_ids: siswaIds
      });
      toast.success('Siswa berhasil ditambahkan!');
      fetchData();
    } catch (error) {
      toast.error('Gagal menambahkan siswa.');
    }
  };

  const handleBulkUnassignSiswa = (siswaIds) => {
    if (!siswaIds || siswaIds.length === 0) {
      toast.error('Tidak ada siswa yang dipilih.');
      return;
    }
    requestConfirmation({ type: 'unassign-siswa', payload: { siswaIds } });
  };

  // =================================================================
  // HANDLER UNTUK SISWA
  // =================================================================

  const handleSaveSiswa = async (siswaFormData, siswaId) => {
    try {
      if (siswaId) {
        // TAMBAH /api
        await api.put(`/api/siswa/${siswaId}`, siswaFormData);
        toast.success('Data siswa berhasil diperbarui!');
      } else {
        // TAMBAH /api
        await api.post('/api/siswa', siswaFormData);
        toast.success('Data siswa berhasil disimpan!');
      }
      fetchData();
      setCurrentSiswa(null);
    } catch (error) {
      toast.error('Gagal menyimpan data siswa.');
    }
  };
  const handleEditSiswa = (item) => setCurrentSiswa(item);
  const handleDeleteSiswa = (id) => requestConfirmation({ type: 'delete-siswa', payload: { id } });

  // =================================================================
  // HANDLER UNTUK GURU (USER)
  // =================================================================

  const handleSaveUser = async (userData) => {
    const finalData = { ...userData };
    if (finalData.id && !finalData.password) {
      delete finalData.password;
    }
    try {
      if (finalData.id) {
        // TAMBAH /api
        await api.put(`/api/users/${finalData.id}`, finalData);
        toast.success('Data guru berhasil diperbarui!');
      } else {
        // TAMBAH /api
        await api.post('/api/users', finalData);
        toast.success('Data guru berhasil disimpan!');
      }
      fetchData();
      setCurrentUserForm(null);
    } catch (error) {
      toast.error('Gagal menyimpan data guru.');
    }
  };
  const handleEditUser = (item) => setCurrentUserForm(item);
  const handleDeleteUser = (id) => requestConfirmation({ type: 'delete-user', payload: { id } });

// =================================================================
// HANDLER UNTUK SILABUS (ELEMEN & TUJUAN)
// =================================================================

 const handleSaveElemen = async (elemenData) => {
  try {
   if (elemenData.id) {
    // --- UPDATE ELEMEN ---
    await api.put(`/api/silabus/${elemenData.id}`, elemenData);
    toast.success('Elemen berhasil diperbarui!');
   } else {
    // --- CREATE ELEMEN ---
    await api.post('/api/silabus', elemenData);
    toast.success('Elemen baru berhasil ditambahkan!');
   }
   fetchData(); // Ambil data ulang
   // (Tambahkan logika untuk menutup modal di sini jika perlu)
  } catch (error) {
   toast.error('Gagal menyimpan elemen.');
   console.error(error);
  }
 };

 const handleDeleteElemen = (id) => {
  requestConfirmation({ type: 'delete-elemen', payload: { id } });
 };

 const handleSaveTujuan = async (tujuanData) => {
  try {
   if (tujuanData.id) {
    // --- UPDATE TUJUAN ---
    await api.put(`/api/tujuan-pembelajaran/${tujuanData.id}`, tujuanData);
    toast.success('Tujuan pembelajaran berhasil diperbarui!');
   } else {
    // --- CREATE TUJUAN ---
    await api.post('/api/tujuan-pembelajaran', tujuanData);
    toast.success('Tujuan pembelajaran baru berhasil ditambahkan!');
   }
   fetchData(); // Ambil data ulang
  } catch (error) {
   toast.error('Gagal menyimpan tujuan pembelajaran.');
   console.error(error);
  }
 };

 const handleDeleteTujuan = (id) => {
  requestConfirmation({ type: 'delete-tujuan', payload: { id } });
 };

  // =================================================================
  // HANDLER UNTUK LAPORAN
  // =================================================================
  const handleDeleteReport = (id) => requestConfirmation({ type: 'delete-report', payload: { id } });


  // =================================================================
  // RENDER KOMPONEN
  // =================================================================
  return (
    <DashboardLayout activePage={activePage} onMenuClick={handleMenuClick}>
      <Toaster position="top-right" />

      {/* --- INI ADALAH ROUTER INTERNAL APLIKASI UTAMA --- */}
      <Routes>
        {/* Rute default ( / ) akan diarahkan ke /dasbor */}
        <Route path="/" element={<Navigate to="/dasbor" replace />} />

        {/* Rute /dasbor (dengan logika role) */}
        <Route path="/dasbor" element={
          currentUser.role === 'admin'
            ? <DashboardPage stats={{ totalSiswa: siswa.length, totalKelas: kelas.length, totalGuru: users.length }} />
            : <DashboardPenilaian />
        } />

        {/* Rute /kelas */}
        <Route path="/kelas" element={
            <KelasPage
                kelas={kelas || []}
                currentKelas={currentKelas}
                onSave={handleSaveKelas}
                onEdit={handleEditKelas}
                onDelete={handleDeleteKelas}
                allGuru={users || []}
                allSiswa={siswa || []}
                onAssignSiswa={handleAssignSiswa}
                onUnassignSiswa={handleBulkUnassignSiswa}
          />
        } />

        {/* Rute /siswa */}
        <Route path="/siswa" element={
            <SiswaPage
                siswa={siswa || []}
                kelas={kelas || []}
                currentSiswa={currentSiswa}
                onSave={handleSaveSiswa}
                onEdit={handleEditSiswa}
                onDelete={handleDeleteSiswa}
          />
        } />

        {/* Rute /guru */}
        <Route path="/guru" element={
            <GuruPage
                users={users || []}
                kelas={kelas || []}
                currentUser={currentUserForm}
                onSave={handleSaveUser}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
          />
        } />

        <Route path="/silabus" element={
            <SilabusPage
                silabus={silabus}
                onSaveElemen={handleSaveElemen}
                onDeleteElemen={handleDeleteElemen}
                onSaveTujuan={handleSaveTujuan}
                onDeleteTujuan={handleDeleteTujuan}
          />
        } />

        <Route path="/laporan" element={<RiwayatLaporanPage reports={reports} onDeleteReport={handleDeleteReport} />} />

        <Route path="/album" element={<AlbumFotoPage />} />

      </Routes>

      <ConfirmationModal
        open={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmAction}
        {...getConfirmModalProps({ confirmAction })}
      />
    </DashboardLayout>
  );
};

// Helper untuk modal konfirmasi (pindahkan ke luar agar tidak dibuat ulang)
const getConfirmModalProps = ({ confirmAction }) => {
  if (!confirmAction) return {};
  const { type, payload } = confirmAction;
  switch (type) {
    case 'unassign-siswa':
      return { title: 'Konfirmasi Keluarkan Siswa', message: `Anda yakin ingin mengeluarkan ${payload.siswaIds.length} siswa dari kelas ini?` };
    case 'delete-kelas':
    case 'delete-siswa':
    case 'delete-user':
    case 'delete-report':
    case 'delete-elemen':
    case 'delete-tujuan':
      return { title: 'Konfirmasi Hapus Data', message: 'Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.' };
    default:
      return { title: 'Konfirmasi Tindakan', message: 'Apakah Anda yakin ingin melanjutkan?' };
  }
};


/**
 * =================================================================
 * KOMPONEN App UTAMA (HANYA ROUTER)
 * =================================================================
 * Sekarang hanya bertugas sebagai Router level atas.
 */
function App() {
  return (
    <Routes>
      {/* Rute Publik (Login) */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rute Terproteksi (Semua halaman aplikasi lainnya) */}
      {/* "/*" berarti semua rute di bawah / akan dijaga */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <MainApp />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
