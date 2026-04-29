import React, { useState, useEffect } from 'react';

// Terima prop 'allKelas'
const KelasForm = ({ currentKelas, onSave, allGuru = [], allKelas = [] }) => {
  const [nama_kelas, setNamaKelas] = useState('');
  const [tingkat, setTingkat] = useState('');
  const [user_id, setUserId] = useState(''); // State untuk ID Wali Kelas

  useEffect(() => {
    if (currentKelas) {
      // Ganti 'name' menjadi 'nama_kelas' sesuai migrasi Anda
      setNamaKelas(currentKelas.nama_kelas || '');
      setTingkat(currentKelas.tingkat || '');
      setUserId(currentKelas.user_id || '');
    } else {
      setNamaKelas('');
      setTingkat('');
      setUserId('');
    }
  }, [currentKelas]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Sesuaikan data yang dikirim ke backend
    const data = {
      nama_kelas,
      tingkat,
      user_id: user_id ? Number.parseInt(user_id, 10) : null // Pastikan ID adalah angka atau null
    };

    if (currentKelas) {
      data.id = currentKelas.id;
    }
    onSave(data);
  };

  // --- LOGIKA FILTER GURU (YANG KITA DISKUSIKAN) ---

  // 1. Buat daftar ID guru yang sudah terpakai
  const guruSudahTerpakaiIds = allKelas
    .map(k => k.user_id) // Ambil semua user_id [1, null, 5]
    .filter(Boolean); // Filter null/undefined -> [1, 5]

  // 2. Filter daftar 'allGuru'
  const guruTersedia = allGuru.filter(guru => {
    // Cek apakah guru ini ada di daftar terpakai
    const isTerpakai = guruSudahTerpakaiIds.includes(guru.id);

    // Cek apakah guru ini adalah guru yang sedang diedit di form ini
    // (Agar guru yang sedang diedit tetap muncul di dropdown)
    const isGuruSaatIni = currentKelas && currentKelas.user_id === guru.id;

    // Tampilkan guru jika:
    // 1. Dia TIDAK terpakai, ATAU
    // 2. Dia adalah guru yang sedang diedit saat ini
    return !isTerpakai || isGuruSaatIni;
  });
  // --- AKHIR LOGIKA FILTER ---

  return (
    <form onSubmit={handleSubmit} className="py-4 space-y-6">
      {/* Input Nama Kelas */}
      <div>
        <label htmlFor="kelas-name" className="block text-sm font-medium text-gray-700 mb-1">
          Nama Kelas
        </label>
        <input
          type="text"
          id="kelas-name"
          value={nama_kelas}
          onChange={(e) => setNamaKelas(e.target.value)}
          required
          className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Input Tingkat */}
      <div>
        <label htmlFor="kelas-tingkat" className="block text-sm font-medium text-gray-700 mb-1">
          Tingkat
        </label>
        <select
          id="kelas-tingkat"
          value={tingkat}
          onChange={(e) => setTingkat(e.target.value)}
          required
          className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="" disabled>Pilih Tingkat</option>
          <option value="A">Tingkat A</option>
          <option value="B">Tingkat B</option>
        </select>
      </div>

      {/* Input Wali Kelas (Guru) */}
      <div>
        <label htmlFor="kelas-guru" className="block text-sm font-medium text-gray-700 mb-1">
          Wali Kelas (Guru)
        </label>
        <select
          id="kelas-guru"
          value={user_id} // value tetap user_id
          onChange={(e) => setUserId(e.target.value)}
          className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="">Pilih Guru (Opsional)</option>

          {/* --- PERUBAHAN: Gunakan 'guruTersedia' --- */}
          {guruTersedia.map((guru) => (
            <option key={guru.id} value={guru.id}>
              {guru.name}
            </option>
          ))}
          {/* --- AKHIR PERUBAHAN --- */}

        </select>
      </div>

      {/* Tombol Submit */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
      >
        {currentKelas ? 'Simpan Perubahan' : 'Tambah Kelas'}
      </button>
    </form>
  );
};

export default KelasForm;

