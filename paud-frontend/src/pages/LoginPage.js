import React, { useState } from 'react';
// --- IMPOR BARU ---
import { useAuth } from '../context/AuthContext'; // "Otak" login kita
import { useNavigate, useLocation } from 'react-router-dom'; // Untuk redirect


// --- Ikon SVG (dari mockup sebelumnya) ---
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);
const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
  </svg>
);
// ---

function LoginPage() {
  // --- STATE DINAMIS ---
  const { login } = useAuth(); // Ambil fungsi login dari AuthContext
  const navigate = useNavigate();
  const location = useLocation();

  // State untuk form input
  const [email, setEmail] = useState(); // (Nilai default untuk tes)
  const [password, setPassword] = useState(); // (Nilai default untuk tes)

  // State untuk UI
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  // ---

  // --- HANDLER SUBMIT "HIDUP" ---
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // 1. Panggil fungsi login dari AuthContext
      await login(email, password);

      // 2. Jika berhasil, arahkan (redirect)
      // Cek apakah pengguna tadinya mau ke halaman lain, jika ya, arahkan ke sana
      const from = location.state?.from?.pathname || '/dasbor';
      navigate(from, { replace: true });

    } catch (err) {
      // 3. Jika gagal (cth: 401 Unauthorized), tampilkan error
      setError('Email atau Password salah. Silakan coba lagi.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8">

        {/* Header (tetap sama) */}
        <div className="text-center mb-8">
          <div className="inline-block bg-blue-600 p-3 rounded-full mb-4">
            {/* ... (ikon logo) ... */}
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zM12 14L3 9m0 0l9-5 9 5m-9 5v6.055a2.99 2.99 0 01-3 0V14m3 6.055a2.99 2.99 0 003 0V14m0-5L3 9" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">PAUD Ceria</h1>
          <p className="text-gray-500 mt-2">Selamat datang kembali! Silakan login.</p>
        </div>

        {/* --- TAMPILKAN ERROR JIKA ADA --- */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 text-center">
            {error}
          </div>
        )}

        {/* --- Formulir Login (Dihidupkan) --- */}
        <form onSubmit={handleLogin} className="space-y-6">

          {/* Field Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Alamat Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <MailIcon />
              </span>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full p-3 pl-10 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="anda@email.com"
                value={email} // Ganti defaultValue menjadi value
                onChange={(e) => setEmail(e.target.value)} // Tambah onChange
              />
            </div>
          </div>

          {/* Field Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <LockIcon />
              </span>
              <input
                type="password"
                id="password"
                name="password"
                required
                className="w-full p-3 pl-10 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Password Anda"
                value={password} // Ganti defaultValue menjadi value
                onChange={(e) => setPassword(e.target.value)} // Tambah onChange
              />
            </div>
          </div>

          {/* Opsi Ingat Saya (tetap sama, tapi kita hapus "Lupa Password") */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="remember-me" className="ml-2 block text-gray-700">
                Ingat Saya
              </label>
            </div>
            {/* Link Lupa Password dihapus sesuai keputusan kita */}
          </div>

          {/* Tombol Submit */}
          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition disabled:bg-gray-400"
              disabled={isLoading} // Nonaktifkan tombol saat loading
            >
              {isLoading ? 'Loading...' : 'Login'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default LoginPage;

