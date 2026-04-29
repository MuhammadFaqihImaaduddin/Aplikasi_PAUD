// Lokasi: src/components/GuruForm.js

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import PropTypes from 'prop-types'; // <-- 1. TAMBAHKAN IMPORT PROPTYPES

const GuruForm = ({ isOpen, onClose, onSave, guruData, kelasData }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'teacher',
    kelas_id: ''
  });

  useEffect(() => {
    if (guruData) {
      setFormData({
        id: guruData.id,
        name: guruData.name || '',
        email: guruData.email || '',
        password: '', // Selalu kosong saat edit
        role: guruData.role || 'teacher',
        // Cari kelas pertama yang dipegang guru ini (karena dropdown ini single-select)
        kelas_id: kelasData?.find(k => k.user_id === guruData.id)?.id || ''
      });
    } else {
      setFormData({ name: '', email: '', password: '', role: 'teacher', kelas_id: '' });
    }
  }, [guruData, kelasData, isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  // --- LOGIKA FILTER KELAS ---
  const getAvailableKelas = () => {
    if (!kelasData) return [];

    return kelasData.filter(k => {
      // Tampilkan jika: 1. Belum ada wali kelas, ATAU 2. Wali kelasnya adalah guru yang sedang diedit
      const isBelumAdaWali = !k.user_id;
      const isMilikGuruIni = guruData && k.user_id === guruData.id;

      return isBelumAdaWali || isMilikGuruIni;
    });
  };

  const availableKelas = getAvailableKelas();

  if (!isOpen) return null;

  return (
    // --- 2. PERBAIKAN AKSESIBILITAS PADA DIV BACKDROP ---
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={onClose}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClose();
      }}
    >
      <div
        className="bg-white rounded-xl w-full max-w-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="presentation"
        onKeyDown={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b bg-gray-50">
          <h3 className="font-bold text-lg text-gray-800">
            {guruData ? 'Edit Data Pengguna' : 'Tambah Pengguna Baru'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* --- 3. PENAMBAHAN htmlFor DAN id PADA SEMUA LABEL/INPUT --- */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap <span className="text-red-500">*</span></label>
            <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Masukkan nama..." />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
            <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="email@paud.com" />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password {guruData ? <span className="text-xs text-gray-400 font-normal">(Kosongkan jika tidak diubah)</span> : <span className="text-red-500">*</span>}
            </label>
            <input id="password" type="password" name="password" value={formData.password} onChange={handleChange} required={!guruData} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Minimal 8 karakter..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Role <span className="text-red-500">*</span></label>
              <select id="role" name="role" value={formData.role} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                <option value="teacher">Guru</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Jika dia Guru, tampilkan pilihan Wali Kelas yang TERSEDIA */}
            {formData.role === 'teacher' && (
              <div>
                <label htmlFor="kelas_id" className="block text-sm font-medium text-gray-700 mb-1">Wali Kelas</label>
                <select id="kelas_id" name="kelas_id" value={formData.kelas_id} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                  <option value="">-- Tidak Pegang Kelas --</option>
                  {availableKelas.map(k => (
                    <option key={k.id} value={k.id}>{k.nama_kelas}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="pt-4 mt-2 border-t flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors">
              Batal
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors shadow-sm">
              Simpan Data
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};


GuruForm.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  guruData: PropTypes.object,
  kelasData: PropTypes.array,
};

export default GuruForm;
