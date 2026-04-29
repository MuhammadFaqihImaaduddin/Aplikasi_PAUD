// import React, { useState, useEffect } from 'react';
// import { CloudUpload as CloudUploadIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
// import CustomSelect from './CustomSelect';
// import { Select, MenuItem, Checkbox, ListItemText, OutlinedInput, InputLabel, FormControl, FormHelperText } from '@mui/material';
// import toast from 'react-hot-toast';

// // --- Komponen Helper ---
// const FormField = ({ label, children, required }) => (
//     <div>
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//             {label} {required && <span className="text-red-500">*</span>}
//         </label>
//         {children}
//     </div>
// );
// const TextInput = (props) => (
//     <input
//         {...props}
//         className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//     />
// );
// const TextAreaInput = (props) => (
//     <textarea
//         {...props}
//         className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//     />
// );

// // --- Opsi untuk Dropdown Waktu ---
// const hourOptions = Array.from({ length: 24 }, (_, i) => ({
//   value: String(i).padStart(2, '0'),
//   label: String(i).padStart(2, '0')
// }));
// // --- PERUBAHAN DI SINI ---
// // Opsi menit (per 5 menit) diganti menjadi 0-59
// const minuteOptions = Array.from({ length: 60 }, (_, i) => ({
//   value: String(i).padStart(2, '0'),
//   label: String(i).padStart(2, '0')
// }));


// const AnecdotalReportForm = ({ onSave, onBack, students, users, classes, editingReport }) => {
//   // State data umum (tambah report_time)
//   const [formData, setFormData] = useState({ user_id: '', class_id: '', report_date: '' });
//   // State siswa terpilih
//   const [selectedStudentIds, setSelectedStudentIds] = useState([]);
//   // State detail penilaian per siswa { studentId: { event_description: '', development_achievements: '', images: [], report_hour: '', report_minute: '' } }
//   const [studentDetails, setStudentDetails] = useState({});
//   // State siswa yang difilter
//   const [filteredStudents, setFilteredStudents] = useState([]);

//   // Efek untuk mengisi form saat mode edit
//   useEffect(() => {
//     if (editingReport) {
//       setFormData({
//         user_id: editingReport.user_id || '',
//         class_id: editingReport.class_id || '',
//         report_date: editingReport.report_date || '',
//       });
//       const studentId = editingReport.student_id;
//       setSelectedStudentIds(studentId ? [studentId] : []);

//       const anecdotalDetail = editingReport.anecdotal_report;
//       // Ambil waktu dari detail anekdot jika ada
//       const timeParts = anecdotalDetail?.report_time?.split(':') || [null, null];

//       setStudentDetails(studentId ? {
//           [studentId]: {
//               event_description: anecdotalDetail?.event_description || '',
//               development_achievements: anecdotalDetail?.development_achievements || '',
//               images: [], // Gambar tidak di-prefill
//               report_hour: timeParts[0] ? String(timeParts[0]).padStart(2, '0') : '',
//               report_minute: timeParts[1] ? String(timeParts[1]).padStart(2, '0') : '',
//           }
//       } : {});
//        if (editingReport.class_id && students) {
//         setFilteredStudents(students.filter(s => String(s.class_id) === String(editingReport.class_id)));
//       } else { setFilteredStudents([]); }
//     } else {
//       setFormData({ user_id: '', class_id: '', report_date: ''});
//       setSelectedStudentIds([]);
//       setStudentDetails({});
//       setFilteredStudents([]);
//     }
//   }, [editingReport, students, classes]);

//   // Efek untuk cascading dropdown
//   useEffect(() => {
//     if (editingReport) return;
//     if (formData.class_id && students) {
//         setFilteredStudents(students.filter(s => String(s.class_id) === String(formData.class_id)));
//     } else {
//         setFilteredStudents([]);
//     }
//     setSelectedStudentIds([]);
//     setStudentDetails({});
//   }, [formData.class_id, students, editingReport]);

//   const handleChange = (e) => {
//      setFormData({ ...formData, [e.target.name]: e.target.value });
//   };
//   const handleSelectChange = (name, value) => {
//      setFormData({ ...formData, [name]: value });
//    };

//   // Handler MultiSelect Siswa (update inisialisasi studentDetails)
//   const handleStudentMultiSelectChange = (event) => {
//     const { target: { value } } = event;
//     const currentSelectedIds = typeof value === 'string' ? value.split(',') : value;

//     if (!isEditing && currentSelectedIds.length > 3) {
//         toast.error('Anda hanya dapat memilih maksimal 3 siswa sekaligus.');
//         return;
//     }

//     setSelectedStudentIds(currentSelectedIds);

//     setStudentDetails(prevDetails => {
//         const newDetails = {};
//         currentSelectedIds.forEach(id => {
//             newDetails[id] = prevDetails[id] || { event_description: '', development_achievements: '', images: [], report_hour: '', report_minute: '' };
//         });
//         return newDetails;
//     });
//   };

//   // Handler BARU untuk mengubah detail per siswa
//   const handleStudentDetailChange = (studentId, fieldName, value) => {
//     setStudentDetails(prevDetails => ({
//       ...prevDetails,
//       [studentId]: {
//         ...prevDetails[studentId],
//         [fieldName]: value
//       }
//     }));
//   };

//    // Handler BARU untuk mengubah file per siswa
//   const handleStudentFileChange = (studentId, event) => {
//     const files = Array.from(event.target.files);
//     setStudentDetails(prevDetails => ({
//         ...prevDetails,
//         [studentId]: {
//             ...prevDetails[studentId],
//             images: files
//         }
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!isEditing && selectedStudentIds.length === 0) {
//         toast.error('Silakan pilih minimal satu siswa.');
//         return;
//      }
//     if (!isEditing && selectedStudentIds.length > 3) {
//         toast.error('Anda hanya dapat memilih maksimal 3 siswa sekaligus.');
//         return;
//     }

//     const data = new FormData();
//     data.append('report_type', 'anecdotal');
//     if (editingReport) {
//       data.append('_method', 'PUT');
//       data.append('student_id', selectedStudentIds[0]);
//     } else {
//        selectedStudentIds.forEach(id => data.append('student_ids[]', id));
//     }

//     // Kirim data umum
//     data.append('user_id', formData.user_id);
//     data.append('class_id', formData.class_id);
//     data.append('report_date', formData.report_date);

//     // Kirim detail per siswa sebagai JSON
//     const textDetails = {};
//     Object.entries(studentDetails).forEach(([id, details]) => {
//         // Validasi waktu sebelum menggabungkan
//         const hour = details.report_hour || '00';
//         const minute = details.report_minute || '00';
//         textDetails[id] = {
//             event_description: details.event_description,
//             development_achievements: details.development_achievements,
//             report_time: `${hour}:${minute}` // Gabungkan waktu
//         };
//     });
//     data.append('student_details', JSON.stringify(textDetails));

//     // Kirim file gambar per siswa dengan key unik
//     Object.entries(studentDetails).forEach(([id, details]) => {
//         (details.images || []).forEach((file, index) => {
//             data.append(`images[${id}][${index}]`, file, file.name); // Format array untuk backend
//         });
//     });

//     onSave(data, editingReport ? editingReport.id : null);
//   };

//   const isEditing = !!editingReport;
//   const userOptions = (users || []).map(u => ({ value: u.id, label: u.name }));
//   const classOptions = (classes || []).map(c => ({ value: c.id, label: c.name }));
//   const studentMultiOptions = filteredStudents;

//   return (
//     <div className="bg-white rounded-xl shadow-md p-6">
//         <form onSubmit={handleSubmit} className="space-y-8">
//             <h1 className="text-xl font-bold text-gray-800 border-b pb-4 mb-8">
//                 {isEditing ? `Perbarui Laporan Anekdot (${(students || []).find(s=>s.id === selectedStudentIds[0])?.name})` : 'Buat Laporan Catatan Anekdot'}
//             </h1>

//             {/* --- Data Umum --- */}
//              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <FormField label="Guru Penilai" required>
//                     <CustomSelect name="user_id" options={userOptions} value={formData.user_id} onChange={(e) => handleSelectChange('user_id', e.target.value)} placeholder="Pilih Guru" />
//                 </FormField>
//                 <FormField label="Tanggal Kejadian" required>
//                     <TextInput type="date" name="report_date" value={formData.report_date} onChange={handleChange} required />
//                 </FormField>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                  <FormField label="Kelas" required>
//                     <CustomSelect name="class_id" options={classOptions} value={formData.class_id} onChange={(e) => handleSelectChange('class_id', e.target.value)} placeholder="Pilih Kelas" disabled={isEditing}/>
//                 </FormField>
//                 <FormField label={isEditing ? "Siswa" : "Siswa (Maks. 3)"} required>
//                     <FormControl fullWidth variant="outlined" required disabled={!formData.class_id || isEditing}
//                         sx={{
//                             '& .MuiOutlinedInput-root': {
//                                 backgroundColor: !formData.class_id || isEditing ? '#e5e7eb' : '#f9fafb',
//                                 borderRadius: '0.5rem',
//                                 '& fieldset': { borderColor: '#d1d5db' },
//                                 '&:hover fieldset': { borderColor: '#9ca3af' },
//                                 '&.Mui-focused fieldset': { borderColor: '#4f46e5', borderWidth: '2px' },
//                             },
//                              '& .MuiInputLabel-root': { color: '#6b7280' },
//                              '& .MuiInputLabel-root.Mui-focused': { color: '#4f46e5' },
//                              ...( (!formData.class_id || isEditing) && {
//                                 backgroundColor: '#e5e7eb',
//                                 cursor: 'not-allowed',
//                                 '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d1d5db !important'},
//                              }),
//                         }}
//                     >
//                          <InputLabel id="student-multi-select-label">{!formData.class_id ? 'Pilih Kelas Dulu' : 'Pilih Siswa'}</InputLabel>
//                         <Select
//                             labelId="student-multi-select-label"
//                             id="student-multi-select"
//                             multiple={!isEditing}
//                             value={selectedStudentIds}
//                             onChange={handleStudentMultiSelectChange}
//                             input={<OutlinedInput label="Pilih Siswa" notched />}
//                             renderValue={(selected) => {
//                                  if (selected.length === 0) return <em className="text-gray-400">Pilih Siswa</em>;
//                                 if (selected.length > 2) return `${selected.length} siswa dipilih`;
//                                 return selected.map(id => (students || []).find(s => s.id === id)?.name).join(', ');
//                             }}
//                             MenuProps={{ PaperProps: { style: { maxHeight: 224 } } }}
//                             disabled={!formData.class_id || isEditing}
//                         >
//                             {studentMultiOptions.length === 0 && formData.class_id && !isEditing && (
//                                 <MenuItem disabled value="">
//                                     Tidak ada siswa di kelas ini.
//                                 </MenuItem>
//                             )}
//                             {studentMultiOptions.map((student) => (
//                                 <MenuItem key={student.id} value={student.id} disabled={!isEditing && selectedStudentIds.length >= 3 && selectedStudentIds.indexOf(student.id) === -1}>
//                                     {!isEditing && <Checkbox checked={selectedStudentIds.indexOf(student.id) > -1} />}
//                                     <ListItemText primary={student.name} />
//                                 </MenuItem>
//                             ))}
//                         </Select>
//                          {!isEditing && <FormHelperText>Pilih 1 hingga 3 siswa</FormHelperText>}
//                     </FormControl>
//                 </FormField>
//             </div>

//             {/* --- Seksi Penilaian Individual (DINAMIS) --- */}
//             {selectedStudentIds.map(studentId => {
//                 const studentName = (students || []).find(s => s.id === studentId)?.name || `Siswa ID ${studentId}`;
//                 const details = studentDetails[studentId] || { event_description: '', development_achievements: '', images: [], report_hour: '', report_minute: '' };
//                 const fileInputId = `file-upload-${studentId}`;

//                 return (
//                     <div key={studentId} className="border border-gray-200 rounded-lg p-6 space-y-6 mt-8 relative">
//                          <span className="absolute -top-3 left-4 bg-white px-2 text-sm font-medium text-gray-600">{studentName}</span>

//                          <FormField label="Waktu Kejadian (±)" required>
//                             <div className="flex items-center gap-2">
//                                 <CustomSelect
//                                     name={`report_hour_${studentId}`}
//                                     options={hourOptions}
//                                     value={details.report_hour}
//                                     onChange={(e) => handleStudentDetailChange(studentId, 'report_hour', e.target.value)}
//                                     placeholder="Jam"
//                                 />
//                                 <span className="font-bold text-gray-500">:</span>
//                                 <CustomSelect
//                                     name={`report_minute_${studentId}`}
//                                     options={minuteOptions}
//                                     value={details.report_minute}
//                                     onChange={(e) => handleStudentDetailChange(studentId, 'report_minute', e.target.value)}
//                                     placeholder="Menit"
//                                 />
//                             </div>
//                          </FormField>

//                         <FormField label="Deskripsi Peristiwa" required>
//                             <TextAreaInput rows="3" name={`event_description_${studentId}`} value={details.event_description} onChange={(e) => handleStudentDetailChange(studentId, 'event_description', e.target.value)} required placeholder="Apa yang terjadi pada anak ini?"/>
//                         </FormField>
//                         <FormField label="Analisis Capaian" required>
//                             <TextAreaInput rows="3" name={`development_achievements_${studentId}`} value={details.development_achievements} onChange={(e) => handleStudentDetailChange(studentId, 'development_achievements', e.target.value)} required placeholder="Capaian apa yang terlihat?"/>
//                         </FormField>
//                         <FormField label="Dokumentasi Siswa Ini">
//                            <div className="flex items-center gap-4">
//                                 <label htmlFor={fileInputId} className="cursor-pointer bg-gray-100 text-gray-700 font-semibold py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-200 transition-colors flex items-center gap-2">
//                                     <CloudUploadIcon style={{ fontSize: '1.25rem' }} />
//                                     <span>Pilih File</span>
//                                 </label>
//                                 <input id={fileInputId} type="file" name={`images_${studentId}`} hidden multiple onChange={(e) => handleStudentFileChange(studentId, e)} accept="image/*" />
//                                 {(details.images || []).length > 0 && (
//                                     <span className="text-sm text-gray-500">
//                                         {(details.images || []).length} file dipilih.
//                                     </span>
//                                 )}
//                             </div>
//                          </FormField>
//                     </div>
//                 );
//             })}

//             <div className="flex justify-between items-center pt-4 border-t mt-8">
//                  <button type="button" onClick={onBack} className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-800">
//                     <ArrowBackIcon style={{ fontSize: '1rem' }} />
//                     Kembali
//                 </button>
//                 <button
//                     type="submit"
//                     className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
//                 >
//                     {isEditing ? 'Simpan Perubahan' : 'Simpan Laporan'}
//                 </button>
//             </div>
//         </form>
//     </div>
//   );
// };

// export default AnecdotalReportForm;

