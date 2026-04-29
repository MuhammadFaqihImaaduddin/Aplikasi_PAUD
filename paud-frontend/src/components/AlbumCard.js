import React, { useState, useRef, useEffect } from 'react';
import { Folder, Save, Edit2, Trash2, CheckSquare } from 'lucide-react';
import PropTypes from 'prop-types';

const AlbumCard = ({ album, students, isEditing, onEditClick, onSaveClick, onClose, onOpenClick, isSelected, onToggleSelect, onDeleteClick }) => {
  const [selectedStudentId, setSelectedStudentId] = useState(album.siswa_id || '');
  const cardRef = useRef(null);

  useEffect(() => {
    if (isEditing) setSelectedStudentId(album.siswa_id || '');
    const handleClickOutside = (event) => { if (cardRef.current && !cardRef.current.contains(event.target)) onClose(); };
    if (isEditing) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isEditing, album.siswa_id, onClose]);

  const handleSave = () => {
    if (!selectedStudentId) return onClose();
    const student = students.find(s => s.id.toString() === selectedStudentId.toString());
    onSaveClick(album.id, selectedStudentId, student ? student.nama_siswa : album.name);
  };

  const isSiswa = !!album.siswa_id;

  return (
    <div ref={cardRef} className={`group relative bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 ${isEditing ? 'ring-2 ring-blue-400 ring-offset-2 z-10' : ''}`}>

      {/* --- PERBAIKAN AKSESIBILITAS PADA DIV CHECKBOX --- */}
      <div
        onClick={() => onToggleSelect(album.id)}
        className={`absolute top-3 left-3 z-20 p-1.5 rounded-lg border-2 transition-all cursor-pointer ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white/80 border-gray-300 hover:border-blue-400 opacity-0 group-hover:opacity-100'}`}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleSelect(album.id);
          }
        }}
      >
        <CheckSquare size={18} className={`${isSelected ? 'text-white' : 'text-transparent'} transition-colors`} />
      </div>

      <div className={`aspect-square bg-gray-100 rounded-t-xl overflow-hidden relative ${isSelected ? 'opacity-80' : ''}`}>
        {album.coverUrl ? (
          <img src={album.coverUrl} alt="Cover Album" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-50"><Folder size={48} className="text-gray-300" /></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className={`p-4 ${isSelected ? 'bg-blue-50/50 rounded-b-xl' : ''}`}>
        {isEditing ? (
          <div className="flex flex-col gap-2 relative z-10">
            <select value={selectedStudentId} onChange={(e) => setSelectedStudentId(e.target.value)} className="w-full p-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white" autoFocus>
              <option value="">-- Kaitkan ke Siswa --</option>
              {students.map((siswa) => (<option key={siswa.id} value={siswa.id}>{siswa.nama_siswa}</option>))}
            </select>
            <button onClick={handleSave} className="p-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm transition-colors" title="Simpan Relasi"> <Save size={16} /> </button>
          </div>
        ) : (
          <div className="flex justify-between items-center relative z-10">

            {/* --- PERBAIKAN AKSESIBILITAS PADA DIV JUDUL ALBUM --- */}
            <div
              className="overflow-hidden pr-2 cursor-pointer flex-1"
              onClick={() => onOpenClick(album)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenClick(album);
                }
              }}
            >
              <h3 className={`text-sm font-bold truncate transition-colors ${isSiswa ? 'text-blue-700 group-hover:text-blue-800' : 'text-orange-700 group-hover:text-orange-800'}`}> {album.name} </h3>
              <p className="text-xs text-gray-500 mt-0.5">{album.photoCount || 0} Foto Terdeteksi (AI)</p>
            </div>

            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={(e) => { e.stopPropagation(); onEditClick(album.id); }} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all shrink-0" title="Kaitkan ke Siswa"> <Edit2 size={16} /> </button>
              <button onClick={(e) => { e.stopPropagation(); onDeleteClick(album.id); }} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all shrink-0" title="Hapus Album"> <Trash2 size={16} /> </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


AlbumCard.propTypes = {
  album: PropTypes.object.isRequired,
  students: PropTypes.array.isRequired,
  isEditing: PropTypes.bool.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onSaveClick: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  onOpenClick: PropTypes.func.isRequired,
  isSelected: PropTypes.bool.isRequired,
  onToggleSelect: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
};

export default AlbumCard;
