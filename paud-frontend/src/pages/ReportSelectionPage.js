import React from 'react';
import { NoteAdd, Brush, Checklist, ArrowBack as ArrowBackIcon } from '@mui/icons-material';

// Data untuk kartu-kartu pilihan
const reportTypes = [
  {
    type: 'anecdotal',
    title: 'Catatan Anekdot',
    description: 'Catat peristiwa atau perilaku penting siswa secara detail.',
    icon: <NoteAdd className="text-blue-500" style={{ fontSize: 40 }} />,
  },
  {
    type: 'artwork',
    title: 'Penilaian Hasil Karya',
    description: 'Beri penilaian terhadap hasil karya atau proyek siswa.',
    icon: <Brush className="text-pink-500" style={{ fontSize: 40 }} />,
  },
  {
    type: 'checklist',
    title: 'Ceklis Perkembangan',
    description: 'Isi ceklis untuk memantau capaian perkembangan siswa.',
    icon: <Checklist className="text-green-500" style={{ fontSize: 40 }} />,
  },
];

const ReportSelectionPage = ({ onSelectReportType, onBack }) => {
  return (
    <div>
      {/* Header Halaman */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-800 mr-4 transition-colors">
            <ArrowBackIcon style={{ fontSize: '1rem' }} />
            Kembali
        </button>
        <h1 className="text-2xl font-bold text-gray-800">
            Pilih Jenis Laporan yang Ingin Dibuat
        </h1>
      </div>

      {/* Grid untuk Kartu Pilihan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map((report) => (
          // Kartu Kustom dengan gaya Tailwind
          <div
            key={report.type}
            onClick={() => onSelectReportType(report.type)}
            className="bg-white rounded-xl shadow-md p-6 border-2 border-transparent hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer flex flex-col items-start h-full group"
            role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectReportType(report.type);
                    }
                  }}
          >
            {report.icon}
            <h2 className="text-lg font-bold text-gray-800 mt-4 group-hover:text-blue-600 transition-colors">
              {report.title}
            </h2>
            <p className="text-gray-500 text-sm mt-1 flex-grow">
              {report.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportSelectionPage;

