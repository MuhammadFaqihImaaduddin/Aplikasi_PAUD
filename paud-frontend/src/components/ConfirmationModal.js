import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { WarningAmber } from '@mui/icons-material';

/**
 * Komponen Modal Konfirmasi yang Generik dan "Cantik".
 * Menerima props:
 * - open: (boolean) Apakah modal terbuka
 * - onClose: (function) Dipanggil saat modal ditutup/dibatalkan
 * - onConfirm: (function) Dipanggil saat tombol konfirmasi diklik
 * - title: (string) Judul modal
 * - message: (string) Pesan/pertanyaan konfirmasi
 */
const ConfirmationModal = ({ open, onClose, onConfirm, title, message }) => {
  return (
    // Kita gunakan Dialog dari MUI untuk logika modal yang solid
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        className: 'rounded-xl shadow-xl' // Terapkan styling Tailwind
      }}
    >
      <DialogTitle className="p-5">
        <div className="flex items-center">
          <div className="mr-3 flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
            <WarningAmber className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">
            {title || 'Konfirmasi Tindakan'}
          </h3>
        </div>
      </DialogTitle>

      <DialogContent className="p-5 pt-0">
        <p className="text-sm text-gray-600">
          {message || 'Apakah Anda yakin ingin melanjutkan tindakan ini?'}
        </p>
      </DialogContent>

      <DialogActions className="p-4 bg-gray-50">
        {/* Tombol Batal */}
        <button
          type="button"
          onClick={onClose}
          className="w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm"
        >
          Batal
        </button>
        {/* Tombol Konfirmasi (Berbahaya) */}
        <button
          type="button"
          onClick={onConfirm}
          className="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
        >
          Ya, Lanjutkan
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmationModal;
