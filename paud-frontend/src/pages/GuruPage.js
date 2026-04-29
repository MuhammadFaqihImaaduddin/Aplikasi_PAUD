import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import GuruForm from '../components/GuruForm';

const GuruPage = ({ users, kelas, onDelete, onSave }) => {
  // STATE UNTUK MODAL
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGuru, setSelectedGuru] = useState(null);

  // Fungsi untuk membuka modal (Tambah atau Edit)
  const handleOpenModal = (guru = null) => {
    setSelectedGuru(guru);
    setIsModalOpen(true);
  };

  // Fungsi untuk menutup modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedGuru(null);
  };

  // Fungsi helper untuk mencari kelas yang diampu guru ini
  const getWaliKelas = (userId) => {
    if (!kelas) return '-';
    const foundKelas = kelas.find(k => k.user_id === userId);
    return foundKelas ? foundKelas.nama_kelas : '-';
  };

  return (
    <>
        <div className="space-y-6 relative">
            {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Manajemen Guru</h1>
                        <p className="text-sm text-gray-500 mt-1">Data seluruh siswa aktif</p>
                    </div>
                    <button
                    onClick={() => handleOpenModal(null)}
                    className="w-full md:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors font-medium shadow-sm"
                    >
                        <Plus size={18} /> Tambah Guru
                    </button>
                </div>

            {/* Tabel Container */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Search Bar (Opsional, Pemanis) */}
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <div className="relative w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="Cari nama atau email..." className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50" />
                    </div>
                </div>

                {/* Tabel */}
                <div className="overflow-x-auto w-full pb-2">
                    <table className="w-full text-left whitespace-nowrap">
                    <thead className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider font-semibold">
                        <tr>
                        <th className="p-4">Nama</th>
                        <th className="p-4">Email</th>
                        <th className="p-4 text-center">Role</th>
                        <th className="p-4">Wali Kelas</th>
                        <th className="p-4 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {users && users.length > 0 ? (
                        users.map((item) => (
                            <tr key={item.id} className="hover:bg-blue-50/50 transition-colors">
                            <td className="p-4 font-medium text-gray-800">{item.name}</td>
                            <td className="p-4 text-gray-500">{item.email}</td>
                            <td className="p-4 text-center">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                    item.role === 'admin'
                                    ? 'bg-purple-100 text-purple-700'
                                    : 'bg-blue-100 text-blue-700'
                                }`}>
                                {item.role === 'teacher' ? 'Guru' : 'Admin'}
                                </span>
                            </td>
                            <td className="p-4 font-medium text-gray-700">
                                {/* Cek apakah dia wali kelas */}
                                {getWaliKelas(item.id)}
                            </td>
                            <td className="p-4">
                                <div className="flex justify-center gap-2">
                                    <button
                                        // Buka modal edit guru (kirim data item)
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
                            <td colSpan="5" className="p-8 text-center text-gray-400">
                            Belum ada data guru.
                            </td>
                        </tr>
                        )}
                    </tbody>
                    </table>
                </div>
            </div>
        </div>

        {/* MODAL GURU FORM */}
        {isModalOpen && (
            <GuruForm
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                guruData={selectedGuru}
                kelasData={kelas}
                onSave={(formData) => {
                    onSave(formData); // Panggil fungsi onSave dari props (App.js)
                    handleCloseModal(); // Tutup modal setelah disimpan
                }}
            />
        )}
    </>
  );
};

export default GuruPage;
