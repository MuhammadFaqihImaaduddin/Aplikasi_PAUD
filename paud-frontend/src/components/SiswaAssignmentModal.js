import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

// PERBAIKAN: Tangkap prop 'allSiswa' yang dikirim dari KelasPage.js
const SiswaAssignmentModal = ({ open, onClose, onSave, kelas, allSiswa = [] }) => {
  // State untuk menyimpan ID siswa mana saja yang dicentang
  const [selectedIds, setSelectedIds] = useState([]);

  // Kosongkan centangan setiap kali modal baru dibuka
  useEffect(() => {
    if (open) {
      setSelectedIds([]);
    }
  }, [open]);

  if (!open || !kelas) return null;

  // Filter: Hanya tampilkan siswa yang BELUM ada di kelas ini
  const siswaTersedia = allSiswa.filter(siswa => siswa.kelas_id !== kelas.id);

  // Fungsi saat kotak dicentang / di-uncheck
  const handleToggle = (siswaId) => {
    setSelectedIds(prev => {
      if (prev.includes(siswaId)) {
        return prev.filter(id => id !== siswaId); // Hapus centang
      } else {
        return [...prev, siswaId]; // Tambah centang
      }
    });
  };

  // Fungsi saat tombol simpan ditekan
  const handleSimpan = () => {
    // Panggil fungsi onSave dari parent (KelasPage.js), kirimkan ID kelas & ID siswa terpilih
    onSave(kelas.id, selectedIds);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="font-bold text-lg text-gray-800">
            Tambah Siswa ke {kelas.nama_kelas}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content Asli */}
        <div className="p-4 space-y-3 max-h-80 overflow-y-auto bg-gray-50/50">
          <p className="text-sm text-gray-500 mb-2 font-medium">Pilih siswa untuk dimasukkan:</p>

          {siswaTersedia.length > 0 ? (
            siswaTersedia.map((siswa) => (
              <label
                key={siswa.id}
                className={`flex items-center p-3 border rounded-xl cursor-pointer transition-all ${
                  selectedIds.includes(siswa.id) ? 'bg-blue-50 border-blue-200 shadow-sm' : 'bg-white hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedIds.includes(siswa.id)}
                  onChange={() => handleToggle(siswa.id)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <div className="ml-3 flex flex-col">
                  <span className="text-gray-800 font-semibold text-sm">{siswa.nama_siswa}</span>
                  <span className="text-xs text-gray-500">
                    NIS: {siswa.nis} {siswa.kelas_id ? `(Pindah dari kelas lain)` : `(Belum masuk kelas)`}
                  </span>
                </div>
              </label>
            ))
          ) : (
            <div className="text-center py-6 text-gray-400 text-sm italic">
              Tidak ada siswa yang tersedia.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-between items-center bg-white">
          <span className="text-sm font-medium text-gray-500">
            {selectedIds.length} terpilih
          </span>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors">
              Batal
            </button>
            <button
              onClick={handleSimpan}
              disabled={selectedIds.length === 0}
              className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed rounded-lg text-sm font-semibold shadow-sm transition-all"
            >
              Simpan
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SiswaAssignmentModal;
