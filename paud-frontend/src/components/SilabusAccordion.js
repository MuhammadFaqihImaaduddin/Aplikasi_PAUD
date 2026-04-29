// Lokasi: src/components/SilabusAccordion.js

import React, { useState } from 'react';
import { Edit, Delete, Add, KeyboardArrowDown } from '@mui/icons-material';
import PropTypes from 'prop-types'; // <-- 1. TAMBAHKAN IMPORT PROPTYPES

function SilabusAccordion({
  item,
  onEditElemen,
  onDeleteElemen,
  onSaveTujuan, // (Akan dipakai nanti untuk edit tujuan)
  onDeleteTujuan,
  onOpenTujuanModal
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`
        bg-white rounded-xl border transition-all duration-300
        ${isOpen ? 'border-blue-300 shadow-md ring-1 ring-blue-100' : 'border-gray-200 shadow-sm hover:border-blue-200 hover:shadow'}
      `}
    >

      {/* --- 2. PERBAIKAN AKSESIBILITAS PADA DIV HEADER ACCORDION --- */}
      <div
        className="flex justify-between items-start p-4 sm:p-5 cursor-pointer group"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
      >
        <div className="flex-1 pr-2 sm:pr-4">

          {/* PERUBAHAN: Responsif Flex-col di HP, Flex-row di Desktop */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 mb-1.5">
            <h2 className={`text-base sm:text-lg font-bold leading-snug transition-colors ${isOpen ? 'text-blue-700' : 'text-gray-800 group-hover:text-blue-600'}`}>
              {item.nama_elemen}
            </h2>

            {/* PERUBAHAN: Badge anti-gencet (shrink-0 whitespace-nowrap w-max) */}
            <span className="px-2.5 py-0.5 bg-gray-100 text-gray-500 text-xs font-semibold rounded-full whitespace-nowrap shrink-0 w-max">
              {item.tujuan_pembelajaran ? item.tujuan_pembelajaran.length : 0} Tujuan
            </span>
          </div>

          <p className="text-sm text-gray-500 leading-relaxed">{item.deskripsi || "Tidak ada deskripsi."}</p>
        </div>

        {/* PERUBAHAN: shrink-0 agar kumpulan ikon kanan tidak mengecil */}
        <div className="flex items-center gap-1 shrink-0 mt-0.5">
          {/* Tombol Edit/Hapus Elemen */}
          <div className="flex opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 mr-1 sm:mr-2">
            <button
              onClick={(e) => { e.stopPropagation(); onEditElemen(); }}
              className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all"
              title="Edit Elemen"
            >
              <Edit style={{ fontSize: '1.1rem' }} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDeleteElemen(); }}
              className="p-1.5 sm:p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
              title="Hapus Elemen"
            >
              <Delete style={{ fontSize: '1.1rem' }} />
            </button>
          </div>

          {/* Ikon Panah */}
          <div className={`p-1 rounded-full transition-all duration-300 ${isOpen ? 'bg-blue-50 text-blue-600 rotate-180' : 'text-gray-400'}`}>
            <KeyboardArrowDown />
          </div>
        </div>
      </div>

      {/* --- KONTEN (Tujuan Pembelajaran) --- */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-gray-50/50 rounded-b-xl p-4 sm:p-5 animate-fadeIn">

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
              Tujuan Pembelajaran
            </h3>
            <button
              onClick={() => onOpenTujuanModal(item.id, null)}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 text-xs bg-green-100 text-green-700 font-bold py-2 sm:py-1.5 px-3 rounded-lg hover:bg-green-200 transition-colors"
            >
              <Add style={{ fontSize: '1.1rem' }} />
              Tambah Tujuan
            </button>
          </div>

          {/* Daftar Tujuan */}
          <div className="space-y-2.5">
            {item.tujuan_pembelajaran && item.tujuan_pembelajaran.length > 0 ? (
              item.tujuan_pembelajaran.map(tujuan => (
                <div
                  key={tujuan.id}
                  className="group flex flex-col sm:flex-row sm:justify-between sm:items-start p-3.5 bg-white border border-gray-200 rounded-lg hover:border-blue-200 hover:shadow-sm transition-all gap-3"
                >
                  <div className="flex gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-blue-400 flex-shrink-0"></div>
                    <span className="text-sm text-gray-700 leading-relaxed">{tujuan.deskripsi}</span>
                  </div>

                  {/* Tombol Aksi Tujuan */}
                  <div className="flex-shrink-0 flex gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity sm:ml-3 self-end sm:self-auto">
                    <button
                        onClick={() => onOpenTujuanModal(item.id, tujuan)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                        title="Edit Tujuan"
                    >
                      <Edit style={{ fontSize: '1rem' }} />
                    </button>
                    <button
                        onClick={() => onDeleteTujuan(tujuan.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Hapus Tujuan"
                    >
                      <Delete style={{ fontSize: '1rem' }} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6 border-2 border-dashed border-gray-200 rounded-lg">
                <p className="text-sm text-gray-400 italic">Belum ada tujuan pembelajaran.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


SilabusAccordion.propTypes = {
  item: PropTypes.object.isRequired,
  onEditElemen: PropTypes.func.isRequired,
  onDeleteElemen: PropTypes.func.isRequired,
  onSaveTujuan: PropTypes.func, // Dibiarkan opsional karena komentarnya "Akan dipakai nanti"
  onDeleteTujuan: PropTypes.func.isRequired,
  onOpenTujuanModal: PropTypes.func.isRequired,
};

export default SilabusAccordion;
