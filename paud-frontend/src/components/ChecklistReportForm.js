import React, { useState, useEffect } from 'react';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import CustomSelect from './CustomSelect';

// --- Komponen Helper ---
const FormField = ({ label, children }) => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
        <label className="text-sm font-medium text-gray-700 md:text-right md:pt-3">
            {label}
        </label>
        <div className="md:col-span-3">
            {children}
        </div>
    </div>
);

const TextInput = (props) => (
    <input
        {...props}
        className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
    />
);

// --- Data untuk Ceklis Perkembangan (Contoh) ---
const checklistData = {
  "Motorik Kasar": [
    { id: 'mk_1', label: 'Berlari dengan seimbang' },
    { id: 'mk_2', label: 'Melompat dengan dua kaki' },
    { id: 'mk_3', label: 'Melempar dan menangkap bola besar' },
  ],
  "Sosial-Emosional": [
    { id: 'se_1', label: 'Bermain secara kooperatif dengan teman' },
    { id: 'se_2', label: 'Menunjukkan empati terhadap orang lain' },
    { id: 'se_3', label: 'Mengelola emosi saat merasa frustrasi' },
  ],
  "Kognitif": [
      { id: 'kg_1', label: 'Mengenali bentuk dasar (lingkaran, kotak, segitiga)' },
      { id: 'kg_2', label: 'Menghitung benda secara konsisten hingga 10' },
      { id: 'kg_3', label: 'Menyebutkan beberapa warna primer' },
  ]
};

const ChecklistReportForm = ({ onSave, onBack, students, users, editingReport }) => {
  const [formData, setFormData] = useState({
    student_id: '',
    user_id: '',
    report_date: '',
    checklist_results: {}, // State untuk menyimpan hasil ceklis
    notes: '' // Catatan tambahan
  });

  useEffect(() => {
    if (editingReport) {
      setFormData({
        student_id: editingReport.student_id || '',
        user_id: editingReport.user_id || '',
        report_date: editingReport.report_date || '',
        checklist_results: JSON.parse(editingReport.checklist_results || '{}'),
        notes: editingReport.notes || ''
      });
    } else {
       setFormData({
        student_id: '', user_id: '', report_date: '', checklist_results: {}, notes: ''
      });
    }
  }, [editingReport]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleChecklistChange = (e) => {
    setFormData({
      ...formData,
      checklist_results: {
        ...formData.checklist_results,
        [e.target.name]: e.target.checked,
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('report_type', 'checklist');
    if (editingReport) {
      data.append('_method', 'PUT');
    }
    // Kirim semua data kecuali checklist_results
    for (const key in formData) {
      if (key !== 'checklist_results') {
        data.append(key, formData[key]);
      }
    }
    // Kirim hasil ceklis sebagai JSON string
    data.append('checklist_results', JSON.stringify(formData.checklist_results));

    onSave(data, editingReport ? editingReport.id : null);
  };

  const isEditing = !!editingReport;
  const studentOptions = (students || []).map(s => ({ value: s.id, label: s.name }));
  const userOptions = (users || []).map(u => ({ value: u.id, label: u.name }));

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <form onSubmit={handleSubmit} className="space-y-8">
        <h1 className="text-xl font-bold text-gray-800 border-b pb-4 mb-8">
          {isEditing ? 'Perbarui Laporan Ceklis Perkembangan' : 'Buat Laporan Ceklis Perkembangan'}
        </h1>

        {/* --- Seksi Subjek --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Siswa">
                <CustomSelect name="student_id" options={studentOptions} value={formData.student_id} onChange={(e) => handleSelectChange('student_id', e.target.value)} placeholder="Pilih Siswa" />
            </FormField>
            <FormField label="Guru Penilai">
                <CustomSelect name="user_id" options={userOptions} value={formData.user_id} onChange={(e) => handleSelectChange('user_id', e.target.value)} placeholder="Pilih Guru" />
            </FormField>
        </div>
        <FormField label="Tanggal Penilaian">
            <TextInput type="date" name="report_date" value={formData.report_date} onChange={handleChange} required />
        </FormField>

        {/* --- Bagian Ceklis --- */}
        {Object.entries(checklistData).map(([category, items]) => (
            <div key={category}>
                <h3 className="text-md font-semibold text-gray-700 mb-4 border-t pt-4">{category}</h3>
                <div className="space-y-3 pl-4">
                    {items.map(item => (
                        <label key={item.id} className="flex items-center">
                            <input
                                type="checkbox"
                                name={item.id}
                                checked={!!formData.checklist_results[item.id]}
                                onChange={handleChecklistChange}
                                className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="ml-3 text-sm text-gray-600">{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>
        ))}

        <FormField label="Catatan Tambahan">
            <textarea name="notes" rows="4" value={formData.notes} onChange={handleChange} placeholder="Catatan opsional dari guru..." className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"></textarea>
        </FormField>

        {/* Tombol Aksi */}
        <div className="flex justify-between items-center pt-4 border-t mt-8">
            <button type="button" onClick={onBack} className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-800">
                <ArrowBackIcon style={{ fontSize: '1rem' }} />
                Kembali
            </button>
            <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition">
                {isEditing ? 'Simpan Perubahan' : 'Simpan Laporan'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default ChecklistReportForm;

