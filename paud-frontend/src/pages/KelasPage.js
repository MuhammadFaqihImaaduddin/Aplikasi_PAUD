import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent } from '@mui/material';
import { Add } from '@mui/icons-material';
import KelasForm from '../components/KelasForm';
import SiswaAssignmentModal from '../components/SiswaAssignmentModal';
import KelasCard from '../components/KelasCard';

const KelasPage = ({
    kelas, currentKelas, onSave, onEdit, onDelete,
    allGuru = [],
    allSiswa = [],
    onAssignSiswa,
    onUnassignSiswa
}) => {
    // State untuk modal Edit/Tambah Kelas
    const [openModal, setOpenModal] = useState(false);

    // State untuk modal "Tambah Anggota" (Siswa)
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [selectedKelas, setSelectedKelas] = useState(null);
    const [editingKelasId, setEditingKelasId] = useState(null);

    // Handler untuk modal Edit/Tambah Kelas
    const handleOpenModal = (item = null) => { onEdit(item); setOpenModal(true); };
    const handleCloseModal = () => setOpenModal(false);
    const handleSaveAndClose = (data) => { onSave(data); handleCloseModal(); };

    // Handler untuk modal "Tambah Anggota"
    const handleOpenAssignModal = (kelasItem) => {
        setSelectedKelas(kelasItem);
        setIsAssignModalOpen(true);
    };
    const handleCloseAssignModal = () => {
        setIsAssignModalOpen(false);
        setSelectedKelas(null);
    };

    return (
        <div className="space-y-6 relative"> {/* <-- TAMBAHAN: Wrapper standar kita */}

            {/* --- HEADER (Disamakan dengan halaman lain) --- */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Manajemen Kelas</h1>
                    <p className="text-sm text-gray-500 mt-1">Kelola data ruang kelas dan wali kelas</p>
                </div>
                <button
                    onClick={() => handleOpenModal(null)}
                    className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
                >
                    <Add style={{ fontSize: '1.25rem' }} />
                    <span>Buat Kelas Baru</span>
                </button>
            </div>

            {/* --- Grid untuk Kartu Kelas --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(kelas || []).map((item) => (
                    <KelasCard
                        key={item.id}
                        item={item}
                        allGuru={allGuru}
                        onDelete={() => onDelete(item.id)}
                        onOpenModal={() => handleOpenModal(item)}
                        onOpenAssignModal={() => handleOpenAssignModal(item)}
                        onUnassignSiswa={(siswaIds) => onUnassignSiswa(siswaIds)}
                        onEditClick={() => setEditingKelasId(item.id)}
                        isEditing={editingKelasId === item.id}
                        onClose={() => setEditingKelasId(null)}
                    />
                ))}
            </div>

            {/* Modal untuk Tambah/Edit Kelas */}
            <Dialog open={openModal} onClose={handleCloseModal} fullWidth maxWidth="xs">
                <DialogTitle>{currentKelas ? 'Edit Kelas' : 'Tambah Kelas Baru'}</DialogTitle>
                <DialogContent>
                    <KelasForm
                        currentKelas={currentKelas}
                        onSave={handleSaveAndClose}
                        allGuru={allGuru}
                        allKelas={kelas}
                    />
                </DialogContent>
            </Dialog>

            {/* Modal untuk Menugaskan Siswa */}
            {selectedKelas && (
                <SiswaAssignmentModal
                    open={isAssignModalOpen}
                    onClose={handleCloseAssignModal}
                    onSave={onAssignSiswa}
                    kelas={selectedKelas}
                    allSiswa={allSiswa}
                />
            )}
        </div>
    );
};

export default KelasPage;
