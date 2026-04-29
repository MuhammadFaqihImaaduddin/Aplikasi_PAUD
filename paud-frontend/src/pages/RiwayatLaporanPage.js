import React, { useState, useEffect } from 'react';
import DetailLaporanModal from '../components/DetailLaporanModal';
import FilterLaporanDrawer from '../components/FilterLaporanDrawer';
import { Search, FilterList, Delete, Edit } from '@mui/icons-material';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const IconAnekdot = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const IconHasilKarya = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>;
const IconCeklis = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

const getReportTypeInfo = (type) => {
  switch (type) {
    case 'anecdotal':
      return { icon: <IconAnekdot />, label: 'Catatan Anekdot' };
    case 'artwork':
      return { icon: <IconHasilKarya />, label: 'Hasil Karya' };
    case 'checklist':
      return { icon: <IconCeklis />, label: 'Ceklis Perkembangan' };
    default:
      return { icon: null, label: 'Lainnya' };
  }
};

function RiwayatLaporanPage({ reports: initialReports, onDeleteReport }) {
  const { currentUser } = useAuth();
  const [reports, setReports] = useState(initialReports);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({});

  useEffect(() => {
    setReports(initialReports);
  }, [initialReports]);

  const fetchFilteredReports = async (filters, query) => {
    try {
      const params = { ...filters, search: query };
      const response = await api.get('/api/reports', { params });
      setReports(response.data);
    } catch (err) {
      console.error("Gagal filter laporan:", err);
    }
  };

  const handleOpenDetail = (report) => {
    setSelectedReport(report);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => { setIsDetailOpen(false); };

  const handleDelete = (reportId) => {
    onDeleteReport(reportId);
  };

  const handleFilterApply = (newFilters) => {
    setActiveFilters(newFilters);
    fetchFilteredReports(newFilters, searchQuery);
  };

  const handleSearch = () => {
    fetchFilteredReports(activeFilters, searchQuery);
  };

  const filteredReports = reports;

  return (
    <>
      <div className="space-y-6 relative">

        {/* --- 1. HEADER (Menyatu dengan background abu-abu) --- */}
        <div className="flex justify-between items-end mb-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Riwayat Laporan</h1>
            <p className="text-sm text-gray-500 mt-1">Daftar riwayat laporan perkembangan siswa</p>
          </div>
        </div>

        {/* --- 2. KOTAK PUTIH UTAMA (Pencarian & Tabel Gabung) --- */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

          {/* Kontrol Bar (Pencarian & Filter) */}
          <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="text-gray-400" style={{ fontSize: '1.25rem' }} />
              </span>
              <input
                type="text"
                placeholder="Cari berdasarkan nama siswa..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full p-2.5 pl-10 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="w-full md:w-auto flex-shrink-0 flex items-center justify-center gap-2 bg-white text-gray-700 font-medium py-2.5 px-4 rounded-lg border border-gray-200 shadow-sm hover:bg-gray-50 transition"
            >
              <FilterList style={{ fontSize: '1.25rem' }} />
              <span>Filter</span>
            </button>
          </div>

          {/* Tabel Daftar Laporan */}
          <div className="overflow-x-auto w-full pb-2">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider font-semibold border-b border-gray-200">
                <tr>
                  <th className="p-4">Tanggal</th>
                  <th className="p-4">Siswa</th>
                  <th className="p-4">Kelas</th>
                  <th className="p-4">Jenis Laporan</th>
                  <th className="p-4">Guru Penilai</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 text-sm">
                {filteredReports && filteredReports.length > 0 ? (
                  filteredReports.map((report) => {
                    const typeInfo = getReportTypeInfo(report.jenis_laporan);
                    return (
                      <tr key={report.id} className="hover:bg-blue-50/50 transition-colors">
                        <td className="p-4 text-gray-700">
                          {new Date(report.tanggal_laporan).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            {/* Inisial Profil jika gambar tidak ada */}
                            {report.student?.foto_url ? (
                                <img src={report.student.foto_url} alt={report.student.nama_siswa} className="w-8 h-8 rounded-full mr-3 object-cover" />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs mr-3">
                                    {report.student?.nama_siswa?.substring(0,2).toUpperCase() || 'NA'}
                                </div>
                            )}
                            <span className="font-medium text-gray-900">{report.student?.nama_siswa || 'Siswa Dihapus'}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-700">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
                            {report.kelas?.nama_kelas || 'Belum Masuk Kelas'}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <span className="mr-2">{typeInfo.icon}</span>
                            <span className="text-gray-700 font-medium">{typeInfo.label}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-700">
                          {report.user?.name || 'Guru Dihapus'}
                        </td>
                        <td className="p-4">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleOpenDetail(report)}
                              className="text-sm text-blue-600 font-medium py-1.5 px-3 rounded-lg hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100"
                            >
                              Lihat Detail
                            </button>

                            {/* Tampilkan tombol Edit/Hapus HANYA untuk Guru */}
                            {currentUser && currentUser.role === 'teacher' && (
                              <>
                                <button
                                  onClick={() => alert('Fitur Edit belum dibuat')}
                                  className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Edit"
                                >
                                  <Edit style={{ fontSize: '1.1rem' }} />
                                </button>
                                <button
                                  onClick={() => handleDelete(report.id)}
                                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Hapus"
                                >
                                  <Delete style={{ fontSize: '1.1rem' }} />
                                </button>
                              </>
                            )}

                            {/* Tampilkan tombol Edit/Hapus HANYA untuk Admin */}
                            {currentUser && currentUser.role === 'admin' && (
                              <>
                                <button
                                  onClick={() => alert('Fitur Edit belum dibuat')}
                                  className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Edit"
                                >
                                  <Edit style={{ fontSize: '1.1rem' }} />
                                </button>
                                <button
                                  onClick={() => handleDelete(report.id)}
                                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Hapus"
                                >
                                  <Delete style={{ fontSize: '1.1rem' }} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-400">
                      Tidak ada laporan yang ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- Panel & Modal --- */}
      <FilterLaporanDrawer
        open={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onFilterApply={handleFilterApply}
        initialFilters={activeFilters}
      />

      {isDetailOpen && (
        <DetailLaporanModal
          report={selectedReport}
          onClose={handleCloseDetail}
        />
      )}
    </>
  );
}

export default RiwayatLaporanPage;
