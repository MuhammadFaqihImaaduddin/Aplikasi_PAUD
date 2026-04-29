import React, { useState, useEffect } from 'react';
import { Plus, Loader, CheckCircle } from 'lucide-react';
import api from '../api';
import BuatLaporanModal from '../components/BuatLaporanModal';
import { useAuth } from '../context/AuthContext'; // <-- 1. IMPORT AUTH UNTUK DATA GURU

const DashboardPenilaian = () => {
  const { currentUser } = useAuth(); // <-- 2. AMBIL DATA GURU YANG LOGIN
  const [loading, setLoading] = useState(true);

  const [dashboardData, setDashboardData] = useState({
    kelas_id: null,
    nama_kelas: '',
    target_laporan_mingguan: 3,
    belum_selesai: [],
    sudah_selesai: [],
    total_siswa: 0
  });

  const [silabusData, setSilabusData] = useState([]); // <-- 3. STATE UNTUK SILABUS (Ceklis)

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSiswa, setSelectedSiswa] = useState(null);

  // FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Ambil data dashboard
        const responseDashboard = await api.get('/api/dashboard/penilaian');
        setDashboardData(responseDashboard.data);

        // Ambil data silabus untuk Modal Ceklis Perkembangan
        const responseSilabus = await api.get('/api/silabus');
        setSilabusData(responseSilabus.data);
      } catch (error) {
        console.error("Gagal load data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleOpenBuatLaporan = (siswa) => {
    setSelectedSiswa(siswa);
    setIsModalOpen(true);
  };

  // Fungsi untuk menangani submit dari dalam Modal
  const handleSubmitLaporan = async (reportTypeSlug, formData) => {
    try {
      // Tembak API untuk simpan laporan
      await api.post(`/api/reports/${reportTypeSlug}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Laporan berhasil disimpan!');
      setIsModalOpen(false);
      window.location.reload();
    } catch (error) {
      // --- TAMBAHKAN LOGIKA INI UNTUK DEBUGGING ---
      if (error.response && error.response.status === 422) {
        console.error("Laravel menolak karena Validasi Error:", error.response.data.errors);
        alert("Gagal disimpan! Cek Console (F12) untuk melihat data apa yang salah/kurang.");
      } else {
        console.error("Gagal menyimpan laporan:", error);
        alert('Terjadi kesalahan sistem.');
      }
    }
  };

  const totalSiswa = dashboardData.total_siswa;
  const siswaSelesai = dashboardData.sudah_selesai.length;
  const persentase = totalSiswa > 0 ? Math.round((siswaSelesai / totalSiswa) * 100) : 0;

  if (loading) return <div className="p-10 flex justify-center"><Loader className="animate-spin text-blue-600"/></div>;

  return (
    <div className="p-6 space-y-6">

      {/* Header & Progress */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">
            Dashboard Penilaian <span className="text-gray-500 font-normal">({dashboardData.nama_kelas})</span>
        </h2>
        <div className="flex justify-between text-sm text-gray-600 mt-4 mb-2">
            <span>Progres Mingguan ({siswaSelesai}/{totalSiswa} Siswa Selesai)</span>
            <span>Target: {dashboardData.target_laporan_mingguan} Laporan/Siswa</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
            <div className="bg-green-500 h-3 rounded-full transition-all duration-500" style={{ width: `${persentase}%` }}></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* KOLOM PERLU PENILAIAN */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Perlu Penilaian</h3>
          <div className="space-y-3">
            {dashboardData.belum_selesai.map((siswa) => (
              <div key={siswa.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm">
                        {siswa.nama_siswa.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <p className="font-semibold text-gray-800">{siswa.nama_siswa}</p>
                        <p className="text-xs text-red-500 font-medium">
                          {siswa.reports_count}/{dashboardData.target_laporan_mingguan} Laporan
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => handleOpenBuatLaporan(siswa)}
                    className="bg-blue-600 text-white text-xs px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
                  <Plus size={14} /> Buat Laporan
                </button>
              </div>
            ))}
            {dashboardData.belum_selesai.length === 0 && <p className="text-center text-gray-400 text-sm py-4">Semua siswa sudah dinilai! 🎉</p>}
          </div>
        </div>

        {/* KOLOM SUDAH SELESAI */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-green-700 mb-4 border-b pb-2">Target Tercapai</h3>
            <div className="space-y-3">
            {dashboardData.sudah_selesai.map((siswa) => (
              <div key={siswa.id} className="flex items-center justify-between p-3 bg-green-50 border border-green-100 rounded-lg">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white text-green-600 border border-green-200 flex items-center justify-center font-bold text-sm">
                        {siswa.nama_siswa.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <p className="font-semibold text-gray-800">{siswa.nama_siswa}</p>
                        <p className="text-xs text-green-600 font-medium">Selesai ({siswa.reports_count} Laporan)</p>
                    </div>
                </div>
                <CheckCircle className="text-green-500" size={20}/>
              </div>
            ))}
            {dashboardData.sudah_selesai.length === 0 && <p className="text-center text-gray-400 text-sm py-4">Belum ada siswa yang mencapai target.</p>}
            </div>
         </div>
      </div>

      {/* Modal Popup (SEKARANG DIISI PROPS LENGKAP) */}
      {isModalOpen && (
        <BuatLaporanModal
            onClose={() => setIsModalOpen(false)}
            siswa={selectedSiswa}
            guru={currentUser || { name: 'Memuat...', id: null }} // Mencegah crash jika data currentUser belum siap
            kelas={{ id: dashboardData.kelas_id, nama_kelas: dashboardData.nama_kelas }}
            silabusData={silabusData}
            onSubmitReport={handleSubmitLaporan} // Fungsi untuk menyimpan laporan
        />
      )}

    </div>
  );
};

export default DashboardPenilaian;
