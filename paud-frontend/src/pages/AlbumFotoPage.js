import React, { useState, useEffect } from 'react';
import { Search, Folder, ArrowLeft, Loader2, ScanFace, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import PropTypes from 'prop-types'; // <-- 1. TAMBAHKAN IMPORT PROPTYPES

import AlbumCard from '../components/AlbumCard';
import PhotoLightboxPortal from '../components/PhotoLightboxPortal';

// --- Komponen Sub-UI ---

const RenderHeader = ({ openedAlbum, activeTab, setActiveTab, setEditingAlbumId, setOpenedAlbum }) => {
  if (openedAlbum) {
    return (
      <div className="flex justify-between items-center mb-2 p-1">
        <div className="flex items-center gap-4">
          <button onClick={() => setOpenedAlbum(null)} className="p-3 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-blue-600 shadow-sm transition-all"><ArrowLeft size={20} /></button>
          <div>
            <div className="flex items-center gap-2"><Folder className="text-blue-500" size={24} fill="currentColor" /><h1 className="text-2xl font-bold text-gray-800 tracking-tight">{openedAlbum.name}</h1></div>
            <p className="text-sm text-gray-500 mt-1">{openedAlbum.photoCount} Foto dalam album ini</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-between items-end mb-2">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Album Foto AI</h1>
        <p className="text-sm text-gray-500 mt-1">Kelola galeri kegiatan dan pengelompokan wajah pintar.</p>
      </div>
      <div className="bg-white p-1 rounded-xl border border-gray-200 shadow-sm inline-flex shrink-0 relative z-10">
        <button onClick={() => { setActiveTab('galeri'); setEditingAlbumId(null); }} className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${activeTab === 'galeri' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}> Galeri Utama </button>
        <button onClick={() => { setActiveTab('album'); setEditingAlbumId(null); }} className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${activeTab === 'album' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}> Album Anak (AI) </button>
      </div>
    </div>
  );
};

// --- 2. DEKLARASI PROPTYPES UNTUK RENDER HEADER ---
RenderHeader.propTypes = {
  openedAlbum: PropTypes.object,
  activeTab: PropTypes.string.isRequired,
  setActiveTab: PropTypes.func.isRequired,
  setEditingAlbumId: PropTypes.func.isRequired,
  setOpenedAlbum: PropTypes.func.isRequired,
};

const RenderGaleriTab = ({ isLoadingGaleri, photos, setSelectedPhoto }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative z-0">
    <div className="p-4 border-b border-gray-100 flex items-center justify-between">
      <div className="relative w-full md:w-96 z-0">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3"><Search size={18} className="text-gray-400" /></span>
        <input type="text" placeholder="Cari foto..." className="w-full p-2.5 pl-10 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
    </div>

    <div className="p-6 min-h-[300px]">
      {isLoadingGaleri ? (
        <div className="flex flex-col items-center justify-center h-full text-gray-400 py-12">
          <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-500" />
          <p>Memuat foto galeri...</p>
        </div>
      ) : photos.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {photos.map((photo) => (
            // --- 3. PERBAIKAN AKSESIBILITAS PADA KARTU FOTO ---
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative aspect-square bg-gray-200 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all border border-gray-100"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedPhoto(photo);
                }
              }}
            >
              <img src={photo.thumbnail || photo.url} alt="Kegiatan" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <p>Belum ada foto yang diunggah.</p>
        </div>
      )}
    </div>
  </div>
);

// --- 4. DEKLARASI PROPTYPES UNTUK RENDER GALERI TAB ---
RenderGaleriTab.propTypes = {
  isLoadingGaleri: PropTypes.bool.isRequired,
  photos: PropTypes.array.isRequired,
  setSelectedPhoto: PropTypes.func.isRequired,
};

const RenderBulkActionMenu = ({ selectedAlbums, setSelectedAlbums, handleBulkDelete }) => {
  if (selectedAlbums.length === 0) return null;

  return (
    <div className="sticky top-4 z-30 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between shadow-sm animate-fadeIn">
        <span className="font-semibold text-blue-800">
          {selectedAlbums.length} Album terpilih
        </span>
        <div className="flex gap-3">
          <button onClick={() => setSelectedAlbums([])} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 font-medium">
              Batal
          </button>
          <button onClick={handleBulkDelete} className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 shadow-sm flex items-center gap-2">
              Hapus {selectedAlbums.length} Album
          </button>
        </div>
    </div>
  );
};

// --- 5. DEKLARASI PROPTYPES UNTUK RENDER BULK ACTION MENU ---
RenderBulkActionMenu.propTypes = {
  selectedAlbums: PropTypes.array.isRequired,
  setSelectedAlbums: PropTypes.func.isRequired,
  handleBulkDelete: PropTypes.func.isRequired,
};

// --- Komponen Utama ---

const AlbumFotoPage = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('galeri');
  const [editingAlbumId, setEditingAlbumId] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // State untuk melihat isi Album
  const [openedAlbum, setOpenedAlbum] = useState(null);
  const [albumPhotos, setAlbumPhotos] = useState([]);
  const [isLoadingAlbumPhotos, setIsLoadingAlbumPhotos] = useState(false);

  const [photos, setPhotos] = useState([]);
  const [isLoadingGaleri, setIsLoadingGaleri] = useState(true);

  const [selectedAlbums, setSelectedAlbums] = useState([]);
  const [albumsAI, setAlbumsAI] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [students, setStudents] = useState([]);

  // Fetch Siswa
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await api.get('/api/siswa');
        setStudents(response.data);
      } catch (error) { console.error("Gagal mengambil data siswa:", error); }
    };
    fetchStudents();
  }, []);

  // Fetch Galeri Utama
  const fetchGaleri = async () => {
    try {
      setIsLoadingGaleri(true);
      const response = await api.get('/api/galeri');
      setPhotos(response.data);
    } catch (error) { console.error("Gagal mengambil data galeri:", error); }
    finally { setIsLoadingGaleri(false); }
  };

  useEffect(() => {
    if (activeTab === 'galeri') fetchGaleri();
  }, [activeTab]);

  // Fetch Daftar Album AI
  const fetchAlbumAI = async () => {
    try {
      setIsLoadingAI(true);
      const response = await api.get('/api/album-ai');
      setAlbumsAI(response.data);
    } catch (error) { console.error("Gagal memuat Album AI:", error); }
    finally { setIsLoadingAI(false); }
  };

  useEffect(() => {
    if (activeTab === 'album') fetchAlbumAI();
  }, [activeTab]);

  // --- FETCH ISI FOTO DI DALAM ALBUM (FITUR BARU) ---
  useEffect(() => {
    if (openedAlbum) {
      const fetchPhotosInAlbum = async () => {
        setIsLoadingAlbumPhotos(true);
        try {
          const response = await api.get(`/api/album-ai/${openedAlbum.id}`);
          setAlbumPhotos(response.data);
        } catch (error) {
          console.error("Gagal mengambil isi foto album:", error);
          setAlbumPhotos([]);
        } finally {
          setIsLoadingAlbumPhotos(false);
        }
      };
      fetchPhotosInAlbum();
    }
  }, [openedAlbum]);
  // ------------------------------------------------

  // Handlers
  const handleScanAI = async () => {
    setIsScanning(true);
    try {
      const res = await api.post('/api/album-ai/scan');
      alert(res.data.message);
      fetchAlbumAI();
    } catch (err) {
      alert("Gagal melakukan scan AI. Pastikan server Python menyala.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleAssignStudent = async (clusterNameOrId, studentId, studentName) => {
    try {
      const tempClusterName = String(clusterNameOrId).startsWith('c_') ? String(clusterNameOrId).substring(2) : clusterNameOrId;
      await api.post('/api/album-ai/assign', { temp_cluster_name: tempClusterName, siswa_id: studentId });
      alert("Wajah berhasil dikaitkan ke " + studentName + "!");
      setEditingAlbumId(null);
      fetchAlbumAI();
    } catch (error) { alert("Gagal mengaitkan wajah."); }
  };

  const handleToggleSelect = (albumId) => {
    setSelectedAlbums(prev => prev.includes(albumId) ? prev.filter(id => id !== albumId) : [...prev, albumId]);
  };

  const handleDeleteSingleAlbum = async (albumId) => {
    if (window.confirm("Yakin ingin menghapus album ini?")) {
      try {
        await api.delete(`/api/album-ai/${albumId}`);
        setSelectedAlbums(prev => prev.filter(id => id !== albumId));
        fetchAlbumAI();
        alert("Album berhasil dihapus.");
      } catch (error) { alert("Gagal menghapus album."); }
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm(`Peringatan: Yakin ingin menghapus ${selectedAlbums.length} album sekaligus?`)) {
      try {
        await api.post('/api/album-ai/bulk-delete', { ids: selectedAlbums });
        alert(`${selectedAlbums.length} Album berhasil dihapus!`);
        setSelectedAlbums([]);
        fetchAlbumAI();
      } catch (error) { alert('Gagal menghapus album massal.'); }
    }
  };

  return (
    <div className="space-y-6 relative min-h-screen">
      <RenderHeader openedAlbum={openedAlbum} activeTab={activeTab} setActiveTab={setActiveTab} setEditingAlbumId={setEditingAlbumId} setOpenedAlbum={setOpenedAlbum} />

      <div className="animate-fadeIn relative z-0">
        {openedAlbum ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[400px]">
            <div className="p-6">
              {isLoadingAlbumPhotos ? (
                <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                  <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-500" />
                  <p>Memuat foto-foto {openedAlbum.name}...</p>
                </div>
              ) : albumPhotos.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {albumPhotos.map((photo) => (
                    // --- 6. PERBAIKAN AKSESIBILITAS PADA KARTU FOTO DALAM ALBUM ---
                    <div
                      key={photo.id}
                      onClick={() => setSelectedPhoto(photo)}
                      className="group relative aspect-square bg-gray-200 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all border border-gray-100"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedPhoto(photo);
                        }
                      }}
                    >
                      <img src={photo.thumbnail || photo.url} alt="Isi Album" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 text-gray-400">
                  <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p>Belum ada foto atau Backend API belum siap.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'galeri' && <RenderGaleriTab isLoadingGaleri={isLoadingGaleri} photos={photos} setSelectedPhoto={setSelectedPhoto} />}

            {activeTab === 'album' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">Grup Wajah Otomatis</h2>
                    <p className="text-sm text-gray-500">AI akan mengelompokkan wajah anak yang mirip ke dalam satu folder.</p>
                  </div>
                  <button onClick={handleScanAI} disabled={isScanning} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-white font-semibold transition-all ${isScanning ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-md'}`}>
                    {isScanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <ScanFace className="w-4 h-4" />}
                    {isScanning ? 'AI Sedang Memindai...' : 'Sinkronisasi Wajah Baru'}
                  </button>
                </div>

                <RenderBulkActionMenu selectedAlbums={selectedAlbums} setSelectedAlbums={setSelectedAlbums} handleBulkDelete={handleBulkDelete} />

                {isLoadingAI ? (
                    <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                      <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-500" />
                      <p>Memuat album wajah...</p>
                    </div>
                ) : albumsAI.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {albumsAI.map((album) => (
                      <AlbumCard
                        key={album.id}
                        album={album}
                        students={students}
                        isEditing={editingAlbumId === album.id}
                        onEditClick={() => setEditingAlbumId(album.id)}
                        onClose={() => setEditingAlbumId(null)}
                        onSaveClick={handleAssignStudent}
                        onOpenClick={(albumData) => setOpenedAlbum(albumData)}
                        isSelected={selectedAlbums.includes(album.id)}
                        onToggleSelect={handleToggleSelect}
                        onDeleteClick={() => handleDeleteSingleAlbum(album.id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-sm">
                    <ScanFace className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <h3 className="text-gray-500 font-medium text-lg">Belum ada wajah yang terdeteksi.</h3>
                    <p className="text-gray-400 text-sm mt-1">Klik tombol 'Sinkronisasi' di atas untuk menyuruh AI memindai foto-foto di galeri.</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {selectedPhoto && <PhotoLightboxPortal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
    </div>
  );
};

export default AlbumFotoPage;
