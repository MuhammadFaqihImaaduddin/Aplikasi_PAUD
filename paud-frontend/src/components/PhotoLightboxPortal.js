import React from 'react';
import ReactDOM from 'react-dom';
import { X, Calendar, FileText, ScanFace } from 'lucide-react';
import PropTypes from 'prop-types';

const PhotoLightboxPortal = ({ photo, onClose }) => {
  const modalRoot = document.getElementById('modal-root');
  const aiBoxes = photo.aiBoxes || [];

  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-8 animate-fadeIn"
      onClick={onClose}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClose();
      }}
    >
      <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 text-white/70 hover:text-white p-2.5 bg-black/50 hover:bg-black/80 rounded-full transition-all z-[110]">
        <X size={24} />
      </button>

      <div
        className="w-full max-w-5xl h-full max-h-[85vh] bg-gray-950 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-[0_0_60px_rgba(0,0,0,0.6)] border border-gray-700 relative"
        onClick={(e) => e.stopPropagation()}
        role="presentation"
        onKeyDown={(e) => e.stopPropagation()}
      >
        <div className="flex-1 flex items-center justify-center relative min-h-[40vh] p-2 border-b md:border-b-0 md:border-r border-gray-800 overflow-hidden">
          <img
            src={photo.url || photo.thumbnail}
            alt={photo.laporanTitle || 'Foto Galeri'}
            className="max-w-full max-h-[80vh] object-contain block"
          />
        </div>

        <div className="w-full md:w-80 bg-white flex flex-col overflow-y-auto shrink-0 shadow-[-10px_0_25px_rgba(0,0,0,0.15)] z-10">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Detail Foto</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 gap-1.5"><Calendar size={14} /> Tanggal</div>
                <p className="text-sm text-gray-800">{photo.date || 'Tanggal tidak tersedia'}</p>
              </div>
              <div>
                <div className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 gap-1.5"><FileText size={14} /> Sumber Laporan</div>
                <p className="text-sm text-gray-800 bg-gray-50 p-2.5 rounded-lg border border-gray-100 line-clamp-3">
                  {photo.laporanTitle || 'Tidak ada judul laporan'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 gap-1.5">
              <ScanFace size={14} className="text-green-600" /> Hasil Deteksi AI
            </div>

            <div className="space-y-3">
              {aiBoxes.length > 0 ? (
                aiBoxes.map((box, i) => {
                  const namaObjek = box.kategori?.nama_kategori || box.nama_objek_asli || 'Objek';
                  const skorAI = box.skor_keyakinan || box.skor || box.confidence || 0;

                  return (
                    <div key={i} className="flex items-center justify-between bg-green-50 text-green-800 px-3 py-2.5 rounded-lg border border-green-100 hover:bg-green-100 transition-colors">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-sm font-semibold">
                          {namaObjek}
                        </span>
                      </div>
                      <span className="text-xs font-bold bg-white px-2 py-1 rounded-md shadow-sm border border-green-100 text-green-600">
                        {(skorAI * 100).toFixed(1)}%
                      </span>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-gray-400 italic bg-gray-50 p-3 rounded-lg border border-gray-100 text-center">AI belum mendeteksi wajah/objek.</p>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>,
    modalRoot
  );
};

PhotoLightboxPortal.propTypes = {
  photo: PropTypes.shape({
    url: PropTypes.string,
    thumbnail: PropTypes.string,
    laporanTitle: PropTypes.string,
    date: PropTypes.string,
    aiBoxes: PropTypes.array,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default PhotoLightboxPortal;
