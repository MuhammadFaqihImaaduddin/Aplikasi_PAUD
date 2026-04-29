import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, DialogActions } from '@mui/material';
import { Add } from '@mui/icons-material';
import PropTypes from 'prop-types';
import SilabusAccordion from '../components/SilabusAccordion';

const SilabusPage = ({
  silabus,
  onSaveElemen,
  onDeleteElemen,
  onSaveTujuan,
  onDeleteTujuan
}) => {
  const [isElemenModalOpen, setIsElemenModalOpen] = useState(false);
  const [currentElemen, setCurrentElemen] = useState(null);

  const [isTujuanModalOpen, setIsTujuanModalOpen] = useState(false);
  const [currentTujuan, setCurrentTujuan] = useState(null);
  const [currentElemenId, setCurrentElemenId] = useState(null);

  const handleOpenElemenModal = (elemen = null) => {
    setCurrentElemen(elemen);
    setIsElemenModalOpen(true);
  };

  const handleCloseElemenModal = () => {
    setIsElemenModalOpen(false);
    setCurrentElemen(null);
  };

  const handleSaveElemenAndClose = (formData) => {
    const dataToSave = { ...currentElemen, ...formData };
    onSaveElemen(dataToSave);
    handleCloseElemenModal();
  };

  const handleOpenTujuanModal = (elemenId, tujuan = null) => {
    setCurrentElemenId(elemenId);
    setCurrentTujuan(tujuan);
    setIsTujuanModalOpen(true);
  };

  const handleCloseTujuanModal = () => {
    setIsTujuanModalOpen(false);
    setCurrentTujuan(null);
    setCurrentElemenId(null);
  };

  const handleSaveTujuanAndClose = (formData) => {
    const dataToSave = {
      ...currentTujuan,
      ...formData,
      elemen_silabus_id: currentElemenId,
    };
    onSaveTujuan(dataToSave);
    handleCloseTujuanModal();
  };

  return (
    <div className="space-y-6 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Manajemen Silabus & Tujuan Pembelajaran</h1>
                <p className="text-sm text-gray-500 mt-1">Kelola elemen dan tujuan pembelajaran PAUD</p>
            </div>
            <button
                onClick={() => handleOpenElemenModal(null)}
                className="w-full md:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors font-medium shadow-sm"
            >
                <Add style={{ fontSize: '1.25rem' }} />
                <span>Tambah Elemen Baru</span>
            </button>
        </div>

      <div className="space-y-4">
        {silabus && silabus.length > 0 ? (
          silabus.map(item => (
            <SilabusAccordion
              key={item.id}
              item={item}
              onEditElemen={() => handleOpenElemenModal(item)}
              onDeleteElemen={() => onDeleteElemen(item.id)}
              onSaveTujuan={onSaveTujuan}
              onDeleteTujuan={onDeleteTujuan}
              onOpenTujuanModal={handleOpenTujuanModal}
            />
          ))
        ) : (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center text-gray-500">
             Belum ada data elemen silabus.
          </div>
        )}
      </div>

      <ElemenSilabusModal
        open={isElemenModalOpen}
        onClose={handleCloseElemenModal}
        onSave={handleSaveElemenAndClose}
        elemen={currentElemen}
      />

      <TujuanPembelajaranModal
        open={isTujuanModalOpen}
        onClose={handleCloseTujuanModal}
        onSave={handleSaveTujuanAndClose}
        tujuan={currentTujuan}
      />
    </div>
  );
};

const ElemenSilabusModal = ({ open, onClose, onSave, elemen }) => {
  const [nama, setNama] = useState('');
  const [deskripsi, setDeskripsi] = useState('');

  useEffect(() => {
    if (open) {
      setNama(elemen ? elemen.nama_elemen : '');
      setDeskripsi(elemen ? elemen.deskripsi : '');
    }
  }, [elemen, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ nama_elemen: nama, deskripsi: deskripsi });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{elemen ? 'Edit Elemen Silabus' : 'Tambah Elemen Baru'}</DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-4 mt-2">
            <TextField label="Nama Elemen" value={nama} onChange={(e) => setNama(e.target.value)} fullWidth required autoFocus />
            <TextField label="Deskripsi (Opsional)" value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} fullWidth multiline rows={3} />
          </div>
        </DialogContent>
        <DialogActions className="p-4 pt-0">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">Batal</button>
          <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">Simpan</button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

const TujuanPembelajaranModal = ({ open, onClose, onSave, tujuan }) => {
  const [deskripsi, setDeskripsi] = useState('');

  useEffect(() => {
    if (open) {
      setDeskripsi(tujuan ? tujuan.deskripsi : '');
    }
  }, [tujuan, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ deskripsi: deskripsi });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{tujuan ? 'Edit Tujuan Pembelajaran' : 'Tambah Tujuan Pembelajaran Baru'}</DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-4 mt-2">
            <TextField
              label="Deskripsi Tujuan Pembelajaran"
              variant="outlined"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              fullWidth
              required
              autoFocus
              multiline
              rows={4}
            />
          </div>
        </DialogContent>
        <DialogActions className="p-4 pt-0">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">Batal</button>
          <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">Simpan</button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

// Deklarasi PropTypes untuk menghilangkan warning SonarQube
SilabusPage.propTypes = {
  silabus: PropTypes.array.isRequired,
  onSaveElemen: PropTypes.func.isRequired,
  onDeleteElemen: PropTypes.func.isRequired,
  onSaveTujuan: PropTypes.func.isRequired,
  onDeleteTujuan: PropTypes.func.isRequired,
};

ElemenSilabusModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  elemen: PropTypes.object,
};

TujuanPembelajaranModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  tujuan: PropTypes.object,
};

export default SilabusPage;
