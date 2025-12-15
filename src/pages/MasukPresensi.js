import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import fotoKampus from "../assets/kampus1.jpeg"; 

export default function MasukPresensi() {
  const [params] = useSearchParams();

  // 1. Ambil Parameter dari URL QR Code
  const mkFromQR = params.get("mk");
  const kelasFromQR = params.get("kelas");
  const tFromQR = params.get("t");
  const pertemuanFromQR = params.get("pertemuan"); 

  const [nim, setNim] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // ==> BARU: State untuk deteksi duplikat (Sudah pernah absen)
  const [isDuplicate, setIsDuplicate] = useState(false);
  
  const [isBlocked, setIsBlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  // Key unik untuk LocalStorage
  const storageKey = `presensi-${mkFromQR}-${tFromQR}`;
  const campusImageUrl = fotoKampus;

  // 2. Cek LocalStorage (Validasi Level 1: Perangkat)
  useEffect(() => {
    if (tFromQR) {
        const checkLock = localStorage.getItem(storageKey);
        if (checkLock === "true") {
          setIsBlocked(true);
        }
    }
  }, [storageKey, tFromQR]);

  // 3. Validasi QR Code
  if (!mkFromQR || !tFromQR) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-6 rounded-xl shadow-lg text-center max-w-sm">
           <p className="text-red-500 font-bold text-lg">⚠️ QR Code Tidak Valid</p>
           <p className="text-gray-500 text-sm mt-2">Parameter URL tidak lengkap.</p>
        </div>
      </div>
    );
  }

  // 4. Tampilan SUKSES (Baru saja absen)
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full border-t-4 border-green-500 animate-fade-in-up">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
            <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Hadir!</h2>
          <p className="text-gray-600 mb-6">
            Absensi <b>Pertemuan ke-{pertemuanFromQR}</b> berhasil dicatat.
          </p>
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
             <p className="text-sm text-gray-500">Mata Kuliah</p>
             <p className="font-bold text-gray-800">{mkFromQR}</p>
             <p className="text-sm text-gray-500 mt-2">NIM</p>
             <p className="font-bold text-gray-800 font-mono">{nim}</p>
          </div>
        </div>
      </div>
    );
  }

  // ==> 5. TAMPILAN BARU: SUDAH TERDATA (Validasi Level 2: Backend)
  if (isDuplicate) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full border-t-4 border-blue-500 animate-fade-in-up">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-blue-100 mb-6">
             {/* Ikon Info / Checklist Double */}
            <svg className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Sudah Terdata</h2>
          <p className="text-gray-600 mb-6">
            NIM <b>{nim}</b> sudah tercatat hadir pada pertemuan ini sebelumnya.
          </p>
          <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-700 font-medium">
             Anda tidak perlu melakukan scan ulang. Data Anda aman.
          </div>
        </div>
      </div>
    );
  }

  // 6. Tampilan BLOCKED (Validasi Level 1: Perangkat yang sama)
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
             <p className="text-gray-600">
                Perangkat ini sudah digunakan untuk melakukan presensi pada sesi ini.
             </p>
         </div>
      </div>
     )
  }

  // 7. Fungsi Submit ke Backend
  const handleSubmitAbsen = async (e) => {
    e.preventDefault();
    if (!nim) return;

    setLoading(true);
    setErrorMsg(null);

    const dataAbsen = {
      mk: mkFromQR,
      kelas: kelasFromQR,
      pertemuan: pertemuanFromQR, 
      nim: nim,
      status: "Hadir",
      metode: "QR_SCAN",
      t: tFromQR
    };

    try {
      // GANTI IP INI SESUAI LAPTOP KAMU
      const myIP = "192.168.1.9"; 
      await axios.post(`http://${myIP}:5000/api/absen`, dataAbsen);
      
      localStorage.setItem(storageKey, "true");
      setIsSuccess(true); 

    } catch (err) {
      console.error(err);
      
      // ==> LOGIKA BARU: TANGKAP ERROR DUPLIKAT (Status 400)
      if (err.response && err.response.status === 400) {
          setIsDuplicate(true); // Tampilkan halaman "Sudah Terdata"
      } else {
          // Error lain (misal server mati, internet putus)
          const pesanError = err.response?.data?.msg || "Gagal melakukan presensi.";
          setErrorMsg(pesanError);
      }
    }

    setLoading(false);
  };

  // 8. Tampilan Utama (Form Input)
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all hover:scale-[1.005]">
        
        {/* Header Gambar Kampus */}
        <div 
          className="relative h-48 bg-cover bg-center flex items-end p-6"
          style={{ backgroundImage: `url('${campusImageUrl}')` }}
        >
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
           <div className="relative z-10 text-white">
              <h1 className="text-2xl font-bold mb-1">Presensi Mahasiswa</h1>
              <p className="text-gray-200 text-sm opacity-90">Sistem Absensi QR Code</p>
           </div>
        </div>

        <div className="p-8 -mt-4 bg-white rounded-t-3xl relative z-30">
          
          {/* Info Card */}
          <div className="grid grid-cols-2 gap-4 mb-4 mt-2">
            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex flex-col items-center text-center shadow-sm">
              <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Matkul</span>
              <span className="font-bold text-gray-800 text-sm leading-tight mt-1">{mkFromQR}</span>
            </div>
            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex flex-col items-center text-center shadow-sm">
              <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Kelas</span>
              <span className="font-bold text-gray-800 text-lg mt-1">{kelasFromQR}</span>
            </div>
          </div>

          {/* Badge Pertemuan */}
          <div className="mb-8 text-center">
            <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full border border-yellow-200">
               Pertemuan Ke-{pertemuanFromQR}
            </span>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSubmitAbsen} className="space-y-6">
              {errorMsg && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center font-medium border border-red-100">
                      {errorMsg}
                  </div>
              )}

              <div className="relative">
                  <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Nomor Induk Mahasiswa</label>
                  <div className="absolute inset-y-0 left-0 pl-4 pt-8 flex items-center pointer-events-none">
                     <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0c0 .884-.5 2-2 2h4c-1.5 0-2-1.116-2-2z" />
                     </svg>
                  </div>
                  <input
                      type="number"
                      value={nim}
                      onChange={(e) => setNim(e.target.value)}
                      placeholder="Contoh: 12345"
                      className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all outline-none font-mono text-lg text-gray-800 placeholder-gray-400"
                      required
                  />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-xl shadow-lg shadow-indigo-200 text-white font-bold text-lg transition-all transform hover:-translate-y-1 ${
                    loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {loading ? "Memproses..." : "Konfirmasi Kehadiran"}
              </button>
          </form>

          <div className="mt-8 text-center">
             <p className="text-xs text-gray-400">Pastikan NIM yang dimasukkan benar.</p>
          </div>
        </div>
      </div>
    </div>
  );
}