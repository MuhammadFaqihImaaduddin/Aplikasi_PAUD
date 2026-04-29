// Lokasi: src/api.js

import axios from 'axios';

// 1. Buat instance axios baru
const api = axios.create({
  // 2. Atur baseURL agar semua request otomatis ke /api
  baseURL: 'http://localhost:8000',

  // 3. Wajibkan untuk mengirim cookie di setiap request
  withCredentials: true,

  withXSRFToken: true,


//   xsrfCookieName: 'XSRF-TOKEN',
//   xsrfHeaderName: 'X-XSRF-TOKEN',
});

/*
 * (OPSIONAL TAPI SANGAT DIREKOMENDASIKAN)
 * Interceptor untuk menangani error 401 (Session Habis)
 * Jika session habis, ini akan otomatis reload halaman
 * dan AuthContext akan mengarahkan ke halaman login.
 */
// api.interceptors.response.use(
//   (response) => response, // Jika sukses, lanjutkan
//     (error) => {
//     // Jika error 401 (Unauthenticated)
//         if (error.response && error.response.status === 401) {

//         // PERUBAHAN DI SINI:
//         // Jangan reload, tapi LEMPAR ke halaman login.
//         // Ini akan memutus perulangannya.
//         window.location.href = '/login';

//         }
//         // Kembalikan error agar .catch() di komponen bisa menangani
//         return Promise.reject(error);
//     });

export default api;
