import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

import fotoKampus from "../assets/kampus.jpg"; 

export default function MasukPresensi() {
  const [params] = useSearchParams();

  const mkFromQR = params.get("mk");
  const kelasFromQR = params.get("kelas");
  const tFromQR = params.get("t");
  
  const [nim, setNim] = useState("");
  const [loading, setLoading] = useState(false);
  
  // State Tampilan
  const [isSuccess, setIsSuccess] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const storageKey = `presensi-${mkFromQR}-${tFromQR}`;

  // GUNAKAN GAMBAR LOKAL
  const campusImageUrl = fotoKampus;

  useEffect(() => {
    if (tFromQR) {
        const checkLock = localStorage.getItem(storageKey);
        if (checkLock === "true") {
          setIsBlocked(true);
        }
    }
  }, [storageKey, tFromQR]);

  // 1. TAMPILAN ERROR
  if (!mkFromQR || !tFromQR) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-6 rounded-xl shadow-lg text-center max-w-sm">
           <p className="text-red-500 font-bold text-lg">⚠️ QR Code Tidak Valid</p>
           <p className="text-gray-500 text-sm mt-2">Mohon scan QR Code terbaru dari Dosen.</p>
        </div>
      </div>
    );
  }

  // 2. TAMPILAN SUKSES
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full border-t-4 border-green-500 animate-fade-in-up">
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
            <svg className="h-14 w-14 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Hadir!</h2>
          <p className="text-gray-600 mb-6">Absensi Anda berhasil dicatat.</p>
          
          <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 border border-gray-100">
             <div className="flex justify-between text-sm">
                <span className="text-gray-500">NIM:</span>
                <span className="font-bold text-gray-800">{nim}</span>
             </div>
             <div className="flex justify-between text-sm">
                <span className="text-gray-500">Matkul:</span>
                <span className="font-bold text-gray-800 text-right">{mkFromQR}</span>
             </div>
          </div>
          
          <p className="text-xs text-gray-400 mt-6">Silakan tutup halaman ini.</p>
        </div>
      </div>
    );
  }

  // 3. TAMPILAN BLOKIR
  if (isBlocked) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full border-t-4 border-red-500">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-100 mb-6">
            <svg className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Akses Ditolak</h2>
          <p className="text-gray-600 mb-6">
            Perangkat ini sudah digunakan untuk absen.
          </p>
          <div className="mt-4 text-[10px] text-gray-300 font-mono">
            Session ID: {tFromQR}
          </div>
        </div>
      </div>
    );
  }

  // 4. FORM INPUT
  const handleSubmitAbsen = async (e) => {
    e.preventDefault();
    if (!nim) return;

    setLoading(true);
    setErrorMsg(null);

    const dataAbsen = {
      mk: mkFromQR,
      kelas: kelasFromQR,
      nim: nim,
      status: "Hadir",
      metode: "QR_SCAN",
      t: tFromQR
    };

    try {
      const myIP = "192.168.100.133"; 
      await axios.post(`http://${myIP}:5000/api/absen`, dataAbsen);
      localStorage.setItem(storageKey, "true");
      setIsSuccess(true); 

    } catch (err) {
      console.error(err);
      const pesanError = err.response?.data?.msg || "Gagal melakukan presensi.";
      setErrorMsg(pesanError);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all hover:scale-[1.005]">
        
        {/* HEADER DENGAN FOTO KAMPUS LOKAL */}
        <div 
          className="relative h-48 bg-cover bg-center flex items-end p-6"
          style={{ backgroundImage: `url('${campusImageUrl}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/90 to-indigo-900/40 z-10"></div>
          
          <div className="relative z-20 text-white drop-shadow-md w-full">
            <h3 className="text-lg font-medium opacity-90">Sistem Akademik</h3>
            <h2 className="text-3xl font-extrabold tracking-tight">Form Presensi</h2>
            <div className="h-1 w-20 bg-indigo-400 mt-2 rounded-full"></div>
          </div>
        </div>

        <div className="p-8 -mt-4 bg-white rounded-t-3xl relative z-30">
          
          <div className="grid grid-cols-2 gap-4 mb-8 mt-2">
            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex flex-col items-center text-center shadow-sm">
              <div className="bg-white p-2 rounded-full mb-2 shadow-sm">
                <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Matkul</span>
              <span className="font-bold text-gray-800 text-sm leading-tight mt-1">{mkFromQR}</span>
            </div>

            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex flex-col items-center text-center shadow-sm">
              <div className="bg-white p-2 rounded-full mb-2 shadow-sm">
                <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Kelas</span>
              <span className="font-bold text-gray-800 text-lg mt-1">{kelasFromQR}</span>
            </div>
          </div>

          <form onSubmit={handleSubmitAbsen} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">
                Masukkan NIM Anda
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-6 w-6 text-gray-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0c-4.938 0-6 4-6 6v4m6-10c4.938 0 6 4 6 6v4m-6 0h.01" />
                  </svg>
                </div>
                <input
                  type="number"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="Contoh: 12345"
                  className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all outline-none text-gray-800 font-bold text-lg placeholder-gray-400 shadow-sm"
                  required
                />
              </div>
            </div>

            {errorMsg && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r-lg text-sm flex items-center shadow-sm animate-pulse">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-700 to-blue-600 hover:from-indigo-800 hover:to-blue-700"
              }`}
            >
              {loading ? "Memproses..." : "Konfirmasi Kehadiran"}
            </button>
          </form>

          <div className="mt-8 text-center">
             <span className="px-2 py-1 bg-gray-100 rounded text-[10px] text-gray-400 font-mono tracking-widest">
               SECURE ID: {tFromQR}
             </span>
          </div>
        </div>
      </div>
    </div>
  );
}