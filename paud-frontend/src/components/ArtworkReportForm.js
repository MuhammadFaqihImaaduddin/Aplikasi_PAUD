import React, { useState, useEffect } from 'react';
import { CloudUpload as CloudUploadIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import CustomSelect from './CustomSelect';
import PropTypes from 'prop-types'; // <-- 1. TAMBAHKAN IMPORT PROPTYPES

// --- Komponen Helper (Implementasi Lengkap) ---
const FormField = ({ label, children, required }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        {children}
    </div>
);

// --- 2. DEKLARASI PROPTYPES UNTUK FORM FIELD ---
FormField.propTypes = {
    label: PropTypes.node.isRequired,
    children: PropTypes.node.isRequired,
    required: PropTypes.bool,
};

const TextInput = (props) => (
    <input
        {...props}
        className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
    />
);

const TextAreaInput = (props) => (
    <textarea
        {...props}
        className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
    />
);


const ArtworkReportForm = ({ onSave, onBack, students, users, classes, editingReport }) => {
  const [formData, setFormData] = useState({
    student_id: '',
    user_id: '',
    class_id: '',
    report_date: '',
    artwork_title: '',
    artwork_description: '',
    development_achievements: '',
    images: [],
  });

  // State baru untuk menyimpan daftar siswa yang sudah difilter
  const [filteredStudents, setFilteredStudents] = useState([]);

  useEffect(() => {
    if (editingReport) {
      setFormData({
        student_id: editingReport.student_id || '',
        user_id: editingReport.user_id || '',
        class_id: editingReport.class_id || '',
        report_date: editingReport.report_date || '',
        artwork_title: editingReport.artwork_title || '',
        artwork_description: editingReport.artwork_description || '',
        development_achievements: editingReport.development_achievements || '',
        images: [],
      });
    } else {
      setFormData({ student_id: '', user_id: '', class_id: '', report_date: '', artwork_title: '', artwork_description: '', development_achievements: '', images: [] });
    }
  }, [editingReport]);

  // --- EFEK BARU UNTUK CASCADING DROPDOWN ---
  useEffect(() => {
    if (formData.class_id) {
        const newFilteredStudents = (students || []).filter(s => s.class_id === formData.class_id);
        setFilteredStudents(newFilteredStudents);
    } else {
        setFilteredStudents([]);
    }
    // Jangan reset student_id jika sedang dalam mode edit dan class_id tidak berubah
    if (!editingReport || (editingReport && editingReport.class_id !== formData.class_id)) {
        setFormData(prev => ({ ...prev, student_id: '' }));
    }
  }, [formData.class_id, students, editingReport]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, images: Array.from(e.target.files) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('report_type', 'artwork');

    if (editingReport) {
      data.append('_method', 'PUT');
    }

    for (const key in formData) {
      if (key === 'images') {
        formData.images.forEach((image) => data.append(`images[]`, image));
      } else {
        data.append(key, formData[key]);
      }
    }
    onSave(data, editingReport ? editingReport.id : null);
  };

  const isEditing = !!editingReport;

  // Siapkan data untuk semua dropdown
  const userOptions = (users || []).map(u => ({ value: u.id, label: u.name }));
  const classOptions = (classes || []).map(c => ({ value: c.id, label: c.name }));
  const studentOptions = filteredStudents.map(s => ({ value: s.id, label: s.name }));

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-8">
            <h1 className="text-xl font-bold text-gray-800 border-b pb-4 mb-8">
                {isEditing ? 'Perbarui Laporan Hasil Karya' : 'Buat Laporan Penilaian Hasil Karya'}
            </h1>

            {/* --- URUTAN FORM YANG BARU --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="Guru Penilai" required>
                    <CustomSelect
                        name="user_id"
                        options={userOptions}
                        value={formData.user_id}
                        onChange={(e) => handleSelectChange('user_id', e.target.value)}
                        placeholder="Pilih Guru"
                    />
                </FormField>
                <FormField label="Tanggal Penilaian" required>
                    <TextInput type="date" name="report_date" value={formData.report_date} onChange={handleChange} required />
                </FormField>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField label="Kelas" required>
                    <CustomSelect
                        name="class_id"
                        options={classOptions}
                        value={formData.class_id}
                        onChange={(e) => handleSelectChange('class_id', e.target.value)}
                        placeholder="Pilih Kelas"
                    />
                </FormField>
                <FormField label="Siswa" required>
                    <CustomSelect
                        name="student_id"
                        options={studentOptions}
                        value={formData.student_id}
                        onChange={(e) => handleSelectChange('student_id', e.target.value)}
                        placeholder="Pilih Kelas Terlebih Dahulu"
                        disabled={!formData.class_id}
                    />
                </FormField>
            </div>

            <FormField label="Nama Karya" required>
                <TextInput type="text" name="artwork_title" value={formData.artwork_title} onChange={handleChange} required placeholder="Contoh: Lukisan Pemandangan, Bangunan Balok..." />
            </FormField>

            <FormField label="Deskripsi Karya" required>
                <TextAreaInput rows="4" name="artwork_description" value={formData.artwork_description} onChange={handleChange} required placeholder="Jelaskan tentang karya yang dibuat anak..." />
            </FormField>

            <FormField label="Analisis Guru (Capaian Perkembangan)" required>
                <TextAreaInput rows="4" name="development_achievements" value={formData.development_achievements} onChange={handleChange} required placeholder="Capaian apa yang terlihat dari karya ini?"/>
            </FormField>

            <FormField label="Foto Karya (Opsional)">
                <div className="flex items-center gap-4">
                    <label htmlFor="file-upload" className="cursor-pointer bg-gray-100 text-gray-700 font-semibold py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-200 transition-colors flex items-center gap-2">
                        <CloudUploadIcon style={{ fontSize: '1.25rem' }} />
                        <span>Pilih File</span>
                    </label>
                    <input id="file-upload" type="file" name="images" hidden multiple onChange={handleFileChange} accept="image/*" />
                    {formData.images.length > 0 && (
                        <span className="text-sm text-gray-500">
                            {formData.images.length} file dipilih.
                        </span>
                    )}
                </div>
            </FormField>

            <div className="flex justify-between items-center pt-4 border-t mt-8">
                 <button type="button" onClick={onBack} className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-800">
                    <ArrowBackIcon style={{ fontSize: '1rem' }} />
                    Kembali
                </button>
                <button
                    type="submit"
                    className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
                >
                    {isEditing ? 'Simpan Perubahan' : 'Simpan Laporan'}
                </button>
            </div>
        </form>
    </div>
  );
};

// --- 3. DEKLARASI PROPTYPES UNTUK KOMPONEN UTAMA ---
ArtworkReportForm.propTypes = {
  onSave: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
  students: PropTypes.array.isRequired,
  users: PropTypes.array.isRequired,
  classes: PropTypes.array.isRequired,
  editingReport: PropTypes.object,
};

export default ArtworkReportForm;
