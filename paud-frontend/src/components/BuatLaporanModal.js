// Lokasi: src/components/BuatLaporanModal.js

import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';

// --- Ikon-ikon ---
const IconAnekdot = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-12 md:w-12 text-blue-600 mb-3 md:mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);
const IconHasilKarya = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-12 md:w-12 text-pink-600 mb-3 md:mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);
const IconCeklis = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-12 md:w-12 text-green-600 mb-3 md:mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);
const ChevronIcon = ({ isOpen }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 text-gray-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

const RatingScale = ({ indicatorId, onChange, value }) => {
  const ratings = [
    { label: 'BB', color: 'bg-red-500', hover: 'hover:bg-red-600' },
    { label: 'MB', color: 'bg-yellow-500', hover: 'hover:bg-yellow-600' },
    { label: 'BSH', color: 'bg-blue-500', hover: 'hover:bg-blue-600' },
    { label: 'BSB', color: 'bg-green-500', hover: 'hover:bg-green-600' },
  ];

  return (
    <div className="flex-shrink-0 flex space-x-1 mt-3 sm:mt-0" role="group" aria-label={`Rating untuk indikator ${indicatorId}`}>
      {ratings.map((rating) => (
        <button
          key={rating.label}
          type="button"
          onClick={() => onChange(indicatorId, rating.label)}
          aria-pressed={value === rating.label}
          className={`w-10 h-10 rounded-md text-white font-bold text-sm transition ${value === rating.label ? `${rating.color} shadow-md` : `bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200`}`}
        >
          {rating.label}
        </button>
      ))}
    </div>
  );
};

const ChecklistAccordionItem = ({ elemen, onRatingChange, ratings }) => {
  const [isOpen, setIsOpen] = useState(false);
  const accordionId = `accordion-${elemen.id}`;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div
        className="flex justify-between items-center p-4 md:p-5 cursor-pointer hover:bg-gray-50 transition duration-200"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        aria-expanded={isOpen}
        aria-controls={accordionId}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
      >
        <h3 className="text-base md:text-lg font-semibold text-gray-700 leading-tight pr-4">{elemen.nama_elemen}</h3>
        <ChevronIcon isOpen={isOpen} />
      </div>
      <div
        id={accordionId}
        className={`transition-all duration-500 overflow-hidden ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="p-4 md:p-5 border-t border-gray-200 bg-gray-50/50">
          <p className="text-sm text-gray-600 mb-4 italic">{elemen.deskripsi}</p>
          <ul className="space-y-3">
            {elemen.tujuan_pembelajaran.map(tujuan => (
              <li key={tujuan.id} className="flex flex-col sm:flex-row justify-between sm:items-center p-3 md:p-4 bg-white rounded-md border border-gray-200 shadow-sm">
                <span className="text-gray-700 text-sm md:text-base sm:mr-4">{tujuan.deskripsi}</span>
                <RatingScale indicatorId={tujuan.id} onChange={onRatingChange} value={ratings[tujuan.id]} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

function BuatLaporanModal({ siswa, guru, kelas, silabusData, onClose, onSubmitReport }) {
  const [step, setStep] = useState('selection');
  const [selectedType, setSelectedType] = useState(null);

  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [anekdotPeristiwa, setAnekdotPeristiwa] = useState('');
  const [anekdotCapaian, setAnekdotCapaian] = useState('');
  const [anekdotFoto, setAnekdotFoto] = useState(null);
  const [karyaJudul, setKaryaJudul] = useState('');
  const [karyaDeskripsi, setKaryaDeskripsi] = useState('');
  const [karyaCapaian, setKaryaCapaian] = useState('');
  const [karyaFoto, setKaryaFoto] = useState(null);
  const [checklistRatings, setChecklistRatings] = useState({});
  const [checklistCatatan, setChecklistCatatan] = useState('');

  const handleRatingChange = (tujuanId, rating) => { setChecklistRatings(prev => ({ ...prev, [tujuanId]: rating })); };
  const handleSelectType = (type) => { setSelectedType(type); setStep('form'); };

  const handleSubmit = (e) => {
    e.preventDefault();
    const baseData = { siswa_id: siswa.id, kelas_id: kelas.id, user_id: guru.id, tanggal_laporan: tanggal };
    let formData = new FormData();
    for (const key in baseData) { formData.append(key, baseData[key]); }

    let reportTypeSlug = '';
    if (selectedType === 'Catatan Anekdot') {
      reportTypeSlug = 'anekdot'; formData.append('peristiwa', anekdotPeristiwa); formData.append('capaian', anekdotCapaian); if (anekdotFoto) formData.append('foto', anekdotFoto);
    } else if (selectedType === 'Penilaian Hasil Karya') {
      reportTypeSlug = 'karya'; formData.append('judul_karya', karyaJudul); formData.append('deskripsi_karya', karyaDeskripsi); formData.append('capaian', karyaCapaian); if (karyaFoto) formData.append('foto', karyaFoto);
    } else if (selectedType === 'Ceklis Perkembangan') {
      reportTypeSlug = 'checklist'; formData.append('catatan', checklistCatatan); formData.append('ratings', JSON.stringify(checklistRatings));
    }
    onSubmitReport(reportTypeSlug, formData);
  };

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    <>
      {step === 'selection' && (
        <div className="fixed inset-0 bg-gray-50 z-[100] p-4 md:p-6 overflow-y-auto flex flex-col md:items-center md:justify-center">
          <div className="w-full max-w-4xl bg-transparent flex flex-col pt-2 md:pt-0">
            <button onClick={onClose} className="flex items-center w-fit text-sm font-medium text-gray-600 hover:text-gray-900 mb-6 bg-white md:bg-transparent px-4 py-2 md:p-0 rounded-lg shadow-sm md:shadow-none border border-gray-200 md:border-none transition-colors">
              <ArrowLeftIcon /> Kembali
            </button>

            <div className="bg-transparent rounded-2xl">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 leading-tight">Pilih Jenis Laporan</h1>
              <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8">
                Siswa: <strong className="text-blue-600 bg-blue-50 px-2.5 py-1 rounded border border-blue-100">{siswa.nama_siswa}</strong>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                <button onClick={() => handleSelectType('Catatan Anekdot')} className="flex md:flex-col items-center md:justify-center text-left md:text-center bg-white rounded-xl shadow-sm border border-gray-200 p-5 md:p-8 hover:border-blue-500 hover:shadow-md transition-all group">
                  <div className="mr-4 md:mr-0 shrink-0 transform group-hover:scale-110 transition-transform"><IconAnekdot /></div>
                  <div><h2 className="text-lg md:text-xl font-bold text-gray-800">Catatan Anekdot</h2><p className="text-gray-500 text-xs md:text-sm mt-1 md:mt-2">Peristiwa/perilaku penting</p></div>
                </button>
                <button onClick={() => handleSelectType('Penilaian Hasil Karya')} className="flex md:flex-col items-center md:justify-center text-left md:text-center bg-white rounded-xl shadow-sm border border-gray-200 p-5 md:p-8 hover:border-pink-500 hover:shadow-md transition-all group">
                  <div className="mr-4 md:mr-0 shrink-0 transform group-hover:scale-110 transition-transform"><IconHasilKarya /></div>
                  <div><h2 className="text-lg md:text-xl font-bold text-gray-800">Hasil Karya</h2><p className="text-gray-500 text-xs md:text-sm mt-1 md:mt-2">Penilaian proyek siswa</p></div>
                </button>
                <button onClick={() => handleSelectType('Ceklis Perkembangan')} className="flex md:flex-col items-center md:justify-center text-left md:text-center bg-white rounded-xl shadow-sm border border-gray-200 p-5 md:p-8 hover:border-green-500 hover:shadow-md transition-all group">
                  <div className="mr-4 md:mr-0 shrink-0 transform group-hover:scale-110 transition-transform"><IconCeklis /></div>
                  <div><h2 className="text-lg md:text-xl font-bold text-gray-800">Ceklis Perkembangan</h2><p className="text-gray-500 text-xs md:text-sm mt-1 md:mt-2">Pantau capaian standar</p></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 'form' && (
        <div className="fixed inset-0 bg-gray-50/95 backdrop-blur-sm z-[100] p-0 md:p-6 overflow-y-auto flex items-start justify-center">
          <div className="w-full max-w-3xl bg-white md:rounded-2xl shadow-2xl min-h-screen md:min-h-0 md:my-8 flex flex-col border border-gray-200">

            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 md:p-6 z-10 flex flex-col gap-4 shadow-sm md:rounded-t-2xl">
              <button onClick={() => setStep('selection')} className="flex items-center w-fit text-sm font-medium text-gray-500 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200 transition-colors">
                <ArrowLeftIcon /> Ganti Laporan
              </button>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-800 leading-tight">Buat {selectedType}</h1>
                <p className="text-sm text-gray-500 mt-1">Siswa: <span className="font-semibold text-gray-700">{siswa.nama_siswa}</span></p>
              </div>
            </div>

            <div className="p-4 md:p-8 flex-1">
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Info Dasar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div>
                    <label htmlFor="tanggal_laporan" className="block w-full cursor-pointer">
                      <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Tanggal <span className="text-red-500">*</span></span>
                      <input id="tanggal_laporan" type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} required className="w-full p-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm" />
                    </label>
                  </div>
                  <div>
                    <label htmlFor="guru_penilai" className="block w-full cursor-not-allowed">
                      <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Guru Penilai</span>
                      <input id="guru_penilai" type="text" value={guru?.name || 'Loading...'} disabled className="w-full p-2.5 bg-gray-100 border border-transparent rounded-lg text-gray-500 text-sm font-medium" />
                    </label>
                  </div>
                </div>

                {/* Form Anekdot */}
                {selectedType === 'Catatan Anekdot' && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="anekdot_peristiwa" className="block w-full cursor-pointer">
                        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Peristiwa yang Diamati <span className="text-red-500">*</span></span>
                        <textarea id="anekdot_peristiwa" rows={4} required value={anekdotPeristiwa} onChange={(e) => setAnekdotPeristiwa(e.target.value)} className="w-full p-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Contoh: Alisa terlihat membantu temannya..."></textarea>
                      </label>
                    </div>
                    <div>
                      <label htmlFor="anekdot_capaian" className="block w-full cursor-pointer">
                        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Capaian Perkembangan <span className="text-red-500">*</span></span>
                        <textarea id="anekdot_capaian" rows={3} required value={anekdotCapaian} onChange={(e) => setAnekdotCapaian(e.target.value)} className="w-full p-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Contoh: Menunjukkan kemampuan berempati..."></textarea>
                      </label>
                    </div>
                    <div>
                      <label htmlFor="anekdot_foto" className="block w-full cursor-pointer">
                        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Ambil Foto (Opsional)</span>
                        <input id="anekdot_foto" type="file" onChange={(e) => setAnekdotFoto(e.target.files[0])} className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 border border-gray-200 rounded-lg p-1 bg-gray-50" />
                      </label>
                    </div>
                  </div>
                )}

                {/* Form Hasil Karya */}
                {selectedType === 'Penilaian Hasil Karya' && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="karya_judul" className="block w-full cursor-pointer">
                        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Nama Hasil Karya <span className="text-red-500">*</span></span>
                        <input id="karya_judul" type="text" required value={karyaJudul} onChange={(e) => setKaryaJudul(e.target.value)} className="w-full p-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Contoh: Lukisan Pemandangan..." />
                      </label>
                    </div>
                    <div>
                      <label htmlFor="karya_deskripsi" className="block w-full cursor-pointer">
                        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Cerita Siswa / Deskripsi <span className="text-red-500">*</span></span>
                        <textarea id="karya_deskripsi" rows={3} required value={karyaDeskripsi} onChange={(e) => setKaryaDeskripsi(e.target.value)} className="w-full p-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Siswa bercerita bahwa ini adalah..."></textarea>
                      </label>
                    </div>
                    <div>
                      <label htmlFor="karya_capaian" className="block w-full cursor-pointer">
                        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Capaian Perkembangan <span className="text-red-500">*</span></span>
                        <textarea id="karya_capaian" rows={3} required value={karyaCapaian} onChange={(e) => setKaryaCapaian(e.target.value)} className="w-full p-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Mampu menggunakan berbagai media..."></textarea>
                      </label>
                    </div>
                    <div>
                      <label htmlFor="karya_foto" className="block w-full cursor-pointer">
                        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Foto Hasil Karya <span className="text-red-500">*</span></span>
                        <input id="karya_foto" type="file" required onChange={(e) => setKaryaFoto(e.target.files[0])} className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 border border-gray-200 rounded-lg p-1 bg-gray-50" />
                      </label>
                    </div>
                  </div>
                )}

                {/* Form Ceklis */}
                {selectedType === 'Ceklis Perkembangan' && (
                  <div className="space-y-5">
                    <div className="space-y-3">
                      {silabusData.map((elemen) => (
                        <ChecklistAccordionItem key={elemen.id} elemen={elemen} onRatingChange={handleRatingChange} ratings={checklistRatings} />
                      ))}
                    </div>
                    <div>
                      <label htmlFor="checklist_catatan" className="block w-full cursor-pointer">
                        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Catatan Tambahan (Opsional)</span>
                        <textarea id="checklist_catatan" rows={3} value={checklistCatatan} onChange={(e) => setChecklistCatatan(e.target.value)} className="w-full p-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Catatan umum tentang perkembangan..."></textarea>
                      </label>
                    </div>
                  </div>
                )}

                {/* Tombol Aksi */}
                <div className="sticky bottom-0 bg-white md:static border-t border-gray-100 pt-4 pb-4 md:pb-0 mt-8 flex flex-col-reverse sm:flex-row justify-end gap-3 z-10 md:rounded-b-2xl">
                  <button type="button" onClick={onClose} className="w-full sm:w-auto bg-white text-gray-700 font-bold py-3 px-6 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors">Batal</button>
                  <button type="submit" className="w-full sm:w-auto bg-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow-md hover:bg-blue-700 transition-colors">Simpan Laporan</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>,
    modalRoot
  );
}


ChevronIcon.propTypes = {
  isOpen: PropTypes.bool,
};

RatingScale.propTypes = {
  indicatorId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string,
};

ChecklistAccordionItem.propTypes = {
  elemen: PropTypes.object.isRequired,
  onRatingChange: PropTypes.func.isRequired,
  ratings: PropTypes.object.isRequired,
};

BuatLaporanModal.propTypes = {
  siswa: PropTypes.object.isRequired,
  guru: PropTypes.object.isRequired,
  kelas: PropTypes.object.isRequired,
  silabusData: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmitReport: PropTypes.func.isRequired,
};

export default BuatLaporanModal;
