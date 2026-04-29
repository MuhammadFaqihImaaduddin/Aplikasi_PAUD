import React, { useState, useRef, useEffect } from 'react';
import { Edit, Delete, GroupAdd, Check, Close, DeleteSweep, Visibility } from '@mui/icons-material';
import AnggotaKelasModal from './AnggotaKelasModal';
import PropTypes from 'prop-types';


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


const KelasCard = ({
  item,
  allGuru,
  onDelete,
  onOpenModal,
  onOpenAssignModal,
  onUnassignSiswa,
  isEditing,
  onEditClick,
  onClose,
}) => {

  // State internal untuk checkbox (ini sudah benar)
  const [siswaTerpilih, setSiswaTerpilih] = useState({});
  const [isListOpen, setIsListOpen] = useState(false);
  const cardRef = useRef(null); // Ref untuk "click outside"

  const waliKelas = allGuru.find(u => u.id === item.user_id);
  const siswaDiKelas = item.siswa || [];
  const jumlahTerpilih = Object.keys(siswaTerpilih).length;

  // --- LOGIKA "CLICK OUTSIDE" ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        onClose();
      }
    };
    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isEditing, onClose]);

  // --- FUNGSI DIPERBAIKI ---

  // 1. MEMPERBAIKI "CENTANG TIDAK BISA DIKLIK"
  const handleSiswaCheck = (siswaId) => {
    setSiswaTerpilih((prev) => {
      const newState = { ...prev };
      if (newState[siswaId]) {
        delete newState[siswaId];
      } else {
        newState[siswaId] = true;
      }
      return newState;
    });
  };

  // 2. MEMPERBAIKI "TOMBOL KELUARKAN"
  const handleKeluarkanSiswa = () => {
    const siswaIds = Object.keys(siswaTerpilih);
    onUnassignSiswa(siswaIds);
    onClose();
    setSiswaTerpilih({});
  };

  // 3. MEMPERBAIKI "TOMBOL SELESAI"
  const handleSelesaiEdit = () => {
    onClose();
    setSiswaTerpilih({});
  };

  const handleOpenSiswaList = () => setIsListOpen(true);
  const handleCloseSiswaList = () => setIsListOpen(false);

  return (
    <>
      {/* Tambahkan ref ke div terluar */}
      <div ref={cardRef} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
        {/* Header Kartu (Info Kelas & Edit/Hapus Kelas) */}
        <div className="p-5 border-b border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-800">{item.nama_kelas}</h2>
              <span className="text-sm text-gray-500">Tingkat {item.tingkat}</span>
            </div>
            <div>
              <button onClick={() => onOpenModal(item)} className="text-gray-400 hover:text-blue-600 p-2 transition-colors" title="Edit Kelas">
                  <Edit style={{ fontSize: '1.25rem' }} />
              </button>
              <button onClick={() => onDelete(item.id)} className="text-gray-400 hover:text-red-600 p-2 transition-colors" title="Hapus Kelas">
                  <Delete style={{ fontSize: '1.25rem' }} />
              </button>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Wali Kelas: <span className="font-medium">{waliKelas ? waliKelas.name : 'Belum Diatur'}</span>
          </p>
        </div>

        {/* Badan Kartu (Daftar Siswa Interaktif) */}
        <div className="p-5 flex-grow">
          <h4 className="font-semibold text-gray-700 mb-3">
            Anggota Kelas ({siswaDiKelas.length}):
          </h4>

          {isEditing ? (
            // --- TAMPILAN MODE EDIT ---
            <div className="max-h-48 overflow-y-auto pr-2">
              {siswaDiKelas.length > 0 ? (
                <ul className="space-y-2">
                  {siswaDiKelas.map(siswa => (
                    <li key={siswa.id} className="flex items-center justify-between text-gray-600 text-sm">
                      <label htmlFor={`check-${item.id}-${siswa.id}`} className="flex items-center cursor-pointer w-full">
                        <input
                          type="checkbox"
                          id={`check-${item.id}-${siswa.id}`}
                          checked={Boolean(siswaTerpilih[siswa.id])}
                          onChange={() => handleSiswaCheck(siswa.id)}
                          className="h-5 w-5 text-red-600 border-gray-300 rounded focus:ring-red-500"
                        />
                        <span className="ml-3 truncate">{siswa.nama_siswa}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="italic text-gray-400">Belum ada siswa</p>
              )}
            </div>
          ) : (
            // --- TAMPILAN MODE LIHAT (Avatar Stacking) ---
            <button
              type="button"
              className="flex items-center justify-between w-full p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition"
              onClick={handleOpenSiswaList}
              title="Lihat daftar anggota kelas"
            >
              {/* Bagian Kiri: Tumpukan Avatar */}
              {siswaDiKelas.length > 0 ? (
                <div className="flex items-center space-x-[-8px]">
                  {siswaDiKelas.slice(0, 6).map((siswa, index) => (
                    <div
                      key={siswa.id}
                      title={siswa.nama_siswa}
                      className={`w-9 h-9 rounded-full ${avatarColors[index % avatarColors.length]} border-2 border-white flex items-center justify-center font-bold text-xs`}
                    >
                      {getInitials(siswa.nama_siswa)}
                    </div>
                  ))}
                  {siswaDiKelas.length > 6 && (
                    <div
                      className="w-9 h-9 rounded-full bg-gray-200 text-gray-700 border-2 border-white flex items-center justify-center font-bold text-xs"
                      title={`${siswaDiKelas.length - 6} siswa lainnya`}
                    >
                      +{siswaDiKelas.length - 6}
                    </div>
                  )}
                </div>
              ) : (
                <p className="italic text-gray-400">Belum ada siswa</p>
              )}
              {/* Bagian Kanan: Ikon "Lihat" */}
              <Visibility className="text-gray-400" style={{ fontSize: '1.25rem' }} />
            </button>
          )}
        </div>

        {/* Footer Kartu (Tombol Aksi) */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 mt-auto grid grid-cols-2 gap-3">
          {isEditing ? (
            <>
              <button onClick={handleKeluarkanSiswa} disabled={jumlahTerpilih === 0} className="w-full flex items-center justify-center gap-2 bg-red-100 text-red-700 font-medium py-2 px-3 rounded-lg hover:bg-red-200 transition disabled:bg-gray-200 disabled:text-gray-400">
                <DeleteSweep style={{ fontSize: '1.25rem' }} />
                <span>Keluarkan ({jumlahTerpilih})</span>
              </button>
              <button onClick={handleSelesaiEdit} className="w-full flex items-center justify-center gap-2 bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded-lg hover:bg-gray-300 transition">
                <Close style={{ fontSize: '1.25rem' }} />
                <span>Selesai</span>
              </button>
            </>
            ) : (
            <>
                <button onClick={() => onOpenAssignModal(item)} className="w-full flex items-center justify-center gap-2 bg-green-100 text-green-700 font-medium py-2 px-3 rounded-lg hover:bg-green-200 transition">
                    <GroupAdd style={{ fontSize: '1.25rem' }} />
                    <span>Tambah Siswa</span>
                </button>
                <button onClick={onEditClick} className="w-full flex items-center justify-center gap-2 bg-yellow-100 text-yellow-800 font-medium py-2 px-3 rounded-lg hover:bg-yellow-200 transition">
                    <Edit style={{ fontSize: '1.25rem' }} />
                    <span>Edit Siswa</span>
                </button>
            </>
          )}
        </div>
     </div>

      {/* Modal Daftar Siswa (tidak berubah) */}
      <AnggotaKelasModal
        open={isListOpen}
        onClose={handleCloseSiswaList}
        siswaList={siswaDiKelas}
        namaKelas={item.nama_kelas}
        waliKelasNama={waliKelas ? waliKelas.name : 'Belum Diatur'}
      />
    </>
  );
};



KelasCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    nama_kelas: PropTypes.string.isRequired,
    tingkat: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    user_id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    siswa: PropTypes.array,
  }).isRequired,
  allGuru: PropTypes.array.isRequired,
  onDelete: PropTypes.func.isRequired,
  onOpenModal: PropTypes.func.isRequired,
  onOpenAssignModal: PropTypes.func.isRequired,
  onUnassignSiswa: PropTypes.func.isRequired,
  isEditing: PropTypes.bool.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default KelasCard;
