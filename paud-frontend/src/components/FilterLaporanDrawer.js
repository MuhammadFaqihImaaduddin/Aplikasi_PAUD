import React, { useState } from 'react';
import { Close } from '@mui/icons-material';

// --- DATA MOCKUP (Nanti ini harus di-pass sebagai props) ---
const mockGuruData = [
  { id: 1, name: 'Sulastri' },
  { id: 2, name: 'Admin PAUD' },
  { id: 3, name: 'Budi Santoso' },
];
// ---

/**
 * Komponen Panel Filter yang bisa dibuka/tutup.
 * @param {boolean} open - Apakah panel terlihat.
 * @param {function} onClose - Fungsi untuk menutup panel.
 * @param {function} onFilterApply - Fungsi untuk menerapkan filter (mengirim data filter ke parent).
 * @param {object} initialFilters - Nilai filter yang sedang aktif.
 */
function FilterLaporanDrawer({ open, onClose, onFilterApply, initialFilters }) {
  // State internal untuk mengelola form filter
  const [filters, setFilters] = useState(initialFilters || {
    tingkat: '',
    jenis: '',
    tanggal: '',
    guruId: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // Handler saat tombol "Terapkan" diklik
  const handleApply = () => {
    onFilterApply(filters); // Kirim state filter ke parent (RiwayatLaporanPage)
    onClose(); // Tutup panel
  };

  // Handler untuk membersihkan filter
  const handleClear = () => {
    const clearedFilters = { tingkat: '', jenis: '', tanggal: '', guruId: '' };
    setFilters(clearedFilters);
    onFilterApply(clearedFilters); // Kirim filter kosong ke parent
    onClose();
  };

  // Jika tidak 'open', jangan render apapun
  if (!open) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200">
      {/* Header Panel */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">Filter Lanjutan</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
          <Close />
        </button>
      </div>

      {/* Grid Form Filter */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Filter 1: Tingkatan Kelas */}
        <div>
          <label htmlFor="filter-tingkat" className="block text-sm font-medium text-gray-700 mb-1">Tingkatan Kelas</label>
          <select
            id="filter-tingkat"
            name="tingkat"
            value={filters.tingkat}
            onChange={handleChange}
            className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg"
          >
            <option value="">Semua Tingkat</option>
            <option value="A">Tingkat A</option>
            <option value="B">Tingkat B</option>
          </select>
        </div>

        {/* Filter 2: Jenis Laporan */}
        <div>
          <label htmlFor="filter-jenis" className="block text-sm font-medium text-gray-700 mb-1">Jenis Laporan</label>
          <select
            id="filter-jenis"
            name="jenis"
            value={filters.jenis}
            onChange={handleChange}
            className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg"
          >
            <option value="">Semua Jenis</option>
            <option value="anecdotal">Catatan Anekdot</option>
            <option value="artwork">Penilaian Hasil Karya</option>
            <option value="checklist">Ceklis Perkembangan</option>
          </select>
        </div>

        {/* Filter 3: Waktu Pengumpulan (Tanggal) */}
        <div>
          <label htmlFor="filter-tanggal" className="block text-sm font-medium text-gray-700 mb-1">Waktu Pengumpulan</label>
          <input
            type="date"
            id="filter-tanggal"
            name="tanggal"
            value={filters.tanggal}
            onChange={handleChange}
            className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg"
          />
        </div>

        {/* Filter 4: Guru Pembuat Laporan */}
        <div>
          <label htmlFor="filter-guru" className="block text-sm font-medium text-gray-700 mb-1">Dibuat Oleh Guru</label>
          <select
            id="filter-guru"
            name="guruId"
            value={filters.guruId}
            onChange={handleChange}
            className="w-full p-2 bg-gray-50 border border-gray-300 rounded-lg"
          >
            <option value="">Semua Guru</option>
            {mockGuruData.map(guru => (
              <option key={guru.id} value={guru.id}>{guru.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Tombol Aksi Panel */}
      <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
        <button
          onClick={handleClear}
          className="bg-white text-gray-700 font-medium py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-50"
        >
          Bersihkan Filter
        </button>
        <button
          onClick={handleApply}
          className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700"
        >
          Terapkan Filter
        </button>
      </div>
    </div>
  );
}

export default FilterLaporanDrawer;
