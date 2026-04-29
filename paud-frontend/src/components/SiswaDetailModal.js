// Lokasi file: src/components/SiswaDetailModal.js

import React from 'react';
import { X, User, Users, MapPin, Calendar, BookOpen } from 'lucide-react';
import PropTypes from 'prop-types'; // <-- 1. TAMBAHKAN IMPORT PROPTYPES

const SiswaDetailModal = ({ isOpen, onClose, siswaData }) => {
  if (!isOpen || !siswaData) return null;

  // Helper untuk format tanggal
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    // --- 2. PERBAIKAN AKSESIBILITAS PADA DIV BACKDROP MODAL ---
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={onClose}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClose();
      }}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="presentation"
        onKeyDown={(e) => e.stopPropagation()}
      >

        {/* Header Modal */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-white z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
              {siswaData.nama_siswa?.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">Detail Biodata Siswa</h2>
              <p className="text-sm text-gray-500 font-medium">{siswaData.nis ? `NIS: ${siswaData.nis}` : 'Belum memiliki NIS'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 bg-gray-50 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Konten Scrollable */}
        <div className="p-6 overflow-y-auto flex-1 bg-gray-50 space-y-6">

          {/* BAGIAN DATA ANAK */}
          <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm">
            <h4 className="flex items-center gap-2 text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 border-b pb-2">
              <User size={18} className="text-blue-500" /> Informasi Utama
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Nama Lengkap</span>
                <p className="font-medium text-gray-900">{siswaData.nama_siswa || '-'}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Nama Panggilan</span>
                <p className="font-medium text-gray-900">{siswaData.nama_panggilan || '-'}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Tempat, Tanggal Lahir</span>
                <p className="font-medium text-gray-900">{siswaData.tempat_lahir || '-'}, {formatDate(siswaData.tanggal_lahir)}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Jenis Kelamin</span>
                <p className="font-medium text-gray-900">{siswaData.jenis_kelamin === 'L' ? 'Laki-Laki' : 'Perempuan'}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Agama</span>
                <p className="font-medium text-gray-900">{siswaData.agama || '-'}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-1">Kelas Saat Ini</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-bold rounded-md border border-blue-100 inline-block mt-0.5">
                  {siswaData.kelas ? siswaData.kelas.nama_kelas : 'Belum Ditentukan'}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50 flex items-start gap-3">
              <Calendar size={18} className="text-gray-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-0.5">Tanggal Diterima / Masuk TK</span>
                <p className="font-medium text-gray-900">{formatDate(siswaData.tanggal_masuk)}</p>
              </div>
            </div>
            <div className="mt-3 flex items-start gap-3">
              <MapPin size={18} className="text-gray-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-0.5">Alamat Lengkap</span>
                <p className="font-medium text-gray-900">{siswaData.alamat || 'Alamat belum diisi.'}</p>
              </div>
            </div>
          </div>

          {/* BAGIAN DATA ORANG TUA */}
          <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm">
            <h4 className="flex items-center gap-2 text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 border-b pb-2">
              <Users size={18} className="text-purple-500" /> Data Orang Tua & Wali
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Ayah */}
              <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100">
                <h5 className="font-bold text-blue-800 mb-3 border-b border-blue-200/50 pb-1">Ayah Kandung</h5>
                <div className="space-y-2">
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Nama:</span> {siswaData.nama_ayah || '-'}</p>
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Pekerjaan:</span> {siswaData.pekerjaan_ayah || '-'}</p>
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Agama:</span> {siswaData.agama_ayah || '-'}</p>
                </div>
              </div>

              {/* Ibu */}
              <div className="bg-pink-50/50 p-4 rounded-lg border border-pink-100">
                <h5 className="font-bold text-pink-800 mb-3 border-b border-pink-200/50 pb-1">Ibu Kandung</h5>
                <div className="space-y-2">
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Nama:</span> {siswaData.nama_ibu || '-'}</p>
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Pekerjaan:</span> {siswaData.pekerjaan_ibu || '-'}</p>
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Agama:</span> {siswaData.agama_ibu || '-'}</p>
                </div>
              </div>
            </div>

            {/* Wali (Muncul jika nama wali diisi) */}
            {siswaData.nama_wali && (
              <div className="mt-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h5 className="font-bold text-gray-700 mb-3 border-b border-gray-200 pb-1">Wali Siswa</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Nama Wali:</span> {siswaData.nama_wali}</p>
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Pekerjaan:</span> {siswaData.pekerjaan_wali || '-'}</p>
                  <p className="text-sm"><span className="font-semibold text-gray-600 block text-xs">Agama:</span> {siswaData.agama_wali || '-'}</p>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-white shrink-0 flex justify-end">
          <button onClick={onClose} className="px-6 py-2.5 text-gray-700 font-bold bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
            Tutup Detail
          </button>
        </div>

      </div>
    </div>
  );
};


SiswaDetailModal.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  siswaData: PropTypes.object,
};

export default SiswaDetailModal;
