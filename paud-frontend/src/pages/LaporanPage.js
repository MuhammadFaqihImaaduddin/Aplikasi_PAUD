import React from 'react';
import { Add, Visibility, Edit, Delete } from '@mui/icons-material';

// Helper untuk menerjemahkan tipe laporan
const getReportTypeName = (type) => {
    switch (type) {
        case 'anecdotal': return 'Catatan Anekdot';
        case 'artwork': return 'Hasil Karya';
        case 'checklist': return 'Ceklis';
        default: return 'Lainnya';
    }
};

const LaporanPage = ({ reports, onGoToSelection, onViewDetail, onEditReport, onDeleteReport }) => {
  return (
    // Kartu utama halaman
    <div className="bg-white rounded-xl shadow-md p-6">
        {/* Header Kartu */}
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold text-gray-800">
                Riwayat Laporan
            </h1>
            <button onClick={onGoToSelection} className="flex items-center gap-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700 transition-colors">
                <Add style={{ fontSize: '1.25rem' }} />
                <span>Buat Laporan Baru</span>
            </button>
        </div>

        {/* Tabel Data */}
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                        <th className="p-4 text-sm font-semibold text-gray-600">Tanggal</th>
                        <th className="p-4 text-sm font-semibold text-gray-600">Nama Siswa</th>
                        <th className="p-4 text-sm font-semibold text-gray-600">Jenis Laporan</th>
                        <th className="p-4 text-sm font-semibold text-gray-600 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {(reports || []).map((report) => (
                        <tr key={report.id} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="p-4 text-sm text-gray-500">{new Date(report.report_date).toLocaleDateString('id-ID')}</td>
                            <td className="p-4 font-medium text-gray-800">{report.student?.nama_siswa || 'N/A'}</td>
                            <td className="p-4">
                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
                                  {getReportTypeName(report.jenis_laporan)}
                                </span>
                            </td>
                            <td className="p-4 text-right">
                                <button onClick={() => onViewDetail(report)} className="text-gray-400 hover:text-gray-600 p-2 transition-colors">
                                    <Visibility style={{ fontSize: '1.25rem' }} />
                                </button>
                                <button onClick={() => onEditReport(report)} className="text-gray-400 hover:text-blue-600 p-2 transition-colors">
                                    <Edit style={{ fontSize: '1.25rem' }} />
                                </button>
                                <button onClick={() => onDeleteReport(report.id)} className="text-gray-400 hover:text-red-600 p-2 transition-colors">
                                    <Delete style={{ fontSize: '1.25rem' }} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default LaporanPage;

