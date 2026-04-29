import React from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';

// --- Ikon-ikon (SVG Standar) ---
const IconAnekdot = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const IconHasilKarya = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>;
const IconCeklis = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>;

// --- Komponen Bantuan Mandiri ---
const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const CardHeader = ({ icon, typeName, colorClass, date }) => (
  <div className="flex justify-between items-start md:items-center mb-6 flex-col md:flex-row gap-2">
    <div className="flex items-center">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${colorClass.bg} ${colorClass.text}`}>
        {icon}
      </div>
      <span className={`text-xl font-bold ${colorClass.text}`}>{typeName}</span>
    </div>
    <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full shrink-0">
      {formatDate(date)}
    </span>
  </div>
);

const InfoSiswaGuru = ({ studentName, teacherName }) => (
  <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 border border-gray-100 rounded-xl">
    <div>
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Siswa</span>
      <h4 className="font-bold text-gray-900 text-sm md:text-base">{studentName || 'Siswa tidak ditemukan'}</h4>
    </div>
    <div className="text-right">
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Guru Penilai</span>
      <h4 className="font-bold text-gray-900 text-sm md:text-base">{teacherName || '-'}</h4>
    </div>
  </div>
);

const getFotoPertama = (report) => {
  const daftarFoto = report?.images || report?.gambar_laporan || report?.report_images || report?.gambarLaporan || [];
  return daftarFoto.length > 0 ? daftarFoto[0].file_path : null;
};

// --- Komponen Khusus Tiap Laporan ---

const AnekdotContent = ({ report, fotoPertama }) => {
  const anekdotData = report?.anecdotal_report;
  return (
    <>
      <CardHeader icon={<IconAnekdot />} typeName="Catatan Anekdot" colorClass={{ bg: 'bg-blue-100', text: 'text-blue-700' }} date={report?.tanggal_laporan || report?.created_at} />
      <InfoSiswaGuru studentName={report?.student?.nama_siswa} teacherName={report?.user?.name} />
      <div className="space-y-5">
        <div>
          <h5 className="text-sm font-bold text-gray-700 mb-1.5">Peristiwa / Perilaku yang Diamati:</h5>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed bg-white p-4 border border-gray-200 rounded-xl whitespace-pre-wrap">{anekdotData?.deskripsi_peristiwa || '-'}</p>
        </div>
        <div>
          <h5 className="text-sm font-bold text-gray-700 mb-1.5">Capaian Perkembangan:</h5>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed bg-white p-4 border border-gray-200 rounded-xl whitespace-pre-wrap">{anekdotData?.capaian_perkembangan || '-'}</p>
        </div>
        {fotoPertama && (
           <div className="mt-4">
             <h5 className="text-sm font-bold text-gray-700 mb-2">Foto Dokumentasi:</h5>
             <img src={`http://localhost:8000/storage/${fotoPertama.replace('/storage/', '')}`} alt="Dokumentasi" className="w-full max-w-sm rounded-xl border border-gray-200 shadow-sm" />
           </div>
        )}
      </div>
    </>
  );
};

const KaryaContent = ({ report, fotoPertama }) => {
  const karyaData = report?.artwork_report;
  return (
    <>
      <CardHeader icon={<IconHasilKarya />} typeName="Penilaian Hasil Karya" colorClass={{ bg: 'bg-pink-100', text: 'text-pink-700' }} date={report?.tanggal_laporan || report?.created_at} />
      <InfoSiswaGuru studentName={report?.student?.nama_siswa} teacherName={report?.user?.name} />
      <div className="space-y-5">
        {fotoPertama ? (
          <img src={`http://localhost:8000/storage/${fotoPertama.replace('/storage/', '')}`} alt={karyaData?.judul_karya || 'Hasil Karya'} className="w-full h-auto max-h-80 object-contain bg-gray-100 rounded-xl mb-4 border border-gray-200 shadow-sm" />
        ) : (
          <div className="w-full h-40 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 italic text-sm border border-dashed border-gray-300 mb-4">Tidak ada foto terlampir</div>
        )}
        <div>
          <h5 className="text-sm font-bold text-gray-700 mb-1.5">Nama Hasil Karya:</h5>
          <p className="text-gray-900 font-semibold text-lg">{karyaData?.judul_karya || '-'}</p>
        </div>
        <div>
          <h5 className="text-sm font-bold text-gray-700 mb-1.5">Deskripsi / Cerita Siswa:</h5>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed bg-white p-4 border border-gray-200 rounded-xl whitespace-pre-wrap">{karyaData?.deskripsi_karya || '-'}</p>
        </div>
        <div>
          <h5 className="text-sm font-bold text-gray-700 mb-1.5">Capaian Perkembangan:</h5>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed bg-white p-4 border border-gray-200 rounded-xl whitespace-pre-wrap">{karyaData?.capaian_perkembangan || '-'}</p>
        </div>
      </div>
    </>
  );
};

const CeklisContent = ({ report }) => {
  let checklistArray = [];
  const rawData = report?.checklist_ratings || report?.checklist_results;

  if (rawData) {
      try {
          checklistArray = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
      } catch (e) {
          /* Abaikan jika gagal parse */
      }
  }

  const isObjectFormat = checklistArray !== null && !Array.isArray(checklistArray) && typeof checklistArray === 'object';
  const itemsToRender = isObjectFormat
      ? Object.entries(checklistArray).map(([key, val]) => ({ deskripsi: `Tujuan ID: ${key}`, penilaian: val }))
      : checklistArray;

  const getBadgeColor = (penilaian) => {
    switch(penilaian) {
      case 'BSB': return 'bg-green-100 text-green-700';
      case 'BSH': return 'bg-blue-100 text-blue-700';
      case 'MB': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-red-100 text-red-700';
    }
  };

  return (
    <>
      <CardHeader icon={<IconCeklis />} typeName="Ceklis Perkembangan" colorClass={{ bg: 'bg-green-100', text: 'text-green-700' }} date={report?.tanggal_laporan || report?.created_at} />
      <InfoSiswaGuru studentName={report?.student?.nama_siswa} teacherName={report?.user?.name} />
      <div>
        <h5 className="text-sm font-bold text-gray-700 mb-3">Rincian Penilaian:</h5>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <ul className="divide-y divide-gray-100">
            {itemsToRender && itemsToRender.length > 0 ? itemsToRender.map((item, index) => (
              <li key={item.deskripsi || item._nama_elemen || index} className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 hover:bg-gray-50 transition-colors gap-3">
                <span className="text-sm text-gray-700 leading-snug pr-4">{item.deskripsi || item._nama_elemen || `Item ${index+1}`}</span>
                <span className={`font-bold text-sm px-3 py-1.5 rounded-lg shrink-0 w-fit ${getBadgeColor(item.penilaian)}`}>
                  {item.penilaian}
                </span>
              </li>
            )) : (
              <li className="p-4 text-center text-sm text-gray-500 italic">Data ceklis belum tersedia / kosong.</li>
            )}
          </ul>
        </div>
        {report?.catatan && (
          <div className="mt-5">
            <h5 className="text-sm font-bold text-gray-700 mb-1.5">Catatan Tambahan:</h5>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed bg-yellow-50 p-4 border border-yellow-200 rounded-xl italic">"{report.catatan}"</p>
          </div>
        )}
      </div>
    </>
  );
};

const RenderDetailKonten = ({ report }) => {
  const fotoPertama = getFotoPertama(report);

  if (['anecdotal', 'anekdot'].includes(report?.jenis_laporan)) {
    return <AnekdotContent report={report} fotoPertama={fotoPertama} />;
  }
  if (['artwork', 'karya'].includes(report?.jenis_laporan)) {
    return <KaryaContent report={report} fotoPertama={fotoPertama} />;
  }
  if (report?.jenis_laporan === 'checklist') {
    return <CeklisContent report={report} />;
  }

  return (
    <div className="text-center py-10">
       <div className="text-gray-400 mb-3 flex justify-center"><IconAnekdot /></div>
       <p className="text-gray-500 font-medium">Memuat data laporan...</p>
    </div>
  );
};

const DetailLaporanModal = ({ report, onClose }) => {
  if (!report) return null;

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    // --- PERBAIKAN AKSESIBILITAS PADA DIV BACKGROUND (Ditambah role, tabIndex, onKeyDown) ---
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end md:items-center justify-center sm:p-4"
      onClick={onClose}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClose();
      }}
    >
      {/* --- PERBAIKAN AKSESIBILITAS PADA DIV KONTEN MODAL --- */}
      <div
        className="bg-white w-full max-w-2xl h-[90vh] md:h-auto md:max-h-[85vh] rounded-t-2xl md:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
        role="presentation"
        onKeyDown={(e) => e.stopPropagation()}
      >

        <div className="flex justify-between items-center p-4 md:p-5 border-b border-gray-100 bg-white z-10 shrink-0">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 tracking-tight">Detail Laporan</h2>
          <button onClick={onClose} className="p-2 bg-gray-50 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors focus:outline-none">
             <CloseIcon />
          </button>
        </div>

        <div className="p-5 md:p-8 overflow-y-auto flex-1 bg-white">
          <RenderDetailKonten report={report} />
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 p-4 md:p-5 bg-gray-50 border-t border-gray-200 z-10 shrink-0">
          <button onClick={onClose} className="w-full sm:w-auto bg-white text-gray-700 font-bold py-2.5 px-5 rounded-xl border border-gray-300 hover:bg-gray-100 transition-colors">
            Tutup
          </button>
        </div>
      </div>
    </div>,
    modalRoot
  );
};


CardHeader.propTypes = {
  icon: PropTypes.node,
  typeName: PropTypes.string,
  colorClass: PropTypes.shape({
    bg: PropTypes.string,
    text: PropTypes.string,
  }),
  date: PropTypes.string,
};

InfoSiswaGuru.propTypes = {
  studentName: PropTypes.string,
  teacherName: PropTypes.string,
};

AnekdotContent.propTypes = {
  report: PropTypes.object,
  fotoPertama: PropTypes.string,
};

KaryaContent.propTypes = {
  report: PropTypes.object,
  fotoPertama: PropTypes.string,
};

CeklisContent.propTypes = {
  report: PropTypes.object,
};

RenderDetailKonten.propTypes = {
  report: PropTypes.object,
};

DetailLaporanModal.propTypes = {
  report: PropTypes.object,
  onClose: PropTypes.func,
};

export default DetailLaporanModal;
