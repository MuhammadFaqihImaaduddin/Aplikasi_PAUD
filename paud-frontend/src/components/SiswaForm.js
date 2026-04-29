// Lokasi: src/components/SiswaForm.js

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';

const SiswaForm = ({ isOpen, onClose, onSave, siswaData, kelasData }) => {
  const [activeTab, setActiveTab] = useState('anak'); // 'anak' atau 'ortu'

  const [formData, setFormData] = useState({
    // --- Tab 1: Wajib ---
    nama_siswa: '', nama_panggilan: '', nis: '',
    tempat_lahir: '', tanggal_lahir: '',
    jenis_kelamin: 'L', agama: 'Islam', kelas_id: '',
    // --- Tab 2: Opsional ---
    alamat: '',
    nama_ayah: '', pekerjaan_ayah: '', agama_ayah: '',
    nama_ibu: '', pekerjaan_ibu: '', agama_ibu: '',
    nama_wali: '', pekerjaan_wali: '', agama_wali: ''
  });

  useEffect(() => {
    if (siswaData) {
      setFormData({
        id: siswaData.id,
        nama_siswa: siswaData.nama_siswa || '',
        nama_panggilan: siswaData.nama_panggilan || '',
        nis: siswaData.nis || '',
        tempat_lahir: siswaData.tempat_lahir || '',
        tanggal_lahir: siswaData.tanggal_lahir || '',
        jenis_kelamin: siswaData.jenis_kelamin || 'L',
        agama: siswaData.agama || 'Islam',
        kelas_id: siswaData.kelas_id || '',
        alamat: siswaData.alamat || '',
        nama_ayah: siswaData.nama_ayah || '',
        pekerjaan_ayah: siswaData.pekerjaan_ayah || '',
        agama_ayah: siswaData.agama_ayah || '',
        nama_ibu: siswaData.nama_ibu || '',
        pekerjaan_ibu: siswaData.pekerjaan_ibu || '',
        agama_ibu: siswaData.agama_ibu || '',
        nama_wali: siswaData.nama_wali || '',
        pekerjaan_wali: siswaData.pekerjaan_wali || '',
        agama_wali: siswaData.agama_wali || ''
      });
    } else {
      setFormData({
        nama_siswa: '', nama_panggilan: '', nis: '',
        tempat_lahir: '', tanggal_lahir: '',
        jenis_kelamin: 'L', agama: 'Islam', kelas_id: '',
        alamat: '',
        nama_ayah: '', pekerjaan_ayah: '', agama_ayah: '',
        nama_ibu: '', pekerjaan_ibu: '', agama_ibu: '',
        nama_wali: '', pekerjaan_wali: '', agama_wali: ''
      });
    }
  }, [siswaData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClose();
      }}
    >
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
        role="presentation"
        onKeyDown={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="p-5 border-b flex justify-between items-center bg-white rounded-t-xl shrink-0">
          <h2 className="text-xl font-bold text-gray-800">{siswaData ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b bg-gray-50/50 shrink-0">
          <button type="button" onClick={() => setActiveTab('anak')} className={`flex-1 py-3 text-sm font-bold transition-all ${activeTab === 'anak' ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-500 hover:bg-gray-100'}`}>Data Diri Anak</button>
          <button type="button" onClick={() => setActiveTab('ortu')} className={`flex-1 py-3 text-sm font-bold transition-all ${activeTab === 'ortu' ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-500 hover:bg-gray-100'}`}>Data Orang Tua / Wali</button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 flex-1 bg-white">
          <div className="space-y-6">

            {/* TAB 1: DATA ANAK */}
            <div className={activeTab === 'anak' ? 'block space-y-6' : 'hidden'}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">

                  {/* --- PERBAIKAN: Input dibungkus langsung di dalam Label --- */}
                  <div>
                    <label htmlFor="nama_siswa" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Nama Lengkap <span className="text-red-500">*</span></span>
                      <input id="nama_siswa" type="text" name="nama_siswa" value={formData.nama_siswa} onChange={handleChange} required className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-800 font-normal" placeholder="Masukkan nama lengkap..." />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="nama_panggilan" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Nama Panggilan</span>
                      <input id="nama_panggilan" type="text" name="nama_panggilan" value={formData.nama_panggilan} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-800 font-normal" />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="nis" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">NIS</span>
                      <input id="nis" type="text" name="nis" value={formData.nis} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-800 font-normal" />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="kelas_id" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Kelas <span className="text-red-500">*</span></span>
                      <select id="kelas_id" name="kelas_id" value={formData.kelas_id} onChange={handleChange} required className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-sm text-gray-800 font-normal">
                        <option value="">-- Pilih Kelas --</option>
                        {kelasData.map((k) => (<option key={k.id} value={k.id}>{k.nama_kelas}</option>))}
                      </select>
                    </label>
                  </div>

                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="tempat_lahir" className="block w-full cursor-pointer">
                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Tempat Lahir</span>
                        <input id="tempat_lahir" type="text" name="tempat_lahir" value={formData.tempat_lahir} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-800 font-normal" />
                      </label>
                    </div>
                    <div>
                      <label htmlFor="tanggal_lahir" className="block w-full cursor-pointer">
                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Tgl Lahir</span>
                        <input id="tanggal_lahir" type="date" name="tanggal_lahir" value={formData.tanggal_lahir} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-800 font-normal" />
                      </label>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="jenis_kelamin" className="block w-full cursor-pointer">
                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Jenis Kelamin</span>
                        <select id="jenis_kelamin" name="jenis_kelamin" value={formData.jenis_kelamin} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-sm text-gray-800 font-normal">
                          <option value="L">Laki-Laki</option>
                          <option value="P">Perempuan</option>
                        </select>
                      </label>
                    </div>
                    <div>
                      <label htmlFor="agama" className="block w-full cursor-pointer">
                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Agama</span>
                        <select id="agama" name="agama" value={formData.agama} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-sm text-gray-800 font-normal">
                          <option value="Islam">Islam</option>
                          <option value="Kristen">Kristen</option>
                          <option value="Katolik">Katolik</option>
                          <option value="Hindu">Hindu</option>
                          <option value="Buddha">Buddha</option>
                          <option value="Konghucu">Konghucu</option>
                        </select>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="alamat" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Alamat Domisili</span>
                      <textarea id="alamat" name="alamat" value={formData.alamat} onChange={handleChange} rows="3" className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-800 font-normal" placeholder="Jl. Contoh No. 123..."></textarea>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* TAB 2: DATA ORANG TUA */}
            <div className={activeTab === 'ortu' ? 'block space-y-6' : 'hidden'}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Ayah */}
                <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl space-y-4">
                  <h4 className="font-bold text-blue-700 border-b border-blue-200 pb-1 mb-2">Data Ayah</h4>
                  <div>
                    <label htmlFor="nama_ayah" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Nama Ayah</span>
                      <input id="nama_ayah" type="text" name="nama_ayah" value={formData.nama_ayah} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal" />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="pekerjaan_ayah" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pekerjaan Ayah</span>
                      <input id="pekerjaan_ayah" type="text" name="pekerjaan_ayah" value={formData.pekerjaan_ayah} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal" />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="agama_ayah" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Agama Ayah</span>
                      <select id="agama_ayah" name="agama_ayah" value={formData.agama_ayah} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal">
                        <option value="">-- Pilih Agama --</option>
                        <option value="Islam">Islam</option>
                        <option value="Kristen">Kristen</option>
                        <option value="Katolik">Katolik</option>
                        <option value="Hindu">Hindu</option>
                        <option value="Buddha">Buddha</option>
                        <option value="Konghucu">Konghucu</option>
                      </select>
                    </label>
                  </div>
                </div>

                {/* Ibu */}
                <div className="p-4 bg-pink-50/50 border border-pink-100 rounded-xl space-y-4">
                  <h4 className="font-bold text-pink-700 border-b border-pink-200 pb-1 mb-2">Data Ibu</h4>
                  <div>
                    <label htmlFor="nama_ibu" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Nama Ibu</span>
                      <input id="nama_ibu" type="text" name="nama_ibu" value={formData.nama_ibu} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal" />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="pekerjaan_ibu" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pekerjaan Ibu</span>
                      <input id="pekerjaan_ibu" type="text" name="pekerjaan_ibu" value={formData.pekerjaan_ibu} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal" />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="agama_ibu" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Agama Ibu</span>
                      <select id="agama_ibu" name="agama_ibu" value={formData.agama_ibu} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal">
                        <option value="">-- Pilih Agama --</option>
                        <option value="Islam">Islam</option>
                        <option value="Kristen">Kristen</option>
                        <option value="Katolik">Katolik</option>
                        <option value="Hindu">Hindu</option>
                        <option value="Buddha">Buddha</option>
                        <option value="Konghucu">Konghucu</option>
                      </select>
                    </label>
                  </div>
                </div>

                {/* Wali */}
                <div className="p-4 bg-gray-50/50 border border-gray-200 rounded-xl space-y-4 md:col-span-2">
                  <h4 className="font-bold text-gray-700 border-b border-gray-200 pb-1 mb-2">Data Wali (Opsional)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="nama_wali" className="block w-full cursor-pointer">
                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Nama Wali</span>
                        <input id="nama_wali" type="text" name="nama_wali" value={formData.nama_wali} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal" />
                      </label>
                    </div>
                    <div>
                      <label htmlFor="pekerjaan_wali" className="block w-full cursor-pointer">
                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pekerjaan Wali</span>
                        <input id="pekerjaan_wali" type="text" name="pekerjaan_wali" value={formData.pekerjaan_wali} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal" />
                      </label>
                    </div>
                    <div>
                      <label htmlFor="agama_wali" className="block w-full cursor-pointer">
                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Agama Wali</span>
                        <select id="agama_wali" name="agama_wali" value={formData.agama_wali} onChange={handleChange} className="w-full p-2.5 border border-gray-300 rounded-lg bg-white outline-none text-sm text-gray-800 font-normal">
                          <option value="">-- Pilih Agama --</option>
                          <option value="Islam">Islam</option>
                          <option value="Kristen">Kristen</option>
                          <option value="Katolik">Katolik</option>
                          <option value="Hindu">Hindu</option>
                          <option value="Buddha">Buddha</option>
                          <option value="Konghucu">Konghucu</option>
                        </select>
                      </label>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
          <div className="h-4"></div>
        </form>

        {/* Footer Actions */}
        <div className="p-4 border-t bg-white rounded-b-xl shrink-0 flex justify-between items-center">
          <p className="text-xs text-gray-500"><span className="text-red-500">*</span> Wajib diisi</p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
            <button type="button" onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg text-sm font-bold transition-colors shadow-sm">Simpan Data Siswa</button>
          </div>
        </div>
      </div>
    </div>
  );
};

SiswaForm.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  siswaData: PropTypes.object,
  kelasData: PropTypes.array.isRequired,
};

export default SiswaForm;
