import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Close } from '@mui/icons-material';

// --- HELPER: Kita pinjam dari KelasCard.js ---
const getInitials = (name) => {
  if (!name) return '?';
  const names = name.split(' ');
  if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
  return (names[0][0] + names[names.length - 1][0]).toUpperCase();
};
const avatarColors = [
  'bg-blue-100 text-blue-700',
  'bg-pink-100 text-pink-700',
  'bg-green-100 text-green-700',
  'bg-yellow-100 text-yellow-800',
  'bg-indigo-100 text-indigo-700',
  'bg-purple-100 text-purple-700',
];
// ---

/**
 * Komponen Modal Read-Only untuk menampilkan daftar anggota kelas.
 * Menerima props:
 * - open: (boolean) Apakah modal terbuka
 * - onClose: (function) Fungsi untuk menutup modal
 * - siswaList: (array) Daftar siswa di kelas
 * - namaKelas: (string) Nama kelas
 * - waliKelasNama: (string) Nama wali kelas
 */
const AnggotaKelasModal = ({ open, onClose, siswaList = [], namaKelas, waliKelasNama }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        className: 'rounded-xl shadow-xl' // Terapkan styling Tailwind
      }}
    >
      {/* Header Modal */}
      <DialogTitle className="p-5 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Anggota Kelas: {namaKelas}</h3>
            <p className="text-sm text-gray-600">Wali Kelas: {waliKelasNama || 'Belum Diatur'}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <Close />
          </button>
        </div>
      </DialogTitle>

      {/* Konten Modal (Daftar Siswa) */}
      <DialogContent className="p-0">
        {/* Daftar Siswa (Scrollable) */}
        <ul className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
          {siswaList.length > 0 ? (
            siswaList.map((siswa, index) => (
              <li key={siswa.id} className="flex items-center p-4">
                {/* Avatar / Inisial */}
                <div
                  className={`w-9 h-9 rounded-full ${avatarColors[index % avatarColors.length]} border-2 border-white flex-shrink-0 flex items-center justify-center font-bold text-xs mr-3`}
                  title={siswa.nama_siswa}
                >
                  {getInitials(siswa.nama_siswa)}
                </div>
                {/* Nama Siswa */}
                <span className="text-gray-800 font-medium">{siswa.nama_siswa}</span>
              </li>
            ))
          ) : (
            <p className="p-4 text-center text-gray-500">Tidak ada siswa di kelas ini.</p>
          )}
        </ul>
      </DialogContent>

      {/* Footer Modal */}
      <DialogActions className="p-4 bg-gray-50">
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50"
        >
          Tutup
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default AnggotaKelasModal;
