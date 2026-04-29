import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, Eye } from 'lucide-react';
import SiswaForm from '../components/SiswaForm'; // IMPORT FORM
import SiswaDetailModal from '../components/SiswaDetailModal';

const SiswaPage = ({ siswa, kelas, onDelete, onSave }) => {
  // STATE UNTUK MODAL
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSiswa, setSelectedSiswa] = useState(null);

  // STATE UNTUK MODAL DETAIL
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [viewedSiswa, setViewedSiswa] = useState(null);

  const handleOpenDetail = (siswaItem) => {
    setViewedSiswa(siswaItem);
    setIsDetailOpen(true);
  };

  // Fungsi untuk membuka modal (Tambah atau Edit)
  const handleOpenModal = (siswaItem = null) => {
    setSelectedSiswa(siswaItem);
    setIsModalOpen(true);
  };

  // Fungsi untuk menutup modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSiswa(null);
  };

  return (
    <>
        <div className="space-y-6 relative">
            {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Manajemen Siswa</h1>
                        <p className="text-sm text-gray-500 mt-1">Data seluruh siswa aktif</p>
                    </div>
                    <button
                    onClick={() => handleOpenModal(null)}
                    className="w-full md:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors font-medium shadow-sm"
                    >
                        <Plus size={18} /> Tambah Siswa
                    </button>
                </div>

            {/* Tabel Container */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

                {/* Search */}
                <div className="p-4 border-b border-gray-100">
                    <div className="relative w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="Cari siswa atau NIS..." className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50" />
                    </div>
                </div>

                {/* Tabel */}
                <div className="overflow-x-auto w-full pb-2">
                    <table className="w-full text-left whitespace-nowrap">
                    <thead className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider font-semibold">
                        <tr>
                        <th className="p-4">Nama Lengkap</th>
                        <th className="p-4">NIS</th>
                        <th className="p-4">Kelas</th>
                        <th className="p-4 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {siswa && siswa.length > 0 ? (
                        siswa.map((item) => (
                            <tr key={item.id} className="hover:bg-blue-50/50 transition-colors">
                            <td className="p-4 font-medium text-gray-800">
                                {/* Menampilkan Foto Profil Kecil jika ada (sesuai DB) */}
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                                        {item.nama_siswa?.substring(0,2).toUpperCase()}
                                    </div>
                                    {item.nama_siswa}
                                </div>
                            </td>
                            <td className="p-4 text-gray-500 font-mono">{item.nis || '-'}</td>
                            <td className="p-4">
                                {/* Badge Kelas */}
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
                                    {/* item.kelas biasanya object dari relasi Laravel */}
                                    {item.kelas ? item.kelas.nama_kelas : 'Belum Masuk Kelas'}
                                </span>
                            </td>
                            <td className="p-4">
                                <div className="flex justify-center gap-2">
                                    <button
                                        onClick={() => handleOpenDetail(item)}
                                        className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors" title="Lihat Detail">
                                        <Eye size={16} />
                                    </button>
                                    <button
                                        // Buka modal edit siswa (kirim data item)
                                        onClick={() => handleOpenModal(item)}
                                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Edit">
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() => onDelete(item.id)}
                                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Hapus">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                            </tr>
                        ))
                        ) : (
                        <tr>
                            <td colSpan="4" className="p-8 text-center text-gray-400">
                            Belum ada data siswa.
                            </td>
                        </tr>
                        )}
                    </tbody>
                    </table>
                </div>
            </div>
        </div>

        {/* MODAL SISWA FORM */}
        {isModalOpen && (
            <SiswaForm
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                siswaData={selectedSiswa}
                kelasData={kelas}
                onSave={(formData) => {
                    // App.js butuh id siswa untuk mode Edit, jadi kita kirim id-nya juga (jika ada)
                    onSave(formData, selectedSiswa?.id);
                    handleCloseModal(); // Tutup modal
                }}
            />
        )}
        <SiswaDetailModal
            isOpen={isDetailOpen}
            onClose={() => setIsDetailOpen(false)}
            siswaData={viewedSiswa}
        />
    </>
  );
};

export default SiswaPage;
